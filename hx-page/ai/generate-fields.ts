import {existsSync, mkdirSync, readFileSync, writeFileSync} from 'fs';
import {dirname, resolve} from 'path';
import {fileURLToPath} from 'url';
import ts from 'typescript';

const here = dirname(fileURLToPath(import.meta.url));

interface GeneratedField {
	readonly name: string;
	readonly required?: boolean;
	readonly type: string;
	/** Inline values, only for a literal union without a shared type name. */
	readonly values?: ReadonlyArray<string | number>;
	readonly description: string;
}

interface GeneratedNodeFields {
	readonly custom: readonly GeneratedField[];
	readonly common: readonly string[];
	/** Key into the generated element bases: the attrs / events list of the rendered element. */
	readonly base: string;
}

/** The pass-through attributes and event handlers of one rendered element type. */
interface GeneratedElementBase {
	readonly attrs: readonly string[];
	readonly events: readonly string[];
}

/** Hand corrections to one generated field, applied before the file is written. */
interface NodeOverride {
	readonly required?: boolean;
	readonly type?: string;
	readonly description?: string;
}

interface NodeSource {
	readonly file: string;
	readonly refName: string;
	readonly pageFile: string;
	readonly overrides?: Readonly<Record<string, NodeOverride>>;
}

/** Each node maps to the Ext props interface it mirrors and the page types file instantiating it. */
const NODE_SOURCES: readonly NodeSource[] = [
	{file: 'flex', refName: 'HxExtFlexProps', pageFile: 'src/model/components/flex/types.ts'},
	{file: 'grid', refName: 'HxExtGridProps', pageFile: 'src/model/components/grid/types.ts'},
	{
		file: 'button',
		refName: 'HxExtButtonProps',
		pageFile: 'src/model/components/button/types.ts',
		overrides: {
			// text is the constructor argument, not an optional prop
			text: {required: true, type: 'string | PageContentNode', description: 'Button label or a nested page node.'}
		}
	}
];

/** Props the page DSL moves out of the component props into their own groups. */
const GROUP_OWNED_PROPS = new Set(['tooltip']);
const DATA_ATTR_PREFIX = 'data-';

const createProgram = (): ts.Program => {
	const configPath = resolve(here, '../tsconfig.json');
	const configFile = ts.readConfigFile(configPath, ts.sys.readFile);
	if (configFile.error != null) {
		throw new Error(`Cannot read ${configPath}: ${ts.flattenDiagnosticMessageText(configFile.error.messageText, '\n')}`);
	}
	const parsed = ts.parseJsonConfigFileContent(configFile.config, ts.sys, dirname(configPath));
	return ts.createProgram(parsed.fileNames, parsed.options);
};

/** A named generic type reference, in a type position or an extends clause. */
interface NamedTypeReference {
	readonly typeArguments?: readonly ts.TypeNode[];
}

const referenceName = (node: ts.Node): string | undefined => {
	if (ts.isTypeReferenceNode(node) && ts.isIdentifier(node.typeName)) {
		return node.typeName.text;
	}
	if (ts.isExpressionWithTypeArguments(node) && ts.isIdentifier(node.expression)) {
		return node.expression.text;
	}
	return (void 0);
};

const findTypeReference = (source: ts.SourceFile, name: string): NamedTypeReference & {node: ts.Node} => {
	let found: ts.Node | undefined;
	const visit = (node: ts.Node): void => {
		if (found != null) {
			return;
		}
		if (referenceName(node) === name) {
			found = node;
			return;
		}
		ts.forEachChild(node, visit);
	};
	visit(source);
	if (found == null) {
		throw new Error(`No ${name} type reference in ${source.fileName}.`);
	}
	return {node: found, typeArguments: (found as NamedTypeReference).typeArguments};
};

/** Shared props are declared in a `types/` directory; component props in `components/<name>/types.d.ts`. */
const isCommonDeclaration = (declaration: ts.Declaration | undefined): boolean => {
	const file = declaration?.getSourceFile().fileName ?? '';
	const parts = file.split(/[\\/]/);
	const dirName = parts[parts.length - 2];
	const base = parts[parts.length - 1];
	if (dirName === 'types') {
		return true;
	}
	if (base.startsWith('types.')) {
		return false;
	}
	return false;
};

