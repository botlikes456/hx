# Lối thoát

Hầu hết thành phần HX có một node trang chuyên dụng. Hai lối thoát bao phủ phần còn lại: `hxc` cho các thành phần HX theo quy ước prop HX, và `rc` cho các thành phần React chuẩn hoặc tag native.

## `hxc`

Constructor: `hxc(component, options?, children?)`.

Render một thành phần React HX với các prop trang dùng chung. `component` là bắt buộc (một kiểu thành phần hoặc tên tag). Các tùy chọn được tách tự động:

- Các trường HX dùng chung được lưu trên node: `$model`, `$field`, `$visible`, `$change`, `$disabled`, `$readonly`, `minWidth`/`width`/`maxWidth`/`minHeight`/`height`/`maxHeight`, `paddingX`/`paddingY`/`paddingT`/`paddingB`, `marginX`/`marginY`/`marginT`/`marginR`/`marginB`/`marginL`, `border`, `borderRadius`, `flexGrow`/`flexAlignSelf`, `gridRow`/`gridRowSpan`/`gridColumn`/`gridColumnSpan`/`gridJustifySelf`/`gridAlignSelf`, `$attrs`, `$style`, `$events` và `$tooltip`.
- Mọi tùy chọn khác nằm trong `props` và được truyền cho thành phần nguyên vẹn.

Thành phần nhận các prop kiểu HX: `$model`/`$field`, trạng thái reactive, token bố cục chung HX, các nhóm DOM và tooltip đã render. `$children` được render làm nội dung trang và truyền làm con React. Khi bỏ `$model`, các container bố cục HX cha có thể cung cấp nó qua cơ chế truyền model bình thường của chúng. Bản thân `hxc` không phải ranh giới truyền, nhưng nó cũng không tự thêm cơ chế truyền.

```ts
import {HxInput} from '@hxbl/components';
import {hxc, page} from '@hxbl/page';

const tree = page.flex.vertical({$model: form}, [
	hxc(HxInput, {$field: 'name', placeholder: 'Name', paddingX: 'sm'})
]);
```

Chỉ dùng `hxc` cho các thành phần HX không có constructor ngữ nghĩa. `hxc` kiểm tra các trường dùng chung, sự hiện diện của thành phần, hình dạng `props` và các nhóm DOM. Một constructor ngữ nghĩa như `input(...)` luôn được ưu tiên: nó mô tả node, chọn đúng wrapper, và phơi bày các prop đặc thù thành phần ở cấp cao nhất.

## `rc`

Constructor: `rc(component, props?, children?)`.

Lối thoát nâng cao cho một thành phần React chuẩn hoặc tag native không cần xử lý prop HX. `props` được truyền nguyên vẹn; các con được render làm nội dung trang và truyền làm con theo vị trí. `component` là bắt buộc (một kiểu thành phần, thành phần `forwardRef`/`memo`, hoặc tên tag).

```ts
import {button, rc, page} from '@hxbl/page';

const tree = page.flex.vertical([
	rc('span', {className: 'muted', 'data-testid': 'muted-text'}, ['Rendered by React']),
	button(rc('strong', null, ['Bold label']))
]);
```

`rc` không phân giải prop HX, `$model`/`$field`, `$attrs`, `$style`, `$events` hay `$tooltip`; nó chỉ truyền `props` và các con đã render. Dùng `hxc` cho các thành phần HX, và ưu tiên constructor ngữ nghĩa cho các thành phần HX có một constructor như vậy.

#### Demo: escape

```tsx
import {ERO} from '@hxbl/data';
import {HxInput} from '@hxbl/components';
import {flex, hxc, label, page, rc, renderPage} from '@hxbl/page';

const model = ERO.reactive({name: 'Ada Lovelace'});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		hxc(HxInput, {
			$field: 'name',
			placeholder: 'Name',
			paddingX: 'sm',
			$attrs: {'data-testid': 'escape-hx-input'}
		}),
		flex.horizontal({gapX: 'xs', alignItems: 'center'}, [
			label('Rendered by rc:'),
			rc('strong', {'data-testid': 'escape-rc-text'}, ['rich React content'])
		])
	])
);
```
