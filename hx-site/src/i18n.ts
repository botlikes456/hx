import {SITE_LOCALES} from './locales';

export type Language = 'en' | 'zh-CN' | 'ja' | 'ko' | 'es' | 'pt' | 'de' | 'ru' | 'it' | 'nl' | 'vi' | 'id' | 'th' | 'ar' | 'ms';

export interface SiteLanguageInfo {
	code: Language;
	nativeLabel: string;
	dir: 'ltr' | 'rtl';
}

export const SITE_LANGUAGES: SiteLanguageInfo[] = [
	{code: 'en', nativeLabel: 'English', dir: 'ltr'},
	{code: 'zh-CN', nativeLabel: '简体中文', dir: 'ltr'},
	{code: 'ja', nativeLabel: '日本語', dir: 'ltr'},
	{code: 'ko', nativeLabel: '한국어', dir: 'ltr'},
	{code: 'es', nativeLabel: 'Español', dir: 'ltr'},
	{code: 'pt', nativeLabel: 'Português', dir: 'ltr'},
	{code: 'de', nativeLabel: 'Deutsch', dir: 'ltr'},
	{code: 'ru', nativeLabel: 'Русский', dir: 'ltr'},
	{code: 'it', nativeLabel: 'Italiano', dir: 'ltr'},
	{code: 'nl', nativeLabel: 'Nederlands', dir: 'ltr'},
	{code: 'vi', nativeLabel: 'Tiếng Việt', dir: 'ltr'},
	{code: 'id', nativeLabel: 'Bahasa Indonesia', dir: 'ltr'},
	{code: 'th', nativeLabel: 'ไทย', dir: 'ltr'},
	{code: 'ar', nativeLabel: 'العربية', dir: 'rtl'},
	{code: 'ms', nativeLabel: 'Bahasa Melayu', dir: 'ltr'}
];

