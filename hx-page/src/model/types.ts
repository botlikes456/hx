import type {
	BadgeNode,
	BasicNode,
	BoxNode,
	ButtonNode,
	ActionsNode,
	AlertNode,
	ButtonBarNode,
	CalloutNode,
	CheckboxNode,
	RcNode,
	DateNode,
	DateTimeNode,
	DialogNode,
	DrawerNode,
	FlexNode,
	FormatInputNode,
	GridNode,
	HxcNode,
	IconNode,
	InputNode,
	LabelNode,
	MCheckboxNode,
	MRadioNode,
	MSelectNode,
	OptionsLabelNode,
	OverlayNode,
	PaginationNode,
	PanelNode,
	RadioNode,
	SelectNode,
	SeparatorNode,
	TableNode,
	TabsNode,
	TextareaNode,
	TimeNode,
	ToastNode,
	UploadNode
} from './components';

/**
 * A page is a plain data tree. Each component directory owns its own node
 * type; this module collects them into the content union.
 */
export type PredefinedPageContentNode =
	| FlexNode | GridNode | BoxNode | SeparatorNode | BadgeNode | CalloutNode | BasicNode | IconNode
	| TextareaNode | FormatInputNode | CheckboxNode | RadioNode | MCheckboxNode | MRadioNode
	| SelectNode | MSelectNode | OptionsLabelNode | DateTimeNode | DateNode | TimeNode | UploadNode
	| ActionsNode | ButtonBarNode | PaginationNode | PanelNode | TabsNode | TableNode
	| OverlayNode | DialogNode | DrawerNode | AlertNode | ToastNode
	| ButtonNode | LabelNode | InputNode | RcNode | HxcNode;

export type NodeType = PredefinedPageContentNode['$nodeType'];
