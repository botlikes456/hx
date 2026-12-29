// @ts-expect-error import React
import React, {useEffect, useState} from 'react';
import {ERO} from '@hxbl/data';
import {
	HxBox,
	HxButton,
	HxButtonBar,
	HxCheckbox,
	HxFlex,
	HxInput,
	HxLabel,
	useForceUpdate
} from '@hxbl/components';
import {renderPage} from '@hxbl/page';
import type {BuilderState} from './types';
import {createInitialBuilderState} from './state';
import {buildBuilderPageTree, generateBuilderCode} from './codegen';

const readState = (model: BuilderState): BuilderState => ({
	block: model.block,
	previewWidth: model.previewWidth,
	appHeader: {
		brandText: model.appHeader.brandText,
		brandIcon: model.appHeader.brandIcon,
		home: model.appHeader.home,
		signout: model.appHeader.signout,
		content: model.appHeader.content.map(item => ({text: item.text, active: item.active})),
		sticky: model.appHeader.sticky,
		zIndex: Number(model.appHeader.zIndex) || 100
	},
	pageHeader: {
		title: model.pageHeader.title,
		description: model.pageHeader.description,
		breadcrumb: [...model.pageHeader.breadcrumb],
		actions: model.pageHeader.actions.map(action => ({
			text: action.text,
			variant: action.variant,
			color: action.color
		}))
	}
});

const SectionTitle = ({text}: {text: string}) => <HxLabel text={text} style={{fontWeight: 'var(--hx-font-weight-bold)'}}/>;