const en = {
	nav: {
		components: 'Components',
		pageDsl: 'Page DSL',
		data: 'Data',
		docs: 'Docs',
		storybook: 'Storybook',
		github: 'GitHub',
		switchLabel: '中文',
		switchAria: 'Switch language to Chinese',
		languageLabel: 'Language'
	},
	hero: {
		kicker: '@hxbl/components · @hxbl/data · @hxbl/page',
		buildLabel: 'Latest build',
		titleLine1: 'Interfaces that',
		titleLine2: 'think in data.',
		sub: 'Reactive models, automatic binding and a tree-shaped page DSL — one small React stack for enterprise applications.',
		docsCta: 'Read the docs',
		storybookCta: 'Open Storybook',
		githubCta: 'GitHub',
		installCommand: 'npm install @hxbl/components',
		copy: 'Copy',
		copied: 'Copied',
		previewAria: 'Order workspace preview',
		sidebarTitle: 'Operations',
		sidebarOrders: 'Orders',
		sidebarCustomers: 'Customers',
		sidebarProducts: 'Products',
		sidebarReports: 'Reports'
	},
	reactive: {
		label: 'Reactive Model + Auto Binding',
		titleLine1: 'One model.',
		titleLine2: 'Zero wiring.',
		desc: 'Mutate a reactive model and only the dependents update. Bind inputs with $model and $field — the binding inherits down the tree, so there are no handlers to wire.',
		modelTitle: 'Reactive Model',
		modelHint: '@hxbl/data · path-addressed events',
		eventLabel: 'change',
		eventIdle: 'waiting for edits',
		bindingTitle: 'Auto Binding',
		bindingHint: '$model on the box · $field on each input',
		customer: 'Customer',
		email: 'Email',
		priority: 'Priority',
		priorityNormal: 'Normal',
		priorityHigh: 'High',
		footnote: 'Edit any field — the model path updates, and every dependent re-renders.',
		customerPlaceholder: 'Customer name',
		emailPlaceholder: 'name@example.com'
	},
	dsl: {
		label: 'Stateless React + DSLilize',
		titleLine1: 'Programmers write JSX.',
		titleLine2: 'Designers describe.',
		desc: 'Designers and BAs describe the page as a readable tree in the @hxbl/page DSL. Programmers deepen the same tree with the model, validation and events — no rewrite, no handoff loss.',
		codeTitle: 'DSLilize',
		codeHint: '@hxbl/page · the whole page is one tree',
		renderTitle: 'Stateless React',
		renderHint: 'data is state · the tree renders from the model',
		codeComment: '// order page — the tree is plain data',
		previewTitle: 'Order',
		previewCustomer: 'Customer',
		previewPriority: 'Priority',
		previewDue: 'Due date',
		previewSubmit: 'Submit',
		previewReset: 'Reset',
		priorityNormal: 'Normal',
		priorityHigh: 'High',
		itemSku: 'SKU',
		itemName: 'Item',
		itemQty: 'Qty'
	},
	gallery: {
		eyebrow: 'Real components',
		titleLine1: 'Every control,',
		titleLine2: 'live.',
		lead: 'Not screenshots. The controls below are the real @hxbl/components, rendered on this page.',
		primary: 'Primary',
		secondary: 'Secondary',
		ghost: 'Ghost',
		overview: 'Overview',
		items: 'Items',
		history: 'History',
		overviewBody: 'General order settings are bound to the same reactive model.',
		itemsBody: 'Items are a reactive array inside the same model.',
		historyBody: 'Every change emits a path-addressed event.',
		dateLabel: 'Due date',
		inputPlaceholder: 'Ada Lovelace',
		tableSku: 'SKU',
		tableItem: 'Item',
		tableQty: 'Qty'
	},
	scenario: {
		eyebrow: 'Real scenario',
		titleLine1: 'An order page,',
		titleLine2: 'built from data.',
		lead: 'One reactive model. Layout, form fields, a table and actions — rendered from a single readable tree.',
		workspaceTitle: 'Order workspace',
		locked: 'Locked',
		callout: 'Edit the order, review the items and submit. Validation, reactive states, overlays and toasts use native HX page capabilities.',
		panelTitle: 'Order details',
		tabDetails: 'Details',
		tabItems: 'Items',
		tabPreview: 'Preview',
		customer: 'Customer',
		customerTooltip: 'Legal name used on the invoice',
		email: 'Email',
		amount: 'Amount',
		priority: 'Priority',
		priorityNormal: 'Normal',
		priorityHigh: 'High',
		dueDate: 'Due date',
		notes: 'Notes',
		itemsColumnSku: 'SKU',
		itemsColumnItem: 'Item',
		itemsColumnQty: 'Qty',
		itemsColumnPrice: 'Price',
		orderSummary: 'Order summary',
		customerColon: 'Customer:',
		emailColon: 'Email:',
		amountColon: 'Amount:',
		priorityColon: 'Priority:',
		dueDateColon: 'Due date:',
		moreActions: 'More actions',
		previewOrder: 'Preview order',
		toggleLock: 'Toggle lock',
		resetForm: 'Reset form',
		discardChanges: 'Discard changes',
		reviewSubmit: 'Review & submit',
		orderPreview: 'Order preview',
		cancel: 'Cancel',
		confirmSubmit: 'Confirm & submit',
		discardConfirm: 'Discard the current order changes?',
		orderSubmitted: 'Order submitted',
		validationCustomer: 'At least 3 characters',
		validationEmail: 'Enter a valid email',
		actions: {
			draft: 'Draft',
			locked: 'Locked',
			unlocked: 'Unlocked',
			reset: 'Reset',
			submitted: 'Submitted',
			discarded: 'Discarded',
			keptEditing: 'Kept editing'
		}
	},
	cta: {
		titleLine1: 'Start building',
		titleLine2: 'with HX.',
		body: 'Install the package, open the Storybook, or read the docs. Non-commercial use is MIT; commercial use registers free.',
		docsCta: 'Read the docs',
		storybookCta: 'Open Storybook'
	},
	footer: {
		license: 'HX · MIT for non-commercial use · commercial registration required',
		linksLabel: 'Project links'
	}
};