const flattenDescription = (parts: readonly ts.SymbolDisplayPart[]): string => {
	return parts.map((part) => part.text).join(' ').replace(/\s+/g, ' ').trim();
};

/** Expand a union of string / number literals into the value list; anything else yields no values. */
const literalValues = (type: ts.Type): ReadonlyArray<string | number> | undefined => {
	if (!type.isUnion()) {
		return (void 0);
	}
	const values: Array<string | number> = [];
	for (const part of type.types) {
		if (part.flags & ts.TypeFlags.StringLiteral) {
			values.push((part as ts.StringLiteralType).value);
		} else if (part.flags & ts.TypeFlags.NumberLiteral) {
			values.push((part as ts.NumberLiteralType).value);
		} else if (part.flags & (ts.TypeFlags.Undefined | ts.TypeFlags.Null)) {
			continue;
		} else {
			return (void 0);
		}
	}
	return values.length > 0 ? values : (void 0);
};

/** Prefer the alias name (e.g. "HxGap") over the expanded union; values live in the shared type registry. */
const aliasText = (checker: ts.TypeChecker, type: ts.Type): string | undefined => {
	return type.aliasSymbol != null && type.aliasTypeArguments == null ? checker.symbolToString(type.aliasSymbol) : (void 0);
};

/**
 * Register the literal values of a shared type alias once, keyed by its name.
 * Every prop goes through here, custom or shared, so the registry covers all
 * type names the vocabulary fields can reference.
 */
const registerTypeValues = (checker: ts.TypeChecker, type: ts.Type, typeValues: Map<string, ReadonlyArray<string | number>>): void => {
	if (type.aliasSymbol == null || type.aliasTypeArguments != null) {
		return;
	}
	const values = literalValues(type);
	if (values == null) {
		return;
	}
	const key = checker.symbolToString(type.aliasSymbol);
	const existing = typeValues.get(key);
	if (existing == null) {
		typeValues.set(key, values);
	} else if (JSON.stringify(existing) !== JSON.stringify(values)) {
		throw new Error(`Shared type "${key}" has conflicting value lists.`);
	}
};

const collectFields = (
	program: ts.Program,
	node: NodeSource,
	bases: Map<string, GeneratedElementBase>,
	typeValues: Map<string, ReadonlyArray<string | number>>
): GeneratedNodeFields => {
	const checker = program.getTypeChecker();
	const pageSource = program.getSourceFile(resolve(here, '../', node.pageFile));
	if (pageSource == null) {
		throw new Error(`Source file not found: ${node.pageFile}`);
	}
	const reference = findTypeReference(pageSource, node.refName).node;
	const props = checker.getTypeAtLocation(reference).getProperties();

	const custom: Array<GeneratedField> = [];
	const common: string[] = [];
	for (const prop of props) {
		const name = prop.getName();
		if (name.startsWith(DATA_ATTR_PREFIX) || GROUP_OWNED_PROPS.has(name)) {
			continue;
		}
		const declaration = prop.declarations?.[0];
		const nonNullable = checker.getNonNullableType(checker.getTypeOfSymbolAtLocation(prop, reference));
		registerTypeValues(checker, nonNullable, typeValues);
		if (isCommonDeclaration(declaration)) {
			common.push(name);
			continue;
		}
		const alias = aliasText(checker, nonNullable);
		const values = alias == null ? literalValues(nonNullable) : (void 0);
		const field: GeneratedField = {
			name,
			type: alias ?? checker.typeToString(nonNullable, (void 0), ts.TypeFormatFlags.NoTruncation),
			...(values == null ? {} : {values}),
			description: flattenDescription(prop.getDocumentationComment(checker))
		};
		const override = node.overrides?.[name];
		custom.push(override == null ? field : {...field, ...override});
	}
	return {custom, common, base: collectBase(pageSource, checker, bases, node.file)};
};

