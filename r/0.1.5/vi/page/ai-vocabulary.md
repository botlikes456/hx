# Từ vựng AI

**Các AI agent: hãy đọc `@hxbl/page/ai/vocabulary.json` (được cài tại
`node_modules/@hxbl/page/dist/ai/{vocabulary,patterns,reference,page-examples,api}.json`) trước khi viết, xem xét hoặc sửa
mã trang, và tuân theo danh sách kiểm tra quy trình trong `AGENTS.md` của gói.** Khi hướng dẫn AI được bật, runtime ghi một thông điệp hướng dẫn trỏ lại từ vựng ở mỗi lần kiểm tra hợp lệ hoặc render.

Từ vựng trang được phát hành dưới dạng một tài sản JSON thuần:

```
@hxbl/page/ai/vocabulary.json
@hxbl/page/ai/patterns.json
@hxbl/page/ai/reference.json
@hxbl/page/ai/page-examples.json
@hxbl/page/ai/api.json
```

Nó khả dụng mà không cần chạy thư viện và không dựa vào các xuất khẩu runtime. JSON là tài sản AI duy nhất: không có gì về từ vựng được xuất khẩu lúc runtime.

## Hình dạng manifest

| Field | Contents |
| --- | --- |
| `version` | Phiên bản gói đã tạo manifest. |
| `description` | Tóm tắt DSL trong một đoạn văn. |
| `guide` | Cách đọc tệp: quy tắc cây, cách viết tên node, các nhóm DOM và tooltip, xử lý phần tử, tra cứu kiểu, tính áp dụng của prop dùng chung, bỏ qua giá trị mặc định, mẫu overlay và mảng `patterns`. |
| `example` | Một biểu thức trang hoàn chỉnh, hợp lệ. |
| `nodes` | Một mục cho mỗi loại node, theo thứ tự đăng ký. |
| `wrap_nodes` | Các wrapper cấp trang (`page.flex`, `page.grid`) và các factory của chúng. |
| `types` | Tên kiểu dùng chung (`HxGap`, `HxColor`, `HxGridColumns`, ...) với các giá trị được phép. |
| `bases` | Theo từng loại phần tử được render: tên `attrs` truyền thẳng qua và tên trình xử lý `events`. |
| `files` | Pointers, counts and `how_to_use` instructions for `patterns.json`, `reference.json`, `page-examples.json` and `api.json`. |
| `catalog` | Các hàng danh mục node (`area`, `node`, `role`). |
| `composition` | Các xuất khẩu chỉ dùng để kết hợp và vai trò của chúng. |
| `shared_fields` | Shared field definitions stored once and referenced by field name from `nodes[].fields`. |
| `page-examples.json` | Bốn ví dụ trang hoàn chỉnh kiểu JSON `design` -> `dsl` (danh sách, chi tiết/chỉnh sửa, biểu mẫu tạo, bảng điều khiển). |
| `skill_materialization` | Hướng dẫn cụ thể hóa patterns/reference thành skill của dự án host. |

Mỗi mục trong `nodes` có:

- `type` — bộ phân biệt `$nodeType` (`$hx-flex`, `$hx-button`, `hxc`, `rc`, ...).
- `description` — vai trò của node trong một câu.
- `element` — khóa vào `bases` đặt tên các thuộc tính và sự kiện của phần tử được render; các node render thành phần tùy ý (như `rc`) bỏ qua nó và tự tài liệu hóa các trường của chúng.
- `fields` — danh sách trường của node. Mọi trường mang đúng một trong `required: true` hoặc `optional: true`, cộng `type`, `values` tùy chọn (giá trị nguyên văn được phép), `default`, `defaultConfig` và `description`.
- `authoring` — cách node được soạn thảo trong mã:
  - `factories` — tên constructor/factory (`flex`, `flex.horizontal`, `callout.info`, ...).
  - `call` — quy ước gọi và các đối số bắt buộc.
  - `notes` — quy tắc biến thể và sắc thái thành phần.
  - `wraps` — tên mục `wrap_nodes` áp dụng cho node này, nếu có.
  - `examples` — cùng node từ lời gọi tối thiểu tới đầy đủ, theo thứ tự.

