# Tooltip

## Cách dùng cơ bản

Một thành phần phụ trợ — không phải thành phần độc lập — mà bất kỳ thành phần nào chấp nhận props chung đều có thể gắn qua prop `tooltip` dùng chung. Hỗ trợ 12 vị trí đặt, lật theo viewport và phản chiếu RTL. Được render trong portal bởi `HxTooltipProvider`, vốn đã được `HxRoot` bao gồm.

## Cách dùng

Bất kỳ thành phần nào chấp nhận props chung đều có thể gắn prop `tooltip`; `usePropsToDomExpose` tự động nối `onMouseEnter` / `onMouseLeave`. Không có nối tooltip dựa trên focus.

```tsx
// Plain string content, default position 'top'
<HxButton text="Hover" tooltip="A short hint" />

// Any ReactNode as the content
<HxButton text="Hover" tooltip={<em>A short hint</em>} />

// Explicit options as an object
<HxButton text="Hover" tooltip={{ content: 'Below the button', position: 'bottom' }} />
```

`tooltip` chấp nhận chuỗi, bất kỳ `ReactNode`, hoặc đối tượng tùy chọn. Các trường của đối tượng: `content` (bắt buộc), `position`, `zIndex`, `showDelay`, `hideDelay`. Các độ trễ là ghi đè theo từng instance; `showDelay` được giới hạn tối thiểu 100 ms. Tooltip đang hiện tự ẩn sau `hideDelay` (mặc định 5 s), và khi bất kỳ tổ tiên nào cuộn hoặc thay đổi kích thước.

## Vị trí

`HxTooltipPosition` — 12 vị trí:

| Family | Positions |
|--------|-----------|
| Top | `top` `top-left` `top-right` |
| Bottom | `bottom` `bottom-left` `bottom-right` |
| Left | `left` `left-top` `left-bottom` |
| Right | `right` `right-top` `right-bottom` |

Nếu vị trí yêu cầu không có chỗ, tooltip lật một lần sang phía đối diện (`top`↔`bottom`, `left`↔`right`); khi cả hai đều không vừa, nó giữ vị trí yêu cầu. Các biến thể trên/dưới chỉ kiểm tra chỗ theo chiều dọc, và các biến thể trái/phải chỉ kiểm tra chỗ theo chiều ngang.

## API ngữ cảnh

Các thành phần cần toàn quyền điều khiển có thể dùng ngữ cảnh tooltip (được cung cấp bởi `HxTooltipProvider` hoặc lồng bên trong `HxRoot`).

```tsx
const TooltipDemo = () => {
	const tooltip = useHxTooltip();
	const handleRef = useRef<HxTooltipInstanceHandle | undefined>(void 0);

	const show = (ev: MouseEvent<HTMLElement>) => {
		tooltip.show(
			{targetEl: ev.currentTarget, props: {content: 'Hello', position: 'top'}},
			handle => { handleRef.current = handle; }
		);
	};
	const hide = () => {
		if (handleRef.current != null) {
			tooltip.hide(handleRef.current);
			handleRef.current = (void 0);
		}
	};

	return <div onMouseEnter={show} onMouseLeave={hide}>Hover me</div>;
};
```

Ngữ cảnh cũng cung cấp `emit(type, ...args)` / `on(type, listener)` / `off(type, listener)` chung, cộng với `onShow` / `offShow` và `onHide` / `offHide` để quan sát vòng đời tooltip.

## Cấu hình

`configHxTooltip` điều chỉnh mặc định toàn cục:

| Setting | Default | Notes |
|---------|---------|-------|
| `zIndex` | `1500` | tối thiểu 15 |
| `showDelay` | `300` | ms, tối thiểu 100 |
| `hideDelay` | `5000` | ms, tối thiểu 1000 |
| `paddingX` / `paddingY` | `'sm'` / `'xs'` | token padding của hệ thống thiết kế |
| `arrowSize` | `8` | px, tối thiểu 0 |
| `minTriggerSize` | `40` | px, tối thiểu 0; hướng dẫn mũi tên căn theo vai |
| `animationGapSize` | `16` | px, tối thiểu 0; khoảng cách trong chuyển động ready/located |
| `gapToEdge` | `0` | px, tối thiểu 0; khoảng cách tối thiểu tới mép viewport |

## Vị trí đặt

#### Demo: advanced

```tsx
import {HxButton, HxFlex} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-x" gapX="sm">
		<HxButton text="Top" tooltip={{content: 'Top side', position: 'top'}}/>
		<HxButton text="Right" tooltip={{content: 'Right side', position: 'right'}}/>
		<HxButton text="Bottom" tooltip={{content: 'Bottom side', position: 'bottom'}}/>
		<HxButton text="Left" tooltip={{content: 'Left side', position: 'left'}}/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxButton, HxFlex} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-x" gapX="sm">
		<HxButton text="Top" tooltip="A short hint"/>
		<HxButton text="Bottom" tooltip={{content: 'Below the button', position: 'bottom'}}/>
	</HxFlex>
);
```
