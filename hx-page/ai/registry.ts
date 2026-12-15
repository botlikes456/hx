import type {NodeSpec} from './types';

/** Registered node specs, keyed by node type, in registration order. */
const SPECS = new Map<string, NodeSpec>();

/**
 * Register one node spec. Called by every `components/<name>/builder.ts`
 * module at load time, mirroring how the component constructors register with
 * `HxPageRuntime`; the vocabulary reads the registry instead of a
 * hand-maintained list.
 */
export const registerNodeSpec = (spec: NodeSpec): void => {
	SPECS.set(spec.type, spec);
};

/** All registered specs, in registration order. */
export const nodeSpecs = (): readonly NodeSpec[] => {
	return [...SPECS.values()];
};