Các trường không có `type` được liệt kê dùng chuỗi được mô tả bởi `type`; khi `type` khớp một khóa dưới `types`, mục đó liệt kê các giá trị được phép. `default` là giá trị được dùng khi trường bị bỏ qua, và `defaultConfig` đặt tên mục `configHx*` / `HxSettings` có thể ghi đè mặc định đó. Bỏ qua các trường có giá trị hiệu lực bằng mặc định.

## Quy tắc đọc

Các quy tắc chính trong trường `guide`:

- Một trang là một node gốc: `$hx-flex` hoặc `$hx-grid`. Node là đối tượng có `$nodeType` và các trường được liệt kê dưới `nodes`; con lồng nhau qua `$children`, luôn được viết cuối cùng. Container là `flex`, `grid`, `box`, `panel`, `basic`, `overlay`, `dialog` và `drawer`; `tabs` và `table` thay vào đó mang nội dung trang lồng nhau trong các trường của chúng.
- Constructor nhận tùy chọn cha trước và con sau; một trong hai phần có thể bị bỏ ở nơi hợp lệ. Các factory có nội dung trước giữ thứ tự trường (`button(text, options?)`, `basic(tag, options?, children?)`, `input.number(pattern, options)`). Node JSON thuần dùng `$nodeType` và `$children`, không bao giờ dùng `type`/`children`.
- Giá trị nội dung trong `$children` và các slot nội dung chấp nhận chuỗi không rỗng, số, phần tử React, node trang hoặc mảng; chuỗi rỗng, `null`, boolean và đối tượng thuần bị từ chối. Phần tử React được truyền qua nguyên vẹn và không bị dịch hay tuần tự hóa. Các node nội dung ô bảng nhận hàng làm `$model`, trong khi các node tiêu đề/sắp xếp/lọc của bảng không kế thừa model bảng.
- Mở rộng styling và bố cục: chỉ prop token (padding/margin 4/8/12/16/20px, gapX 8/16/24/32/40px, gapY 4/8/12/16/20px, cột grid 12/15/16); `paddingY` bị che khuất trên flex/grid/box (dùng `paddingT`+`paddingB`); giá trị chính xác dùng slot `$style` (`--hx-padding-*-this`, `--hx-cell-gap-*-this`, `--hx-margin-*-this`) hoặc CSS không lớp; margin số -10..10px qua `$attrs` `data-hx-margin-t/r/b/l`; vị trí grid bắt đầu từ 1 trong 1..16 trên con trực tiếp của HxGrid với `gridColumnSpan` rõ ràng.
- Tích hợp host: tham chiếu `api.json` bao gồm stack HxRoot/provider, HxSettings/configHx*, các hook được xuất khẩu, tiện ích, plugin provider lịch và các thành phần chọn của bảng; đừng dựa vào tài liệu hoặc mã nguồn bên ngoài.
- Giao hàng đầu-cuối: tuân theo `spec-or-chat-to-page-delivery-workflow` (hiệu chỉnh đối tượng -> làm rõ với mặc định -> JSON thiết kế -> hiện thực -> kiểm tra hợp lệ -> xác minh thị giác -> giao kèm giả định).
- Các prop thành phần nằm ở cấp cao nhất. `$attrs`, `$style`, `$events` và `$tooltip` được giữ riêng. `$attrs` chấp nhận một đối tượng (bao gồm các hàm `data-*` reactive và mảng `emptyValued`) hoặc một mảng chuỗi tên cờ chuỗi rỗng; tên thuộc tính và sự kiện khả dụng đến từ `bases[element]`. Các thành phần tự sinh thuộc tính `data-hx-*` của riêng chúng; những thuộc tính đó được quản lý nội bộ và không được ghi qua `$attrs`.
- Các trường có tiền tố `$` liên kết với model reactive: `$model` là đối tượng, `$field` là đường dẫn; `$visible`, `$disabled` và `$readonly` chấp nhận dạng boolean, hàm hoặc monitor; `$change` chấp nhận các quy tắc trả về `'repaint'`; `$check` là quy tắc kiểm tra hợp lệ với `on`, `handle` và `scopes` tùy chọn; `$label`/`$labelTooltip`/`$labelBox` render qua `HxWithLabel`.
- `$model` truyền qua các container `flex`, `grid`, `box`, `panel`, `tabs` và `basic` (phân giải `$field` riêng của container trước); các node hậu duệ có thể bỏ `$model`. `$model` tường minh của con ghi đè kế thừa. Nội dung overlay nhận model được truyền cho `context.overlay.show(id, model)`.
- Prop dùng chung được áp dụng có chọn lọc theo từng node. Kiểm tra `fields` của chính node; đừng giả định một prop chung tồn tại trên mọi node.
- Node overlay là các mẫu được đăng ký bằng một `id` duy nhất. Các viết tắt handle đặt tên dùng tên phương thức làm id (`dialog.edit(...)`, `alert.question.deleteConfirm(...)`, `toast.info.infoToast(...)`); các lời gọi preset trực tiếp yêu cầu `id` rõ ràng. Kích hoạt bằng `context.overlay.show(id, model)`; ẩn bằng `context.overlay.hide(instanceHandle, callback?)` hoặc `findClosestHxOverlayInstance(context)?.hide(...)` bên trong nội dung overlay.
- Trình xử lý sự kiện và hàm prop `$` là mã, không phải JSON. Trình xử lý nhận `(event, model, context)`.
- Style đặc thù kịch bản là các hook `data-hx-*` chọn tham gia được truyền qua `$attrs` (ví dụ `data-hx-label-input-embed` với `data-hx-label-input-prefix`/`-suffix` và `data-hx-label-svg-icon`); xem mẫu `scenario-specific-style-hooks`.
- Runtime: import `@hxbl/components/hx-components.css` một lần trong điểm vào ứng dụng. `validatePage(tree)` trả về bộ thu thập; gọi `.result()` để lấy `{valid, errors}`. `renderRoot` bọc trong `HxRoot`, `renderPage` render không bọc nó, và cây không hợp lệ trả về một phần tử lỗi `<pre>`. Kiểm tra hợp lệ và thông điệp hướng dẫn AI trên console `[hx-page]` bật ở dev/tắt ở prod và có thể ghi đè bằng `configHxPageValidation({enabled})` / `configHxPageAiGuidance({enabled})` (`enabled: undefined` khôi phục mặc định); xem chủ đề tham chiếu `runtime`.
- Đừng bịa ra các trường không được liệt kê. Trong mã, dựng node bằng một trong `authoring.factories` dùng `authoring.call`; dưới dạng JSON thuần, phát trực tiếp đối tượng node với `$nodeType`.

