import {existsSync, readFileSync, readdirSync, statSync, writeFileSync} from 'node:fs';
import {join} from 'path';
import type {Plugin} from 'vite-plus';

/**
 * Generate barrel JavaScript files from `.d.ts` files where rolldown's
 * preserveModules did not produce a runtime file.
 *
 * Parses re-export declarations and emits the corresponding `.js` file,
 * skipping type-only exports. This covers `index.d.ts` as well as companion
 * barrels such as `ai-index.d.ts`.
 */
export const generateBarrelJsPlugin = (distDir: string): Plugin => {
	return {
		name: 'hx-generate-barrel-index-js',
		closeBundle() {
			const start = process.hrtime();
			let count = 0;

			function walk(dir: string, fn: (dir: string) => void): void {
				for (const entry of readdirSync(dir)) {
					const full = join(dir, entry);
					if (statSync(full).isDirectory()) {
						walk(full, fn);
					}
				}
				fn(dir);
			}

			function runtimeTarget(dir: string, target: string): string | undefined {
				if (existsSync(join(dir, `${target}.js`))) {
					return `${target}.js`;
				}
				if (existsSync(join(dir, target, 'index.js'))) {
					return `${target}/index.js`;
				}
				return (void 0);
			}

			function generateFile(dir: string, dtsFile: string): boolean {
				const jsFile = dtsFile.replace(/\.d\.ts$/, '.js');
				if (existsSync(join(dir, jsFile))) {
					return false;
				}

				const content = readFileSync(join(dir, dtsFile), 'utf8');
				const lines: Array<string> = [];

				for (const raw of content.split('\n')) {
					const line = raw.trim();
					if (line.length === 0) {
						continue;
					}

					// export * from './xxx';
					const starMatch = line.match(/^export \* from ['"]([^'"]+)['"];?$/);
					if (starMatch) {
						const target = runtimeTarget(dir, starMatch[1]);
						if (target != null) {
							lines.push(`export * from '${target}';`);
						}
						continue;
					}

					// export type { ... } → skip
					if (line.startsWith('export type {')) {
						continue;
					}

					// export { type A, B } from './xxx';
					const namedMatch = line.match(/^export \{([^}]*)\} from ['"]([^'"]+)['"];?$/);
					if (namedMatch) {
						const names = namedMatch[1]
							.split(',')
							.map(s => s.trim())
							.filter(s => !s.startsWith('type '));
						const target = runtimeTarget(dir, namedMatch[2]);
						if (names.length > 0 && target != null) {
							lines.push(`export { ${names.join(', ')} } from '${target}';`);
						}
					}
				}

				if (lines.length > 0) {
					writeFileSync(join(dir, jsFile), lines.join('\n') + '\n');
					return true;
				}
				return false;
			}

			function generate(dir: string): number {
				let generated = 0;
				const entries = readdirSync(dir).filter((entry) => entry.endsWith('.d.ts'));
				// Generate companion barrels before index files so the index can resolve them.
				entries.sort((a, b) => Number(a === 'index.d.ts') - Number(b === 'index.d.ts'));
				for (const entry of entries) {
					if (generateFile(dir, entry)) {
						generated++;
					}
				}
				return generated;
			}

			try {
				walk(distDir, (dir) => {
					count += generate(dir);
				});
				const diff = process.hrtime(start);
				const ms = Math.round(diff[0] * 1000 + diff[1] / 1e6);
				console.log(`\x1B[32m✓ ${count} barrel indexes generated in ${ms}ms`);
			} catch (e) {
				const diff = process.hrtime(start);
				const ms = Math.round(diff[0] * 1000 + diff[1] / 1e6);
				console.log(`\x1B[31m✗ barrel indexes failed in ${ms}ms`);
				this.error(e as Error);
			}
		}
	};
};