const zh: typeof en = {
	nav: {
		components: '组件',
		pageDsl: '页面 DSL',
		data: '数据',
		docs: '文档',
		storybook: 'Storybook',
		github: 'GitHub',
		switchLabel: 'EN',
		switchAria: '切换语言为英文',
		languageLabel: '语言'
	},
	hero: {
		kicker: '@hxbl/components · @hxbl/data · @hxbl/page',
		buildLabel: '最新构建',
		titleLine1: '以数据思考的',
		titleLine2: '界面。',
		sub: '响应式模型、自动绑定与树形页面 DSL —— 一套面向企业应用的轻量 React 技术栈。',
		docsCta: '阅读文档',
		storybookCta: '打开 Storybook',
		githubCta: 'GitHub',
		installCommand: 'npm install @hxbl/components',
		copy: '复制',
		copied: '已复制',
		previewAria: '订单工作台预览',
		sidebarTitle: '运营',
		sidebarOrders: '订单',
		sidebarCustomers: '客户',
		sidebarProducts: '商品',
		sidebarReports: '报表'
	},
	reactive: {
		label: '响应式模型 + 自动绑定',
		titleLine1: '一个模型，',
		titleLine2: '零接线。',
		desc: '修改响应式模型，只有依赖它的部分会更新。用 $model 与 $field 绑定输入 —— 绑定沿组件树自动继承，不需要手写事件接线。',
		modelTitle: '响应式模型',
		modelHint: '@hxbl/data · 路径寻址事件',
		eventLabel: 'change',
		eventIdle: '等待编辑',
		bindingTitle: '自动绑定',
		bindingHint: '容器上的 $model · 每个输入上的 $field',
		customer: '客户',
		email: '邮箱',
		priority: '优先级',
		priorityNormal: '普通',
		priorityHigh: '高',
		footnote: '修改任意字段 —— 对应模型路径更新，所有依赖它的界面自动刷新。',
		customerPlaceholder: '客户名称',
		emailPlaceholder: 'name@example.com'
	},
	dsl: {
		label: 'Stateless React + DSLilize',
		titleLine1: '程序员写 JSX，',
		titleLine2: '设计师描述页面。',
		desc: '设计师与 BA 用 @hxbl/page DSL 把页面描述成一棵可读的树，程序员在同一棵树上接入模型、校验与事件 —— 不重写，交接零损耗。',
		codeTitle: 'DSLilize',
		codeHint: '@hxbl/page · 整页就是一棵树',
		renderTitle: 'Stateless React',
		renderHint: '数据即状态 · 页面树由模型驱动渲染',
		codeComment: '// 订单页 —— 整棵树就是普通数据',
		previewTitle: '订单',
		previewCustomer: '客户',
		previewPriority: '优先级',
		previewDue: '到期日',
		previewSubmit: '提交',
		previewReset: '重置',
		priorityNormal: '普通',
		priorityHigh: '高',
		itemSku: 'SKU',
		itemName: '商品',
		itemQty: '数量'
	},
	gallery: {
		eyebrow: '真实组件',
		titleLine1: '每个控件，',
		titleLine2: '实时可用。',
		lead: '不是截图。下面的控件全部是真实的 @hxbl/components，直接渲染在这个页面上。',
		primary: '主要',
		secondary: '次要',
		ghost: '幽灵',
		overview: '概览',
		items: '明细',
		history: '记录',
		overviewBody: '订单基础设置绑定在同一个响应式模型上。',
		itemsBody: '明细是同一个模型里的响应式数组。',
		historyBody: '每次修改都会发出路径寻址事件。',
		dateLabel: '到期日',
		inputPlaceholder: 'Ada Lovelace',
		tableSku: 'SKU',
		tableItem: '商品',
		tableQty: '数量'
	},
	scenario: {
		eyebrow: '真实场景',
		titleLine1: '一个由数据',
		titleLine2: '构建的订单页。',
		lead: '一个响应式模型。布局、表单字段、表格与操作 —— 全部由一棵可读的树渲染。',
		workspaceTitle: '订单工作台',
		locked: '已锁定',
		callout: '编辑订单、检查明细并提交。校验、响应式状态、浮层与提示全部使用 HX 页面原生能力。',
		panelTitle: '订单详情',
		tabDetails: '详情',
		tabItems: '明细',
		tabPreview: '预览',
		customer: '客户',
		customerTooltip: '发票上使用的法定名称',
		email: '邮箱',
		amount: '金额',
		priority: '优先级',
		priorityNormal: '普通',
		priorityHigh: '高',
		dueDate: '到期日',
		notes: '备注',
		itemsColumnSku: 'SKU',
		itemsColumnItem: '商品',
		itemsColumnQty: '数量',
		itemsColumnPrice: '价格',
		orderSummary: '订单摘要',
		customerColon: '客户：',
		emailColon: '邮箱：',
		amountColon: '金额：',
		priorityColon: '优先级：',
		dueDateColon: '到期日：',
		moreActions: '更多操作',
		previewOrder: '预览订单',
		toggleLock: '切换锁定',
		resetForm: '重置表单',
		discardChanges: '放弃修改',
		reviewSubmit: '检查并提交',
		orderPreview: '订单预览',
		cancel: '取消',
		confirmSubmit: '确认并提交',
		discardConfirm: '放弃当前订单的修改吗？',
		orderSubmitted: '订单已提交',
		validationCustomer: '至少 3 个字符',
		validationEmail: '请输入有效的邮箱',
		actions: {
			draft: '草稿',
			locked: '已锁定',
			unlocked: '已解锁',
			reset: '已重置',
			submitted: '已提交',
			discarded: '已放弃',
			keptEditing: '继续编辑'
		}
	},
	cta: {
		titleLine1: '用 HX',
		titleLine2: '开始构建。',
		body: '安装包、打开 Storybook，或者阅读文档。非商业用途采用 MIT 许可；商业用途免费登记。',
		docsCta: '阅读文档',
		storybookCta: '打开 Storybook'
	},
	footer: {
		license: 'HX · 非商业用途 MIT · 商业用途需登记',
		linksLabel: '项目链接'
	}
};