## Các mẫu khuyến nghị

`patterns` liệt kê các khả năng HX native với ví dụ cụ thể. Các mục là:

| Pattern | When to use |
| --- | --- |
| `reactive-model-and-inherited-binding` | Xây dựng biểu mẫu hoặc trang có thể chỉnh sửa đọc và ghi dữ liệu ứng dụng reactive. |
| `native-check-validation-and-label-wrapper` | Một trường biểu mẫu cần nhãn, dấu hiệu bắt buộc/tooltip và thông điệp kiểm tra hợp lệ nội tuyến. |
| `form-value-conversion-and-commit` | Giá trị model được lưu có hình dạng khác với giá trị điều khiển hiển thị, hoặc điều khiển cần thời điểm chốt tùy chỉnh. |
| `form-submit-and-check-dispatch` | Gửi biểu mẫu, lưu overlay hoặc chạy một lượt kiểm tra hợp lệ có phạm vi sau khi liên kết các trường với $check. |
| `reactive-visibility-disabled-readonly` | Các trường, phần hoặc hành động phụ thuộc vào các giá trị model khác mà không mount lại thành phần. |
| `native-tooltip-and-label-tooltip` | Giải thích một điều khiển hoặc chú thích khi hover. |
| `overlay-templates-and-context` | Hiển thị hộp thoại, ngăn kéo, xác nhận, alert hoặc toast. |
| `data-table-with-criteria` | Render danh sách với sắp xếp, lọc, tìm kiếm mờ, phân trang hoặc hành động footer. |
| `table-nested-and-group-rows` | Bảng cần hàng chi tiết có thể mở rộng dưới hàng dữ liệu, hàng tóm tắt/nhóm, hoặc cột được ghim. |
| `table-inline-add-and-bulk-removal` | Bảng cần tạo hàng nội tuyến hoặc xóa hàng loạt dựng sẵn với checkbox chọn hàng. |
| `dynamic-option-controls` | Select, multi-select, nhóm checkbox/radio hoặc option label chỉ đọc cần tùy chọn tĩnh, bất đồng bộ hoặc phụ thuộc. |
| `layout-containers-and-model-propagation` | Kết hợp thẻ, phần trang, grid hoặc biểu mẫu dạng tab. |
| `native-dom-groups-and-events` | Một node cần thuộc tính HTML, CSS nội tuyến, trình xử lý sự kiện DOM hoặc thuộc tính data-* reactive. |
| `content-slots-and-react-nodes` | Điền con, nhãn, ô bảng, tab, tùy chọn, tooltip hoặc nội dung footer bằng văn bản thuần, số, phần tử React hoặc node trang lồng nhau. |
| `scenario-specific-style-hooks` | Một input cần nhãn/biểu tượng prefix/suffix nhúng, hoặc style thị giác data-hx-* đặc thù kịch bản khác. |
| `upload-format-and-datetime-fields` | Thu thập tệp, số/số nguyên/ngày giờ đã định dạng hoặc giá trị lịch. |
| `grid-layout-containers` | Chọn cách các con được đặt bên trong container dựa trên grid (HxGrid, thân panel, thân tab, bảng và các container không phải grid). |
| `grid-column-span-defaults` | Đặt các con bên trong một grid, thân panel, thân tabs hoặc gốc grid của trang. |
| `layout-spacing-and-extension` | Chọn giá trị margin/padding/gap, ghi đè khoảng cách chính xác, hoặc mở rộng hệ thống token/slot preset mà không phá bố cục. |
| `grid-rows-columns-and-cell-placement` | Đặt ô trên hàng/cột grid cụ thể, chiếm nhiều hàng, hoặc sửa hàng/cột bố cục bị thu gọn hay tràn. |
| `plain-text-props-not-label-nodes` | Truyền văn bản tĩnh tới prop thành phần chấp nhận nội dung trang, hoặc đặt tiêu đề panel/tabs, placeholder, thông điệp và khóa bảng/phân trang. |
| `table-row-actions-and-row-height` | Đặt hành động hoặc nút bên trong ô thân bảng, dùng nội dung footer tùy chỉnh, hoặc muốn hàng bảng cao hơn. |
| `tabs-header-plain-text` | Định nghĩa đầu trang tab, đặc biệt với biểu tượng hoặc nhãn tùy chỉnh. |
| `reactive-model-reads-and-repaint` | Thay đổi một model reactive từ trình xử lý sự kiện, bật/tắt cờ ảnh hưởng các trường khác, hoặc hiển thị giá trị suy ra từ trường model. |
| `explicit-vertical-padding` | Thêm padding hoặc khoảng cách dọc cho container flex/grid/box/panel/actions hoặc node HX khác. |
| `actions-popup-width` | Dùng menu thả xuống actions làm con độc lập của container khối (box, khối thân panel, dòng khối trang) thay vì bên trong hàng flex. |
| `page-visual-composition` | Kết hợp một trang hoặc showcase thực tế để trông như màn hình sản phẩm thay vì giàn thử thành phần. |
| `layout-tokens-and-component-metrics` | Chọn kích thước mặc định, khoảng cách, padding, chiều cao hàng/đầu trang, chiều rộng popup và căn chỉnh cho trang thực tế. |
| `ero-model-path-and-array-gotchas` | Liên kết và thay đổi model reactive ERO, đăng ký theo dõi thay đổi, và làm việc với mảng hoặc đường dẫn lồng nhau. |
| `page-initializer-and-states` | Khởi tạo trang cần phân quyền, tham số trang hoặc model bất đồng bộ trước khi render, và xử lý trạng thái đang tải/lỗi ở biên trang. |
| `runtime-validation-and-render-config` | Kiểm tra hợp lệ cây được sinh, mount trang trong ứng dụng, hoặc bật/tắt kiểm tra hợp lệ trang và hướng dẫn AI trong môi trường phát triển hoặc production. |
| `host-settings-and-extension-apis` | Cấu hình mặc định HX toàn cục, bọc ứng dụng host bằng HxRoot, hoặc dựng thành phần React host/node tùy chỉnh với hook và tiện ích được xuất khẩu. |
| `panel-layout-and-collapse` | Dựng các phần có thể thu gọn hoặc container dạng thẻ với HxPanel. |
| `tabs-layout-and-body-container` | Kết hợp trang dạng tab và điều khiển kích thước, bố cục đầu trang/thân tab. |
| `table-layout-metrics-and-columns` | Tinh chỉnh kích thước bảng, độ rộng cột, cuộn, tiêu đề, chỉ số hàng hoặc bố cục footer. |
| `form-control-sizing-and-commit` | Bố trí biểu mẫu và tinh chỉnh kích thước input/select/date-time/checkbox/radio, placeholder và thời điểm chốt. |
| `overlay-and-popup-sizing` | Đặt kích thước hộp thoại, ngăn kéo, alert, toast, popup action/select và tooltip, và xử lý focus overlay. |
| `keyboard-and-focus-behavior` | Thiết kế biểu mẫu, menu, tab, phân trang hoặc overlay với hành vi bàn phím và focus có thể dự đoán. |
| `upload-io-and-validation` | Dựng điều khiển upload tệp với kiểm tra hợp lệ, tiến độ, thử lại và xem trước. |
| `date-time-formats-and-calendars` | Dựng trường ngày, giờ hoặc ngày giờ với định dạng, lịch theo locale hoặc kiểm tra hợp lệ. |
| `styling-tokens-slots-and-rtl` | Ghi đè thị giác thành phần, dùng token, hoặc dựng trang nhận biết RTL/theme. |
| `enterprise-page-shell-and-breadcrumbs` | Thiết kế trang nội bộ doanh nghiệp cần tiêu đề trang, điều hướng breadcrumb, panel nội dung và khung trang nhất quán. |
| `enterprise-layout-columns-and-panels` | Bố trí biểu mẫu doanh nghiệp, trang chi tiết hoặc bảng điều khiển với trường 3 hoặc 4 cột và nhiều panel nhóm. |
| `sticky-bottom-action-bar` | Biểu mẫu, trang chi tiết hoặc chỉnh sửa cần hành động chính và phụ được ghim ở đáy viewport hoặc container cuộn. |
| `spec-or-chat-to-page-delivery-workflow` | Chuyển một spec viết, user story hoặc yêu cầu chat không chính thức thành một trang HX hoàn chỉnh — playbook cấp cao nhất kết hợp các mẫu workflow và DSL khác. |
| `audience-and-background-calibration` | Ở đầu mọi cuộc trò chuyện thiết kế trang hoặc hỗ trợ lập trình, trước khi hỏi câu hỏi yêu cầu hoặc đề xuất bố cục. |
| `spec-to-design-json-first` | Bắt đầu một trang mới từ spec sản phẩm, user story, mô tả ảnh chụp màn hình hoặc hợp đồng API. |
| `design-discovery-qa` | Yêu cầu ngắn hoặc mơ hồ; hỏi trước khi chốt thiết kế trang, cấu trúc JSON và UI. |
| `loading-empty-error-no-permission-states` | Đảm bảo một trang xử lý trạng thái đang tải, rỗng, lỗi và không có quyền thay vì chỉ có happy path. |
| `responsive-narrow-layout-without-breakpoints` | Làm cho một trang doanh nghiệp dùng được trên host hẹp hoặc nhúng khi DSL không có prop breakpoint. |
| `accessibility-labels-focus-keyboard` | Thiết kế biểu mẫu, thanh công cụ, overlay và bảng cần dùng được bằng bàn phím và công nghệ hỗ trợ. |
| `destructive-confirmation-and-feedback` | Một trang có hành động xóa, vô hiệu hóa, đặt lại, gửi hoặc hành động rủi ro khác cần xác nhận và phản hồi thành công/lỗi rõ ràng. |
| `list-page-toolbar-filters-and-bulk-actions` | Dựng trang danh sách/bảng doanh nghiệp với bộ lọc, sắp xếp, tìm kiếm, phân trang, hành động hàng và xóa hàng loạt an toàn. |
| `visual-verification-loop` | Sau khi sinh hoặc chỉnh sửa một trang, trước khi báo cho người dùng rằng đã hoàn tất. |
| `i18n-setup-and-language-switching` | Dựng một trang phải hiển thị nhiều ngôn ngữ và cho phép người dùng chuyển ngôn ngữ lúc runtime. |
| `theme-switching-and-built-in-skins` | Hỗ trợ skin sáng, tối, theo hệ thống hoặc tùy chỉnh trong một trang ứng dụng. |
| `custom-skin-token-overrides` | Tạo theme thương hiệu, skin tùy chỉnh, hoặc tạo kiểu lại một vùng trang mà không viết CSS đặc thù thành phần. |
| `realistic-showcase-story` | Dựng một demo hợp nhất hoặc kịch bản Storybook dùng toàn bộ danh mục. |
| `escape-hatch-hxc-and-rc` | Một thành phần HX chưa có constructor trang ngữ nghĩa, hoặc một trang cần thành phần React chuẩn hoặc tag native trong cây. |
| `custom-page-node-registration` | Một dự án host cần loại node trang tùy chỉnh với kiểm tra hợp lệ và render riêng vượt ngoài hxc và rc. |
| `page-testing-and-verification` | Viết unit, tích hợp hoặc story smoke test cho các trang dựng bằng @hxbl/page. |
| `debugging-invalid-page-trees` | validatePage báo cáo node không hợp lệ hoặc renderPage/renderRoot trả về phần tử lỗi `<pre>` thay vì trang. |
| `static-page-files-and-separated-functions` | Tổ chức tệp nguồn của trang: giữ bố cục, hàm riêng của trang và lời gọi từ xa ở dạng tĩnh khi có thể, tách theo từng trang. |

