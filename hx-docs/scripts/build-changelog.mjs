// Builds the changelog pages from git commits and an optional persisted base file.
//
// The base file is `change-logs.txt` at the root of the gh-pages branch. It
// stores the release sections oldest-first (in English); each docs build appends
// the next release and writes one MDX page per language from the accumulated
// text. Adding a language needs an entry in languages.json, a matching
// content/<lang>/changelog/overview directory, and its labels in
// scripts/changelog-locales/<lang>.json (or the built-in strings table).
//
// Without CHANGELOG_BASE (local development) the script rebuilds every release
// from scratch out of the semver tags, starting at 0.1.1. In CI the docs
// workflow checks out gh-pages first and passes CHANGELOG_BASE,
// CHANGELOG_OUTPUT and CHANGELOG_CURRENT_VERSION. When the workflow rebuilds
// the newest release it also sets CHANGELOG_REPLACE_LATEST=1, which replaces
// that release's existing section instead of leaving the stale one in place.
import {execFileSync} from 'node:child_process';
import {existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {dirname, join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const docsRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const repoRoot = resolve(docsRoot, '..');
const languages = JSON.parse(readFileSync(join(docsRoot, 'languages.json'), 'utf8')).map(language => language.code);
const minimumVersion = [0, 1, 1];

const basePath = process.env.CHANGELOG_BASE?.trim();
const outputPath = process.env.CHANGELOG_OUTPUT?.trim();
const currentVersion = process.env.CHANGELOG_CURRENT_VERSION?.trim();
const replaceLatest = process.env.CHANGELOG_REPLACE_LATEST === '1';

const groups = [
	['feat'],
	['fix'],
	['perf'],
	['docs'],
	['refactor'],
	['build'],
	['ci'],
	['test'],
	['chore'],
	['other']
];
const groupOrder = groups.map(([type]) => type);
const groupSet = new Set(groupOrder);

const strings = {
	en: {
		title: 'Changelog',
		intro: 'Release notes for [`@hxbl/data`](/data/overview), [`@hxbl/components`](/components/overview) and `@hxbl/page`. All three packages are versioned and published together from this repository; this page is generated from the git history and accumulated per release.',
		empty: 'Release notes are generated from the repository history and are unavailable in this checkout.',
		noChanges: 'No changes recorded.',
		groups: {
			feat: 'Features', fix: 'Fixes', perf: 'Performance', docs: 'Documentation',
			refactor: 'Refactoring', build: 'Build', ci: 'CI', test: 'Tests',
			chore: 'Chores', other: 'Other Changes'
		}
	},
	fr: {
		title: 'Journal des modifications',
		intro: "Notes de version pour [`@hxbl/data`](/data/overview), [`@hxbl/components`](/components/overview) et `@hxbl/page`. Les trois paquets sont versionnés et publiés ensemble depuis ce dépôt ; cette page est générée à partir de l'historique git et accumulée à chaque version.",
		empty: "Les notes de version sont générées à partir de l'historique du dépôt et ne sont pas disponibles dans ce checkout.",
		noChanges: 'Aucun changement enregistré.',
		groups: {
			feat: 'Nouveautés', fix: 'Corrections', perf: 'Performance', docs: 'Documentation',
			refactor: 'Refactorisation', build: 'Build', ci: 'CI', test: 'Tests',
			chore: 'Tâches internes', other: 'Autres changements'
		}
	},
	'zh-CN': {
		title: '更新日志',
		intro: '`@hxbl/data`、`@hxbl/components` 和 `@hxbl/page` 的版本说明。三个包在同一仓库中一起版本化并发布；本页根据 git 历史生成，并按版本累积。',
		empty: '版本说明根据仓库历史生成，当前检出中不可用。',
		noChanges: '没有记录变更。',
		groups: {
			feat: '新功能', fix: '修复', perf: '性能', docs: '文档',
			refactor: '重构', build: '构建', ci: 'CI', test: '测试',
			chore: '杂项', other: '其他变更'
		}
	},
	lzh: {
		title: '更定录',
		intro: '`@hxbl/data`、`@hxbl/components` 与 `@hxbl/page` 之版本记。三包同仓而版，共发布；此页据 git 史而成，逐版累之。',
		empty: '版本记据仓史而成，此检出中不可得。',
		noChanges: '无所记。',
		groups: {
			feat: '新', fix: '修', perf: '能', docs: '文',
			refactor: '整', build: '构', ci: 'CI', test: '试',
			chore: '杂', other: '其他'
		}
	}
};

const git = (args) => execFileSync('git', args, {cwd: repoRoot, encoding: 'utf8'}).trim();
const tryGit = (args) => {
	try {
		return git(args);
	} catch {
		return '';
	}
};

const parseVersion = (version) => version.split('.').map(part => Number(part));
const compareVersions = (left, right) => {
	const a = parseVersion(left);
	const b = parseVersion(right);
	for (let index = 0; index < Math.max(a.length, b.length); index++) {
		const difference = (a[index] ?? 0) - (b[index] ?? 0);
		if (difference !== 0) {
			return difference;
		}
	}
	return 0;
};
const isReleaseTag = (tag) => /^\d+\.\d+\.\d+$/.test(tag);
const isWantedVersion = (version) => compareVersions(version, minimumVersion.join('.')) >= 0;

// Commit subjects end up in MDX: escape characters that Markdown or MDX would interpret.
const escapeText = (text) => text
	.replace(/\\/g, '\\\\')
	.replace(/&/g, '&amp;')
	.replace(/</g, '&lt;')
	.replace(/>/g, '&gt;')
	.replace(/\{/g, '&#123;')
	.replace(/\}/g, '&#125;')
	.replace(/\*/g, '\\*')
	.replace(/_/g, '\\_')
	.replace(/\[/g, '\\[')
	.replace(/\]/g, '\\]')
	.replace(/`/g, '\\`')
	.replace(/^#/, '\\#');

const parseSubject = (subject) => {
	const match = subject.match(/^([a-zA-Z]+)(?:\(([^)]+)\))?!?:\s*(.*)$/);
	if (match == null) {
		return {type: 'other', scope: (void 0), text: subject};
	}
	return {type: match[1].toLowerCase(), scope: match[2], text: match[3]};
};

const repository = (() => {
	if (process.env.GITHUB_REPOSITORY != null && process.env.GITHUB_REPOSITORY !== '') {
		return process.env.GITHUB_REPOSITORY;
	}
	const remote = tryGit(['remote', 'get-url', 'origin']);
	const match = remote.match(/github\.com[:/]([^/]+)\/(.+?)(?:\.git)?$/);
	return match == null ? (void 0) : `${match[1]}/${match[2]}`;
})();

const renderCommit = (commit) => {
	const scope = commit.scope == null ? '' : `**${escapeText(commit.scope)}:** `;
	const hash = repository == null
		? `\`${commit.short}\``
		: `[${commit.short}](https://github.com/${repository}/commit/${commit.full})`;
	return `- ${scope}${escapeText(commit.text)} (${hash})`;
};

const loadChangelogStrings = (language) => {
	if (strings[language] != null) {
		return strings[language];
	}
	const file = join(docsRoot, 'scripts', 'changelog-locales', `${language}.json`);
	if (!existsSync(file)) {
		return strings.en;
	}
	return JSON.parse(readFileSync(file, 'utf8'));
};

const renderRelease = (release, language) => {
	const localized = loadChangelogStrings(language);
	const lines = [`## ${release.version} — ${release.date}`, ''];
	if (release.groups.size === 0) {
		lines.push(localized.noChanges, '');
		return lines;
	}
	for (const type of groupOrder) {
		const commits = release.groups.get(type);
		if (commits == null || commits.length === 0) {
			continue;
		}
		lines.push(`### ${localized.groups[type] ?? strings.en.groups[type]}`, '');
		lines.push(...commits.map(renderCommit));
		lines.push('');
	}
	return lines;
};

const tags = tryGit(['tag', '--list', '--merged', 'HEAD'])
	.split('\n')
	.map(tag => tag.trim())
	.filter(isReleaseTag)
	.sort(compareVersions);
const wantedTags = tags.filter(isWantedVersion);

const previousVersion = (version) => {
	const lower = tags.filter(tag => compareVersions(tag, version) < 0);
	return lower.length === 0 ? (void 0) : lower[lower.length - 1];
};

const collectRelease = (version, ref) => {
	const previous = previousVersion(version);
	const range = previous == null ? ref : `${previous}..${ref}`;
	const date = tryGit(['log', '-1', '--format=%ad', '--date=short', ref]);
	const log = tryGit(['log', '--no-merges', '--format=%H%x09%h%x09%s', range]);
	const grouped = new Map(groupOrder.map(type => [type, []]));
	for (const line of log.split('\n')) {
		if (line === '') {
			continue;
		}
		const [full, short, subject] = line.split('\t');
		if (full == null || short == null || subject == null) {
			continue;
		}
		const parsed = parseSubject(subject);
		if (parsed.type === 'chore' && parsed.scope === 'release') {
			continue;
		}
		const commit = {full, short, ...parsed};
		grouped.get(groupSet.has(parsed.type) ? parsed.type : 'other').push(commit);
	}
	return {
		version,
		date: date === '' ? 'unknown' : date,
		groups: new Map([...grouped].filter(([, commits]) => commits.length !== 0))
	};
};

const releases = new Map();
for (const tag of wantedTags) {
	releases.set(tag, collectRelease(tag, tag));
}
if (currentVersion != null && currentVersion !== '' && isReleaseTag(currentVersion) && isWantedVersion(currentVersion) && !releases.has(currentVersion)) {
	releases.set(currentVersion, collectRelease(currentVersion, tags.includes(currentVersion) ? currentVersion : 'HEAD'));
}

const splitSections = (text) => {
	const headings = [...text.matchAll(/^## (\d+\.\d+\.\d+)(?: — .*)?$/gm)];
	return headings.map((match, index) => ({
		version: match[1],
		text: text.slice(match.index, index + 1 < headings.length ? headings[index + 1].index : undefined).trim()
	}));
};

const hasVersion = (text, version) => splitSections(text).some(section => section.version === version);
const appendSection = (text, section) => {
	const current = text.trim();
	return current === '' ? `${section}\n` : `${current}\n\n${section}\n`;
};
const replaceSection = (text, version, section) => {
	const sections = splitSections(text);
	const index = sections.findIndex(candidate => candidate.version === version);
	if (index < 0) {
		return appendSection(text, section);
	}
	const prefixEnd = text.indexOf(sections[0].text);
	const prefix = prefixEnd > 0 ? text.slice(0, prefixEnd).trim() : '';
	const parts = sections.map((candidate, position) => position === index ? section : candidate.text);
	return `${[prefix, ...parts].filter(part => part !== '').join('\n\n').trim()}\n`;
};

const baseSection = (version) => {
	const release = releases.get(version);
	return release == null ? (void 0) : renderRelease(release, 'en').join('\n').trim();
};

let base = '';
if (basePath != null && basePath !== '' && existsSync(basePath)) {
	base = readFileSync(basePath, 'utf8');
}

// First run without an accumulated file: rebuild the history from tags.
if (base.trim() === '') {
	for (const tag of wantedTags) {
		if (!hasVersion(base, tag)) {
			const section = baseSection(tag);
			if (section != null) {
				base = appendSection(base, section);
			}
		}
	}
}

// A release being built before its tag exists on the checked-out history is
// rendered from previousTag..HEAD.
if (currentVersion != null && currentVersion !== '' && isReleaseTag(currentVersion) && isWantedVersion(currentVersion)) {
	const section = baseSection(currentVersion);
	if (section != null) {
		if (!hasVersion(base, currentVersion)) {
			base = appendSection(base, section);
		} else if (replaceLatest) {
			base = replaceSection(base, currentVersion, section);
		}
	}
}

// A persisted base that is missing older entries (for example the first run
// after this mechanism is introduced) is filled in without touching existing text.
if (currentVersion == null || currentVersion === '') {
	for (const tag of wantedTags) {
		if (!hasVersion(base, tag)) {
			const section = baseSection(tag);
			if (section != null) {
				base = appendSection(base, section);
			}
		}
	}
}

if (outputPath != null && outputPath !== '') {
	mkdirSync(dirname(outputPath), {recursive: true});
	writeFileSync(outputPath, `${base.trim()}\n`);
}

// When building a frozen version, do not leak releases newer than that version
// into its changelog page if the persisted base was advanced by a later run.
const visibleSections = currentVersion == null || currentVersion === ''
	? splitSections(base)
	: splitSections(base).filter(section => compareVersions(section.version, currentVersion) <= 0);
const sections = visibleSections.reverse();

const outputs = [];
for (const language of languages) {
	const pageDir = join(docsRoot, 'content', language, 'changelog/overview');
	if (!existsSync(join(pageDir, 'page.json'))) {
		continue;
	}
	const localized = loadChangelogStrings(language);
	const lines = [`# ${localized.title}`, '', localized.intro, ''];
	if (sections.length === 0) {
		lines.push(localized.empty, '');
	} else {
		for (const section of sections) {
			const release = releases.get(section.version);
			lines.push(release == null ? section.text : renderRelease(release, language).join('\n').trim(), '');
		}
	}
	const output = join(pageDir, 'sections/01-changelog.mdx');
	mkdirSync(dirname(output), {recursive: true});
	writeFileSync(output, `${lines.join('\n').trimEnd()}\n`);
	outputs.push(output);
}

console.log(`Changelog: ${sections.length} release(s) -> ${outputs.join(', ')}${outputPath == null || outputPath === '' ? '' : `; base -> ${outputPath}`}`);