/**
 * Extract the element base from the `PageContentNodeStdProps<E, EA, T, O>`
 * instantiation of the node: the attrs and events of the rendered element,
 * minus `style` / `children` and the omitted names. Bases are shared by key,
 * so nodes rendering the same element reference one entry.
 */
const collectBase = (
	pageSource: ts.SourceFile,
	checker: ts.TypeChecker,
	bases: Map<string, GeneratedElementBase>,
	nodeFile: string
): string => {
	const stdReference = findTypeReference(pageSource, 'PageContentNodeStdProps');
	const typeArgs = stdReference.typeArguments ?? [];
	if (typeArgs.length < 4) {
		throw new Error(`PageContentNodeStdProps reference in ${pageSource.fileName} has no full type arguments.`);
	}
	const eaType = checker.getTypeAtLocation(typeArgs[1]);
	const omitted = (literalValues(checker.getTypeAtLocation(typeArgs[3])) ?? []) as string[];
	const omittedSet = new Set(['style', 'children', ...omitted]);

	const attrs: string[] = [];
	const events: string[] = [];
	for (const prop of eaType.getProperties()) {
		const name = prop.getName();
		if (omittedSet.has(name)) {
			continue;
		}
		if (/^on[A-Z]/.test(name)) {
			events.push(name);
		} else {
			attrs.push(name);
		}
	}
	const key = checker.typeToString(eaType, (void 0), ts.TypeFormatFlags.NoTruncation);
	const existing = bases.get(key);
	if (existing == null) {
		bases.set(key, {attrs, events});
	} else if (JSON.stringify(existing) !== JSON.stringify({attrs, events})) {
		throw new Error(`Element base "${key}" differs between nodes; "${nodeFile}" disagrees with an earlier node.`);
	}
	return key;
};

const renderNodeModule = (fields: GeneratedNodeFields): string => {
	const body = JSON.stringify(fields, null, '\t');
	return `// Generated by ai/generate-fields.ts at build time. Do not edit by hand.
import type {GeneratedNodeFields} from '../types.ts';

export const GENERATED_FIELDS: GeneratedNodeFields = ${body};
`;
};

const renderBasesModule = (bases: Record<string, GeneratedElementBase>): string => {
	const body = JSON.stringify(bases, null, '\t');
	return `// Generated by ai/generate-fields.ts at build time. Do not edit by hand.
import type {GeneratedElementBase} from '../types.ts';

export const GENERATED_BASES: Record<string, GeneratedElementBase> = ${body};
`;
};

const renderTypesModule = (types: Record<string, ReadonlyArray<string | number>>): string => {
	const body = JSON.stringify(types, null, '\t');
	return `// Generated by ai/generate-fields.ts at build time. Do not edit by hand.
import type {GeneratedTypes} from '../types.ts';

export const GENERATED_TYPES: GeneratedTypes = ${body};
`;
};

/**
 * Derive the per-node AI field tables from the component prop types, one file
 * per node. Custom fields carry the type text and JSDoc description of the
 * source interface; shared type values and shared props are described once
 * (`types.ts` and the hand-maintained `common.ts`); element bases hold the
 * per-element attrs and events, shared by all nodes rendering the same element.
 */
export const writeGeneratedAiFields = (): void => {
	const program = createProgram();
	const bases = new Map<string, GeneratedElementBase>();
	const typeValues = new Map<string, ReadonlyArray<string | number>>();
	const generatedDir = resolve(here, 'spec');
	mkdirSync(generatedDir, {recursive: true});
	for (const node of NODE_SOURCES) {
		const fields = collectFields(program, node, bases, typeValues);
		writeIfChanged(resolve(generatedDir, `${node.file}.ts`), renderNodeModule(fields));
	}
	writeIfChanged(resolve(generatedDir, 'bases.ts'), renderBasesModule(Object.fromEntries(bases)));
	writeIfChanged(resolve(generatedDir, 'types.ts'), renderTypesModule(Object.fromEntries(typeValues)));
};

const writeIfChanged = (target: string, content: string): void => {
	if (!existsSync(target) || readFileSync(target, 'utf8') !== content) {
		mkdirSync(dirname(target), {recursive: true});
		writeFileSync(target, content);
	}
};