`example` của mỗi mẫu là một chuỗi mã compact hiển thị tổ hợp được khuyến nghị.

## Từ vựng đến từ đâu

Thư mục `ai/` là lớp hướng tới AI của `@hxbl/page`. Nó nằm ngoài `src` vì không phải runtime của gói; bản build ghi nó vào `dist/ai/{vocabulary,patterns,reference,page-examples,api}.json` (chỉ `vocabulary.json` được phát hành dưới `dist/ai/`). Gốc gói cũng phát hành `AGENTS.md` và một mục `For AI agents` trong README trỏ tới từ vựng.

| Path | Purpose |
| --- | --- |
| `ai/types.ts` | Hợp đồng của manifest: `NodeSpec`, `NodeFieldSpec`, `NodeAuthoring`, `FieldEntry`, `NodeFields`, `ElementBase`, `TypeValues`, `UsagePattern`. |
| `ai/field.ts` | Helper cho các mục bảng trường tùy chọn và bắt buộc. |
| `ai/registry.ts` | Registry spec (`registerNodeSpec`, `nodeSpecs`) phản chiếu registry node runtime. |
| `ai/vocabulary.ts` | Builds the split JSON assets, deduplicates shared fields/type aliases and assembles guide, patterns, reference, examples and API data. |
| `ai/reference.ts` | Structured reference topics (tokens, containers, components, data-model, styling, i18n, styling-hooks, field-semantics, native-capabilities, type-shapes), node catalog, composition and skill materialization data. |
| `ai/api.ts` | Complete catalog of public runtime exports from `@hxbl/data`, `@hxbl/components` and `@hxbl/page` grouped by package and usage scenario. |
| `ai/page-examples.ts` | Bốn ví dụ trang JSON design -> DSL hoàn chỉnh. |
| `ai/spec/base.ts` | Base phần tử và giá trị kiểu dùng chung (`HxColor`, `HxGap`, ...). |
| `ai/spec/common.ts` | Mô tả trường dùng chung (`$model`, `$field`, `$visible`, `$change`, `$disabled`, `$readonly`, prop kích thước/khoảng cách/ô, các nhóm DOM, tooltip, các trường with-check và with-label). |
| `ai/spec/groups.ts` | Các nhóm tên trường chung dùng chung để mọi node khai báo đúng khối dùng chung mà thành phần của nó chấp nhận. |
| `ai/builder/std.ts` | `composeFields` và `markRequired` lắp ráp danh sách trường của node. |
| `ai/components/<name>/` | Một thư mục cho mỗi node: `fields.ts` là bảng trường được bảo trì thủ công; `builder.ts` tài liệu hóa và đăng ký `NodeSpec` của nó; `index.ts` xuất khẩu lại cả hai. |
| `ai/components/index.ts` | Một namespace cho mỗi node theo thứ tự đăng ký từ vựng. |
| `ai/write.ts` | Writes `dist/ai/{vocabulary,patterns,reference,page-examples,api}.json` (called by the build). |
| `ai/README.md` | Ghi chú soạn thảo cho lớp AI (không được sao chép vào `dist/`). |
| `AGENTS.md` | Hướng dẫn nhập cảnh cho AI agent ở gốc gói được phát hành cùng gói. |