export type SiteStrings = typeof en;

export const SITE_TEXTS: Record<Language, SiteStrings> = {
	...Object.fromEntries(
		Object.entries(SITE_LOCALES).map(([code, locale]) => [code, locale.siteStrings])
	) as Record<Language, SiteStrings>,
	en,
	'zh-CN': zh
};

const DOCUMENT_TITLES: Record<string, string> = {
	en: 'HX — Interfaces that think in data',
	'zh-CN': 'HX — 以数据思考的界面'
};

export const getDocumentTitle = (language: Language): string => {
	return SITE_LOCALES[language]?.documentTitle ?? DOCUMENT_TITLES[language] ?? DOCUMENT_TITLES.en;
};

export const getLanguageDir = (language: Language): 'ltr' | 'rtl' => {
	return SITE_LANGUAGES.find(languageInfo => languageInfo.code === language)?.dir ?? 'ltr';
};

export const EXTERNAL_LINKS = {
	docs: 'https://botlikes456.github.io/hx/',
	storybook: 'https://hxbl-storybook.vercel.app/',
	github: 'https://github.com/botlikes456/hx',
	npmComponents: 'https://www.npmjs.com/package/@hxbl/components',
	npmData: 'https://www.npmjs.com/package/@hxbl/data',
	npmPage: 'https://www.npmjs.com/package/@hxbl/page'
} as const;

const STORAGE_KEY = 'hx-site-language';

const isLanguage = (value: string | null): value is Language => {
	return value != null && SITE_LANGUAGES.some(language => language.code === value);
};

export const readStoredLanguage = (): Language => {
	try {
		const stored = localStorage.getItem(STORAGE_KEY);
		return isLanguage(stored) ? stored : 'en';
	} catch {
		return 'en';
	}
};

export const storeLanguage = (language: Language): void => {
	try {
		localStorage.setItem(STORAGE_KEY, language);
	} catch {
		// Storage can be unavailable in privacy modes; the page still works for this visit.
	}
};
