// Release-only helper, run by .github/workflows/docs.yml on the gh-pages branch.
//
// Usage: node scripts/versions-merge.mjs <gh-pages dir> <version>
//
//   - upserts {version, path: "r/<version>/"} into <gh-pages dir>/versions.json
//     (paths are relative to the site root so project pages under /<repo>/ work too)
//   - rewrites <gh-pages dir>/index.html as a redirect to the newest version
//
// The gh-pages branch is append-only for old versions: r/<old>/ directories are never
// rebuilt, so a released docs version stays exactly as it shipped.
import {readFileSync, writeFileSync, existsSync} from 'node:fs';
import {join, resolve} from 'node:path';

const [, , siteDirArg, versionArg] = process.argv;
if (siteDirArg == null || versionArg == null) {
	console.error('usage: node scripts/versions-merge.mjs <site dir> <version>');
	process.exit(1);
}

const siteDir = resolve(siteDirArg);
const version = versionArg.trim().replace(/^r-/, '');
const manifestPath = join(siteDir, 'versions.json');

const manifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')) : [];
const others = manifest.filter(entry => entry.version !== version);
const next = [...others, {version, path: `r/${version}/`}]
	.sort((a, b) => compareVersions(a.version, b.version));

writeFileSync(manifestPath, `${JSON.stringify(next, null, 2)}\n`);

// The root page must not be visible: the newest version path is inlined, so the jump
// happens synchronously in <head>. Meta refresh is the no-JS fallback, and the body is
// intentionally empty so nothing flashes before the redirect.
const latestPath = next[0].path;
writeFileSync(join(siteDir, 'index.html'), `<!doctype html>
<html lang="en">
    <head>
        <meta charset="UTF-8" />
        <meta name="robots" content="noindex" />
        <meta http-equiv="refresh" content="0; url=${latestPath}" />
        <script>location.replace(${JSON.stringify(latestPath)});</script>
        <title>hx documentation</title>
        <style>html{background:#fff}</style>
    </head>
    <body></body>
</html>
`);

console.log(`versions.json now lists ${next.length} version(s); latest is ${next[0].version}`);

/** newest first; post/pre-release suffixes compare numerically, enough for x.y.z[-n] */
function compareVersions(a, b) {
	const pa = a.split(/[.-]/).map(part => Number.parseInt(part, 10) || 0);
	const pb = b.split(/[.-]/).map(part => Number.parseInt(part, 10) || 0);
	const length = Math.max(pa.length, pb.length);
	for (let i = 0; i < length; i++) {
		const diff = (pb[i] ?? 0) - (pa[i] ?? 0);
		if (diff !== 0) {
			return diff;
		}
	}
	return 0;
}