Mỗi node chấp nhận ba loại trường:

- **Prop thành phần** — các bảng trường bảo trì thủ công được xem xét như mã, giữ đồng bộ với kiểu prop của thành phần. Khi một prop thành phần thay đổi, hãy cập nhật `fields.ts` của nó trong cùng thay đổi.
- **Prop Hx dùng chung và các nhóm DOM** — được mô tả một lần trong `ai/spec/common.ts`; bảng trường của node liệt kê những tên dùng chung nào nó kế thừa qua các nhóm.
- **Ngữ nghĩa soạn thảo** — được viết cho từng node trong `ai/components/<name>/builder.ts`: mô tả, tham chiếu phần tử, danh sách factory, chữ ký gọi, ghi chú và ví dụ có thứ tự.

`test/ai-spec.test.ts` khẳng định rằng danh sách trường của mọi node bao phủ đúng các trường của nó cộng các mục dùng chung — không thiếu, không thừa — và required/optional luôn loại trừ lẫn nhau, mọi base phần tử tồn tại và mọi mẫu sử dụng đều đúng định dạng. `test/acceptance.test.ts` khẳng định rằng mọi node có fixture constructor/render, mọi trường từ chối giá trị không hợp lệ với một lỗi đặt tên theo trường, và các prop thị giác/reactive dùng chung render các thuộc tính data của chúng.