export const HxBlockBuilder = () => {
	const [model] = useState<BuilderState>(() => ERO.reactive(createInitialBuilderState()) as BuilderState);
	const forceUpdate = useForceUpdate();
	const [copied, setCopied] = useState(false);

	useEffect(() => {
		const listener = () => forceUpdate();
		ERO.on(model, '*', listener);
		return () => {
			ERO.off(model, '*', listener);
		};
	}, [model, forceUpdate]);

	const state = readState(model);
	const pageTree = buildBuilderPageTree(state);
	const code = generateBuilderCode(state);

	const copy = () => {
		void navigator.clipboard?.writeText(code);
		setCopied(true);
		window.setTimeout(() => setCopied(false), 1500);
	};

	const addContentItem = () => {
		model.appHeader.content.push({text: 'New item', active: false});
	};
	const removeContentItem = (index: number) => {
		model.appHeader.content.splice(index, 1);
	};
	const addAction = () => {
		model.pageHeader.actions.push({text: 'Action', variant: 'outline', color: 'primary'});
	};
	const removeAction = (index: number) => {
		model.pageHeader.actions.splice(index, 1);
	};
	const addBreadcrumb = () => {
		model.pageHeader.breadcrumb.push('New crumb');
	};
	const removeBreadcrumb = (index: number) => {
		model.pageHeader.breadcrumb.splice(index, 1);
	};

	return <HxFlex direction="dir-y" gapY="md" paddingX="md" paddingY="md">
		<HxFlex direction="dir-x" gapX="md" alignItems="start" wrap>
			<HxBox style={{width: '360px', flexShrink: 0}} border borderRadius="md" paddingX="md" paddingT="md" paddingB="md">
				<HxFlex direction="dir-y" gapY="sm">
					<SectionTitle text="Block"/>
					<HxButtonBar tailing={
						<>
							<HxButton
								text="AppHeader"
								variant={state.block === 'app-header' ? 'solid' : 'outline'}
								onClick={() => { ERO.setValue(model, 'block', 'app-header'); }}
							/>
							<HxButton
								text="PageHeader"
								variant={state.block === 'page-header' ? 'solid' : 'outline'}
								onClick={() => { ERO.setValue(model, 'block', 'page-header'); }}
							/>
						</>
					}/>
					<SectionTitle text="Preview width"/>
					<HxButtonBar tailing={
						<>
							<HxButton
								text="Full"
								variant={state.previewWidth === 'full' ? 'solid' : 'outline'}
								onClick={() => { ERO.setValue(model, 'previewWidth', 'full'); }}
							/>
							<HxButton
								text="Narrow"
								variant={state.previewWidth === 'narrow' ? 'solid' : 'outline'}
								onClick={() => { ERO.setValue(model, 'previewWidth', 'narrow'); }}
							/>
						</>
					}/>

					{state.block === 'app-header' ? <>
						<SectionTitle text="Brand"/>
						<HxInput $model={model as never} $field={'appHeader.brandText' as never} placeholder="Brand text"/>
						<HxCheckbox $model={model as never} $field={'appHeader.brandIcon' as never} text="Show brand icon"/>
						<SectionTitle text="Entries"/>
						<HxCheckbox $model={model as never} $field={'appHeader.home' as never} text="Home"/>
						<HxCheckbox $model={model as never} $field={'appHeader.signout' as never} text="Sign out"/>
						<HxCheckbox $model={model as never} $field={'appHeader.sticky' as never} text="Sticky"/>
						<HxInput
							$model={model as never}
							$field={'appHeader.zIndex' as never}
							placeholder="zIndex"
							toModel={(value) => {
								const parsed = Number(value);
								return Number.isFinite(parsed) ? parsed : 100;
							}}
							fromModel={(value) => String((value as number) ?? 100)}
						/>
						<SectionTitle text="Content labels"/>
						{state.appHeader.content.map((_item, index) => <HxFlex key={index} direction="dir-x" gapX="sm" alignItems="center">
							<HxInput $model={model as never} $field={`appHeader.content.[${index}].text` as never}/>
							<HxCheckbox $model={model as never} $field={`appHeader.content.[${index}].active` as never} text="Active"/>
							<HxButton text="Remove" variant="ghost" color="danger" onClick={() => removeContentItem(index)}/>
						</HxFlex>)}
						<HxButton text="Add content label" variant="outline" onClick={addContentItem}/>
					</> : <>
						<SectionTitle text="Page"/>
						<HxInput $model={model as never} $field={'pageHeader.title' as never} placeholder="Title"/>
						<HxInput $model={model as never} $field={'pageHeader.description' as never} placeholder="Description"/>
						<SectionTitle text="Breadcrumb"/>
						{state.pageHeader.breadcrumb.map((_text, index) => <HxFlex key={index} direction="dir-x" gapX="sm" alignItems="center">
							<HxInput $model={model as never} $field={`pageHeader.breadcrumb.[${index}]` as never}/>
							<HxButton text="Remove" variant="ghost" color="danger" onClick={() => removeBreadcrumb(index)}/>
						</HxFlex>)}
						<HxButton text="Add breadcrumb" variant="outline" onClick={addBreadcrumb}/>
						<SectionTitle text="Actions"/>
						{state.pageHeader.actions.map((action, index) => <HxFlex key={index} direction="dir-y" gapY="xs">
							<HxFlex direction="dir-x" gapX="sm" alignItems="center">
								<HxInput $model={model as never} $field={`pageHeader.actions.[${index}].text` as never}/>
								<HxButton text="Remove" variant="ghost" color="danger" onClick={() => removeAction(index)}/>
							</HxFlex>
							<HxFlex direction="dir-x" gapX="xs" wrap>
								{(['solid', 'outline', 'ghost'] as const).map(variant => <HxButton
									key={variant}
									text={variant}
									variant={action.variant === variant ? 'solid' : 'outline'}
									onClick={() => { ERO.setValue(model, `pageHeader.actions.[${index}].variant`, variant); }}
								/>)}
								{(['primary', 'danger'] as const).map(color => <HxButton
									key={color}
									text={color}
									color={color}
									variant={action.color === color ? 'solid' : 'outline'}
									onClick={() => { ERO.setValue(model, `pageHeader.actions.[${index}].color`, color); }}
								/>)}
							</HxFlex>
						</HxFlex>)}
						<HxButton text="Add action" variant="outline" onClick={addAction}/>
					</>}
				</HxFlex>
			</HxBox>
			<HxBox style={{flexGrow: 1, minWidth: 0}} border borderRadius="md" paddingX="md" paddingT="md" paddingB="md">
				<HxFlex direction="dir-y" gapY="sm">
					<SectionTitle text="Preview"/>
					<div style={{width: state.previewWidth === 'narrow' ? '375px' : '100%', maxWidth: '100%'}}>
						{renderPage(pageTree)}
					</div>
				</HxFlex>
			</HxBox>
		</HxFlex>
		<HxBox border borderRadius="md" paddingX="md" paddingT="md" paddingB="md">
			<HxFlex direction="dir-y" gapY="sm">
				<HxFlex direction="dir-x" justifyContent="space-between" alignItems="center">
					<SectionTitle text="Code"/>
					<HxButton text={copied ? 'Copied' : 'Copy'} variant="outline" onClick={copy}/>
				</HxFlex>
				<pre data-testid="builder-code" style={{margin: 0, overflowX: 'auto', fontSize: '12px'}}>{code}</pre>
			</HxFlex>
		</HxBox>
	</HxFlex>;
};