## Bootstrap, Split Assets and CLI

**AI agents: read `bootstrap.md` first, then load only the slice you need.**
The package ships a compact `bootstrap.md` with stable-id MUST/SHOULD rules,
both output modes (TypeScript factory DSL and plain JSON node trees), the page
workflow and CLI examples.

```
@hxbl/page/ai/bootstrap.md
@hxbl/page/ai/schema.json
@hxbl/page/ai/nodes/index.json        # -> nodes/<name>.json (resolved fields)
@hxbl/page/ai/patterns/index.json     # -> patterns/<name>.json
@hxbl/page/ai/api/index.json          # -> api/<package>.json
@hxbl/page/ai/vocabulary.json         # combined form, includes rules[]
```

`nodes/<name>.json` files are fully resolved: every field already carries
`type`, `description`, `required`/`optional`, `values`, `default`, `defaultConfig`
and authoring `factories`/`call`/`examples`, plus the element `bases` and used
`types`, so no `shared_fields` join is required. Use `patterns/index.json` to
pick a recipe by tags/when and read only its pattern file. Use `api/index.json`
to confirm an export before calling it. `schema.json` is a JSON Schema for plain
JSON page trees.

Strict validation is enabled outside production: `validatePage(tree).result()`
reports unknown top-level fields as
`Property[<field>] is not a valid field of <nodeType>` with the valid field list
and a `Did you mean "..."?` suggestion. Override with
`configHxPageValidation({enabled, strict})`.

The `hx-page-ai` CLI reads the same assets on demand:

```bash
hx-page-ai node $hx-table
hx-page-ai pattern --tag table
hx-page-ai api HxSettings
hx-page-ai rules
hx-page-ai schema
hx-page-ai validate page.json
hx-page-ai init
hx-page-ai skills
```

`init` writes `HX_PAGE_AI.md`, `hx-page-ai.schema.json` and an `AGENTS.md`
section into the current project; `skills` materializes per-pattern skill files
under `.hx-page-ai/skills/`.
