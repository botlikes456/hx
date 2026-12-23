import{t as e}from"./index-CXtlMkcC.js";var t=e(),n=void 0,r=`# Nếu dữ liệu là state, trang là DSL và toàn bộ stack hướng tới AI thì sao?

*Không bản sao useState. Không đồng bộ useEffect. Không đường ống useRef. Chỉ có mô hình reactive, liên kết tự động, một DSL trang — và một từ vựng mà AI agent có thể đọc.*

*Cũng được đăng trên [Medium](https://medium.com/@bradwoo8621/what-if-data-were-the-state-pages-were-a-dsl-and-the-whole-stack-was-ai-oriented-0b1f3763d6ad).*

Đã có rất nhiều thư viện thành phần React. Một số được thiết kế đẹp, một số có hàng trăm thành phần, một số cung cấp mọi nguyên thủy trợ năng bạn có thể mong muốn. Thêm một thư viện nữa cần một lý do tốt hơn "các thư viện hiện có không hợp khẩu vị của chúng tôi."

HX là câu trả lời của chúng tôi cho câu hỏi đó: **dữ liệu là state, và trang là một DSL.** Nó tồn tại vì một lý do — **hầu hết thư viện thành phần React để phần khó lại cho ứng dụng.**

Chúng cho bạn một nút, một input, một bảng và một hộp thoại. Sau đó ứng dụng phải quyết định dữ liệu sống ở đâu, một trường biểu mẫu chạm tới nó thế nào, một thông điệp kiểm tra hợp lệ tới trường thế nào, một nút bị vô hiệu hóa biết biểu mẫu không hợp lệ thế nào, một bảng và một biểu mẫu giữ đồng bộ ra sao, và làm sao để toàn bộ thứ đó không biến thành một đống hook \`useState\`, \`onChange\` và \`useEffect\`. Mã keo đó là nơi hầu hết ứng dụng React doanh nghiệp dành thời gian — và cũng là nơi hầu hết lỗi của chúng sinh sống.

HX có quan điểm về câu hỏi đó thay vì để nó mở. Nó không chỉ là một tập widget; nó là một stack nhỏ gồm bốn ý tưởng gắn kết:

1. **Mô hình Reactive** — một lớp dữ liệu không phụ thuộc framework với sự kiện thay đổi được địa chỉ hóa bằng đường dẫn.
2. **Tự động liên kết** — các thành phần đọc và ghi model qua \`$model\` và \`$field\`.
3. **React không trạng thái** — state nghiệp vụ sống trong model, không phải trong thành phần.
4. **DSLilize** — toàn bộ trang có thể được mô tả dưới dạng một cây dữ liệu dễ đọc.

Bốn ý tưởng này là lý do thư viện tồn tại. Mọi thứ khác theo sau từ chúng — bao gồm lớp hướng tới AI: vì một trang là một cây dữ liệu với một từ vựng được phát hành và kiểm thử, con người hay agent đều có thể sinh và kiểm tra hợp lệ nó theo cùng hợp đồng. Chúng cũng thay đổi cách các nhóm doanh nghiệp phân chia công việc: một nhà thiết kế hoặc chuyên viên phân tích nghiệp vụ có thể mô tả một trang trong cùng cây mà lập trình viên sau đó làm sâu thêm tại chỗ, không cần viết lại.

## Vấn đề mã keo

Đây là biểu mẫu React điển hình — mẫu mà mọi lập trình viên React đã viết hàng trăm lần:

\`\`\`tsx
const [user, setUser] = useState({name: '', email: ''});

<Input
  value={user.name}
  onChange={event => setUser({...user, name: event.target.value})}
/>
<Input
  value={user.email}
  onChange={event => setUser({...user, email: event.target.value})}
/>
\`\`\`

Nó bắt đầu nhỏ. Rồi bạn thêm một thư viện biểu mẫu để xử lý kiểm tra hợp lệ, một store dùng chung để đồng bộ hai panel, một state suy ra hoặc \`useEffect\` để vô hiệu hóa một nút khi một trường rỗng, một bản sao dữ liệu hàng cho bảng, và một hành động đặt lại phải nhớ mọi trường. Mỗi bản sao của state là một chỗ nữa nơi giá trị có thể bị lệch.

Không có điều nào trong số này là chỉ trích React. Mô hình thành phần có điều khiển của React đơn giản và có thể dự đoán. Nhưng nó có nghĩa là mọi thư viện thành phần xây trên nó đều phải trả lại cho ứng dụng cùng vấn đề nối dây đó.

HX giải quyết nó ở lớp dữ liệu.

## 01 — Mô hình Reactive

\`@hxbl/data\` là một mô hình reactive dựa trên proxy với **sự kiện thay đổi được địa chỉ hóa bằng đường dẫn**. Bạn tạo một đối tượng thuần, bọc nó bằng \`reactive()\`, và thay đổi nó như JavaScript thông thường:

\`\`\`ts
import {reactive, ERO} from '@hxbl/data';

const order = reactive({
  customer: {name: 'Ada Lovelace', email: 'ada@example.com'},
  amount: 1250.5
});

ERO.on(order, 'customer.name', event => {
  console.log(\`\${event.pathToRoot}: \${event.oldValue} -> \${event.newValue}\`);
});

order.customer.name = 'Grace Hopper';
\`\`\`

Sự kiện mang đường dẫn (\`customer.name\` hoặc \`items.[0].quantity\`), giá trị cũ và giá trị mới. Wildcard cũng hoạt động: \`customer.*\` theo dõi toàn bộ cây con, \`*\` theo dõi mọi thứ. Mảng cũng reactive, nên \`push\`, \`splice\`, \`sort\` và những người bạn của chúng đều phát thay đổi.

Không có React state nào liên quan ở cấp này. Model là một store có thể thay đổi, có thể đọc đồng bộ từ bất kỳ đâu — một trình xử lý sự kiện, một hàm kiểm tra hợp lệ, một service, một test — mà không phải hỏi React giá trị hiện tại.

## 02 — Tự động liên kết

Các thành phần liên kết trực tiếp với model đó:

\`\`\`tsx
<HxInput $model={order} $field="customer.name" />
<HxLabel $model={order} $field="customer.name" />
\`\`\`

Không có cặp \`value\` / \`onChange\` để viết. Gõ vào input ghi qua proxy, và mọi thành phần đăng ký theo dõi đường dẫn đó đều cập nhật — dù nó nằm cạnh input, trong tab khác, trong ô bảng, hay trong thanh công cụ phụ thuộc vào nó. Không cần ngữ cảnh dùng chung, event bus hay việc cha render lại; đồng bộ giữa các thành phần tự nảy sinh từ hệ thống sự kiện của model.

\`$model\` cũng **kế thừa xuống cây**. Đặt nó một lần trên container và các hậu duệ chỉ cần \`$field\`:

\`\`\`tsx
<HxPanel $model={order} $field="customer">
  <HxInput $field="name" />
  <HxInput $field="email" />
</HxPanel>
\`\`\`

Các trạng thái reactive là một phần của cùng câu chuyện liên kết. \`$visible\`, \`$disabled\` và \`$readonly\` chấp nhận boolean, hàm, hoặc monitor \`{on, handle}\` được đánh giá lại khi đường dẫn được theo dõi thay đổi. Một nút có thể phụ thuộc vào việc \`customer.name\` khác rỗng; một trường có thể trở thành chỉ đọc khi \`order.locked\` lật. Kiểm tra hợp lệ được khai báo với \`$check\` và chạy qua cùng model reactive.

Kết quả là một model, một phong cách liên kết, và không có lớp nối dây giữa chúng.

## 03 — React không trạng thái

Đây là ý tưởng mọi người thường hiểu nhầm, nên đáng nói chính xác: **dữ liệu là state**.

"React không trạng thái" không có nghĩa là một ứng dụng React hoàn toàn không có state. Nó có nghĩa là **state nghiệp vụ không sống bên trong state thành phần**. Model sở hữu nó. Các thành phần là những trình render nhỏ đăng ký theo dõi các đường dẫn chúng hiển thị và ghi vào các đường dẫn chúng chỉnh sửa. Một \`useState\` của React được dành cho các mối quan tâm chỉ thuộc UI như một popup đang mở hoặc một hàng đang hover.

Điều đó có hệ quả thực tế:

- Một biểu mẫu không giữ bản sao của bản ghi đang được chỉnh sửa.
- Một bảng không giữ bản sao của các hàng nó render.
- Một thanh công cụ không cần prop truyền qua bốn tầng chỉ để biết biểu mẫu có hợp lệ hay không.
- Đặt lại là một thay đổi của model, không phải một lượt thăm state cục bộ của mọi thành phần.

Thư viện vẫn dùng React bình thường: nó là các thành phần React 18/19 thông thường, được React render, với hook và ngữ cảnh ở nơi hiện thực cần chúng. Khác biệt nằm ở chỗ nguồn sự thật đặt ở đâu. Mô hình render của React không đổi; các thành phần đăng ký theo dõi đường dẫn rõ ràng và chỉ cập nhật khi các đường dẫn chúng quan tâm thay đổi.

Điều này cũng làm model dễ test. Bạn có thể thay đổi nó, gọi một validator và khẳng định kết quả mà không cần mount cây thành phần.

## 04 — DSL hóa (DSLilize)

Nếu dữ liệu là state, câu hỏi tiếp theo là tự nhiên: vì sao bản thân trang phải là JSX nối dây thủ công?

HX phát hành một gói thứ hai, \`@hxbl/page\`, mô tả một trang như một **cây dữ liệu thuần dễ đọc**. Một trang trông giống như trang:

\`\`\`ts
import {page, flex, grid, input, select, table, button, label, renderPage} from '@hxbl/page';

const tree = page.flex.vertical({gapY: 'md', $model: order}, [
  grid.c12({gapX: 'md'}, [
    input({$field: 'customer.name', $label: 'Customer', gridColumnSpan: 6}),
    select({$field: 'priority', $label: 'Priority', gridColumnSpan: 6, options: priorityOptions}),
    table({
      $field: 'items',
      gridColumnSpan: 12,
      headers: [{title: 'SKU'}, {title: 'Item'}, {title: 'Qty'}],
      columns: [
        {content: label({$field: 'sku'})},
        {content: label({$field: 'name'})},
        {content: label({$field: 'quantity'})}
      ]
    })
  ]),
  button('Submit', {color: 'primary', $events: {onClick: submit}})
]);

const element = renderPage(tree);
\`\`\`

Những cái tên bạn đã biết từ thư viện thành phần — \`$model\`, \`$field\`, \`$visible\`, \`$disabled\`, \`$check\`, \`$change\` — hoạt động ở cấp cây. Constructor trả về đối tượng thuần và không bao giờ tự render gì. Runtime kiểm tra cây và render nó qua đúng các thành phần \`@hxbl/components\` thật.

"DSLilize" là động từ chúng tôi dùng cho việc này: biến một trang thành mô tả dễ đọc, có thể tuần tự hóa. Nó vẫn là TypeScript, vẫn được trình biên dịch kiểm tra, vẫn là React bên dưới — nhưng lớp kết hợp là dữ liệu.

Vì sao điều đó quan trọng?

- **Trang đọc như chính kết quả.** Bố cục, trường, bảng và hành động hiển thị trong một cây thụt đầu dòng thay vì rải rác khắp các tệp thành phần.
- **Toàn bộ trang chia sẻ một model.** Liên kết, kiểm tra hợp lệ, trạng thái reactive và hành động đều kế thừa từ gốc.
- **Nó có thể kiểm tra như dữ liệu.** Vì cây là các đối tượng thuần, công cụ có thể đi bộ nó, kiểm tra hợp lệ nó, hoặc sinh nó.
- **Nó được thiết kế để công cụ đọc.** Vì cây là dữ liệu thuần, nó có thể được kiểm tra, kiểm tra hợp lệ, tuần tự hóa hoặc sinh — kể cả bởi AI agent. Phần tiếp theo giải thích điều đó hoạt động ra sao.

Chúng tôi sẽ không tranh luận rằng mọi ứng dụng phải viết trang dưới dạng cây. \`@hxbl/components\` vẫn là một thư viện thành phần React bình thường, và DSL có một lối thoát (\`hxc\` / \`rc\`) cho bất kỳ thành phần React hay tag native nào. Nhưng với các trang doanh nghiệp nhiều biểu mẫu, nhiều bảng, mô tả trang dưới dạng dữ liệu loại bỏ thêm một lớp keo.

## Từ nhà thiết kế hoặc BA tới production, không cần viết lại

Một trong những bàn giao tốn kém nhất trong một nhóm phần mềm doanh nghiệp diễn ra giữa những người hiểu trang nghiệp vụ và những người hiện thực nó.

Một chuyên viên phân tích nghiệp vụ hoặc nhà thiết kế biết màn hình đơn hàng nên chứa gì: những trường nào thuộc cùng nhau, những trường nào chỉ đọc sau khi gửi, bảng nằm dưới biểu mẫu thế nào, hành động nào mở hộp thoại xác nhận, thông điệp kiểm tra hợp lệ nào xuất hiện khi tên khách hàng quá ngắn. Họ diễn đạt điều đó trong một ticket, một khung Figma, một bảng tính hoặc một cuộc họp. Một lập trình viên sau đó dịch nó sang React: cây thành phần, state, trình xử lý, kiểm tra hợp lệ, overlay. Yêu cầu thay đổi, khung Figma thay đổi, ticket được cập nhật — và bản hiện thực React lại được dịch lại. Mỗi bước dịch làm mất chi tiết, và những người quan tâm tới quy tắc nghiệp vụ không thể đọc mã nơi các quy tắc đó sống.

HX thay đổi phương tiện của bàn giao đó.

Vì một trang là một cây thuần của các node được tài liệu hóa, một nhà thiết kế hoặc BA có thể mô tả nó trực tiếp — bằng tay, bằng cách chỉnh sửa một tài sản JSON thiết kế, hoặc với một trợ lý AI đọc từ vựng được phát hành. Họ làm việc với cùng các khái niệm mà hiện thực dùng: \`flex.vertical\`, \`grid.c12\`, \`input\` với \`$label\`, \`table\` với định nghĩa cột, một \`button\` có \`$events\` mở một hộp thoại. Kết quả không phải một mockup phải viết lại sau này. Nó là một mô tả trang dễ đọc đã diễn đạt cấu trúc, nhãn, bố cục và ý định tương tác.

Sau đó lập trình viên lấy cùng cây đó và làm sâu thêm tại chỗ:

- liên kết một \`$model\` gốc và thêm các đường dẫn \`$field\`;
- thêm kiểm tra hợp lệ \`$check\`, quy tắc \`$visible\` / \`$disabled\` / \`$readonly\` và monitor \`$change\`;
- gắn trình xử lý sự kiện thật qua \`$events\` và API \`context\` (\`overlay\`, \`checks\`, \`language\`, \`theme\`);
- thay tùy chọn giữ chỗ bằng nguồn động, kết nối phân trang, nối overlay và toast;
- thêm lối thoát \`hxc\` / \`rc\` ở nơi cần một thành phần React tùy chỉnh.

Không có gì bị vứt bỏ giữa hai giai đoạn. Khác biệt giữa "mô tả của BA" và "trang production" chính là logic nghiệp vụ — liên kết, kiểm tra hợp lệ, trình xử lý, dữ liệu — không phải viết lại từ một tài sản thị giác sang một mô hình lập trình khác. Một nhà thiết kế vẫn có thể đọc cây sau khi lập trình viên xong. Một BA có thể xem lại xem quy tắc họ yêu cầu có thực sự nằm ở nơi họ muốn hay không. Khi yêu cầu thay đổi, thay đổi xảy ra ở một nơi dễ đọc, và \`validatePage(tree)\` báo cáo lỗi cấu trúc với đường dẫn node chính xác trước khi ai đó mở trình duyệt.

Sự phân công lao động này không nhằm thay thế nhà thiết kế hay lập trình viên. Nhà thiết kế vẫn sở hữu thiết kế thị giác, sắc thái tương tác và hệ thống thiết kế; lập trình viên vẫn sở hữu kiến trúc, luồng dữ liệu, hiệu năng và chất lượng production. Cái biến mất là lớp dịch mất mát giữa "trang có ý nghĩa gì" và "trang là gì". Cây trang là cả hai. Đó là phần mà nhiều nhóm doanh nghiệp đã thiếu: một mô tả chung, thực thi được của màn hình, tồn tại qua bàn giao từ ngôn ngữ nghiệp vụ sang mã production.

## Hướng tới AI theo thiết kế

Nhiều thư viện giờ đang thêm "hỗ trợ AI" như một lớp bọc mỏng: một prompt, một trang tài liệu, có lẽ một MCP server. HX coi AI agent là người tiêu thụ hạng nhất của cùng kiến trúc, vì bốn ý tưởng trên đã tạo ra thứ mà agent đặc biệt giỏi làm việc: **một từ vựng hữu hạn và một cây dữ liệu có thể được kiểm tra hợp lệ trước khi render.**

Lớp hướng tới AI được phát hành bên trong \`@hxbl/page\` dưới dạng một tài sản JSON duy nhất, được xuất khẩu tại \`@hxbl/page/ai/vocabulary.json\`. Nó không phải văn xuôi tài liệu được sinh sau đó; nó là hợp đồng mà các test kiểm tra dựa vào. Nó chứa:

- **\`nodes\`** — mọi node trang và các factory, trường, kiểu, mặc định, quy tắc kiểm tra hợp lệ và quy tắc nội dung chính xác của nó.
- **\`guide\`** — cách đọc cây: hình dạng node, các nhóm DOM, truyền \`$model\`, mẫu overlay và tham chiếu.
- **\`patterns\`** — các công thức theo hình dạng nhiệm vụ ("khi bạn cần X, hãy kết hợp các node như thế này"), bao gồm quy trình đầu-cuối từ một yêu cầu người dùng tới một trang đã xác minh: hiệu chỉnh đối tượng, hỏi câu hỏi làm rõ với mặc định, viết JSON thiết kế có cấu trúc trước, suy ra model ERO và cây trang, bao phủ trạng thái đang tải/rỗng/lỗi và trợ năng, rồi xác minh thị giác kết quả được render trong trình duyệt.
- **\`reference\`** — tài liệu tra cứu chính xác: token, số đo khoảng cách, quy tắc grid, ngữ nghĩa trường, quy tắc dữ liệu-model, i18n, theming, hành vi runtime và API host native.
- **\`page_examples\`** — các ví dụ hoàn chỉnh ghép JSON thiết kế có cấu trúc với DSL trang đã kiểm tra hợp lệ cho các trang danh sách, chi tiết/chỉnh sửa, tạo biểu mẫu và bảng điều khiển.
- **\`skill_materialization\`** — hướng dẫn biến patterns và mục reference thành skill của dự án host.

Bên cạnh đó, gói phát hành một danh sách kiểm tra \`AGENTS.md\` bảo agent đọc từ vựng trước, liệt kê các cạm bẫy dễ sai nhất (\`gridColumnSpan\` chỉ trên con trực tiếp của grid, đối tượng monitor cho \`$visible\`/\`$disabled\` điều khiển bởi model, quy tắc \`valueFormat\` ngày/giờ, \`hxc\` so với \`rc\`, v.v.), và tài liệu hóa cách xác minh một trang.

Vì sao điều này hoạt động tốt hơn việc đưa cho một agent một thư viện thành phần lớn và hy vọng?

1. **Ngữ pháp là đóng và tường minh.** Một agent không phải đoán xem một prop là \`paddingY\` hay \`paddingT\`, một giá trị là token hay số pixel, hay thuộc tính \`data-hx-*\` nào do thư viện quản lý. Từ vựng liệt kê các trường được chấp nhận và giá trị hợp lệ cho mọi node.
2. **Trang có thể tuần tự hóa.** Vì một trang là cây đối tượng thuần, agent có thể tạo JSON thiết kế có cấu trúc, rồi biến nó thành cây trang, kiểm tra hợp lệ nó, và giải thích các lựa chọn của nó. Hình dạng trên màn hình giữ nguyên hình dạng trong dữ liệu.
3. **Lỗi có cấu trúc, không phải ngoại lệ.** \`validatePage(tree)\` trả về bộ thu thập mà \`.result()\` của nó cho ra \`{valid, errors}\`; \`renderPage\` / \`renderRoot\` render một danh sách \`Path=..., Message=...\` được đánh số khi cây không hợp lệ thay vì bỏ agent với một màn hình trống hoặc một stack trace. Kiểm tra hợp lệ bật theo mặc định ngoài production và có thể bật/tắt rõ ràng.
4. **Runtime trỏ agent lại nguồn sự thật.** Mỗi lần kiểm tra hợp lệ hoặc render ghi một thông điệp hướng dẫn chỉ dành cho phát triển trỏ tới từ vựng và hướng dẫn agent (cấu hình được qua \`configHxPageAiGuidance\`), nên agent có thể khám phá hợp đồng từ một trang thất bại thay vì tìm kiếm trên internet.
5. **Từ vựng được kiểm thử, không phải mong ước.** \`test/ai-spec.test.ts\` khẳng định rằng các bảng trường, trường dùng chung và nhóm DOM luôn đồng bộ với các node runtime, và mọi mẫu đều đúng định dạng. Tiêu chuẩn nghiệm thu tường minh: agent phải có thể dùng mọi node đúng cách, khám phá khả năng native, bố trí trang không cần thử-và-sai, và tuân theo quy trình giao hàng chỉ từ \`vocabulary.json\`.

Liên kết hoạt động theo cùng hướng. \`$model\` và \`$field\` là các chuỗi mang đường dẫn vào một đối tượng thuần (\`order.customer\`, \`items.[0].quantity\`), nên agent có thể đọc và ghi cùng model bằng thao tác JSON thông thường, và mọi thành phần liên kết với một đường dẫn tự cập nhật. Từ vựng dùng chung trên \`@hxbl/components\`, \`@hxbl/data\` và \`@hxbl/page\` nghĩa là agent học quy tắc một lần và áp dụng chúng cho input, bảng, picker, container bố cục và overlay như nhau.

Điều này không có nghĩa là các trang HX được "sinh bởi AI" hay agent thay thế lập trình viên. Nó có nghĩa là thư viện phơi bày một hợp đồng đọc được bằng máy, kiểm tra hợp lệ tất định và một tập nhỏ các nguyên thủy có thể kết hợp thay vì giấu hành vi sau các quy ước thành phần ngầm định. Điều đó cũng hữu ích cho con người đọc một mã nguồn xa lạ — cùng từ vựng giúp agent xây một trang đúng cũng chính là thứ làm cây trang dễ đọc với một đồng đội mới.

## Styling không đấu tranh

React state không phải nơi duy nhất thư viện thành phần tạo ma sát. Styling là nơi còn lại.

HX không dùng CSS-in-JS. Các thành phần render DOM thuần và phơi bày bề mặt styling của chúng qua thuộc tính \`data-hx-*\`:

\`\`\`html
<button
  data-hx-button
  data-hx-color="danger"
  data-hx-button-variant="solid"
  data-hx-disabled=""
>
  Delete
</button>
\`\`\`

Các trạng thái như hover, focus, active, disabled và checked cũng là thuộc tính, nên CSS phản ứng với trạng thái một cách native — cùng một quy tắc bao phủ cả focus chuột lẫn focus bàn phím.

Hai quyết định nữa làm việc ghi đè trở nên nhàm chán:

- **Custom property cho slot.** Mọi giá trị thị giác là một custom property \`--hx-*\`. Tạo kiểu lại thường có nghĩa là định nghĩa lại một token hoặc một slot (\`--hx-button-font-family\`, \`--hx-bg-color-this-default\`) thay vì đấu tranh với một chuỗi độ đặc hiệu.
- **Một cascade layer.** Mọi stylesheet HX sống trong \`@layer hx\`. CSS ứng dụng không lớp luôn thắng bất kể độ đặc hiệu — không \`!important\`, không thủ thuật \`:where()\`, không cuộc đua vũ trang thời gian sinh mã.

Thư viện cũng chỉ reset những gì nó sở hữu: \`box-sizing\` và \`position: relative\` được giới hạn trong \`[data-hx-root]\` / \`[data-hx-portal-root]\`, và reset \`html\` / \`body\` là chọn tham gia. Thả HX vào một ứng dụng hiện có không thể âm thầm thay đổi mô hình hộp của trang host.

Các lựa chọn này là một phần của API. Nếu bạn thích prop \`sx\` và đối tượng style runtime, HX sẽ có vẻ thiên về quan điểm và cấp thấp. Nếu bạn thích CSS có thể dự đoán mà bạn đọc được trong devtools, nó sẽ là một sự nhẹ nhõm.

## Những gì có trong gói

Stack hiện phát hành ba gói:

- **\`@hxbl/data\`** — mô hình reactive với sự kiện thay đổi được địa chỉ hóa bằng đường dẫn và không phụ thuộc runtime.
- **\`@hxbl/components\`** — các thành phần React: input và input định dạng, checkbox và radio, select, picker ngày giờ đa lịch, nút và thanh hành động, nguyên thủy bố cục, panel, tab, bảng và phân trang, overlay (hộp thoại, ngăn kéo, alert, toast, popup), upload, tooltip, hook và tiện ích. Khoảng 35 thành phần, tất cả dùng cùng từ vựng prop, thuộc tính \`data-hx-*\` và cascade layer.
- **\`@hxbl/page\`** — DSL trang, kiểm tra hợp lệ runtime, constructor overlay và bố cục, cộng từ vựng AI.

Một vài tính năng đáng nhắc đặc biệt:

- **Picker ngày giờ đa lịch.** Ngoài lịch Gregory, picker hỗ trợ các provider lịch như kỷ nguyên Nhật, Phật lịch, Trung Quốc, Do Thái, Ethiopic, Hồi giáo và Ba Tư, với đầu trang, tên tháng và cách xử lý kỷ nguyên theo từng lịch. Mỗi provider được bật rõ ràng, và điều hướng bàn phím cùng con trỏ chia sẻ một trạng thái nổi bật để chuột không bao giờ có đường tương tác mà bàn phím thiếu.
- **Bảng liên kết với model.** Mảng hàng, định nghĩa cột và các ô liên kết qua cùng cơ chế \`$field\` như input. Chỉnh sửa một trường trong biểu mẫu và hiển thị nó ở panel hoặc bảng khác không cần mã đồng bộ hóa.
- **Design token có kiểu.** Prop dùng hợp token (\`paddingX="md"\`, \`color="primary"\`, \`borderRadius="md"\`) ánh xạ 1:1 tới CSS custom property. Giá trị pixel ad-hoc đi qua \`style\`, không qua API token.
- **Kênh sự kiện có phạm vi provider.** Popup, select, picker, upload và actions giao tiếp nội bộ qua event emitter có phạm vi thay vì đưa state lên một provider gốc.

## Các đánh đổi

HX không phải bản thay thế thả vào cho một thư viện thành phần có điều khiển, và nó không cố gắng trở thành. Tiếp nhận nó nghĩa là tiếp nhận các quan điểm của nó:

- **Model mang quan điểm.** HX phát hành lớp dữ liệu và phong cách liên kết của riêng nó. Nếu ứng dụng của bạn đã có một vùng chứa state bạn yêu thích, HX không cắm vào nó như một thư viện biểu mẫu sẽ làm.
- **Model sống ngoài vòng render của React.** Thay đổi model không tự render lại cây; các thành phần đăng ký theo dõi đường dẫn rõ ràng. Đây là thứ làm cập nhật có mục tiêu và logic dễ test, nhưng nó là một mô hình mental khác với \`useState\`.
- **CSS là một phần của API.** Tạo kiểu lại nghĩa là viết CSS dựa trên thuộc tính được tài liệu hóa và custom property. Không có prop styling JavaScript để dự phòng.
- **Hệ sinh thái còn trẻ.** HX ở phiên bản 0.1.x. Bề mặt thành phần đáng kể, nhưng cộng đồng và tích hợp bên thứ ba vẫn đang hình thành.
- **Nó là một stack đầy đủ, không phải gói widget.** Bốn ý tưởng hữu ích hơn khi đi cùng nhau so với tách riêng. Nếu bạn chỉ cần một nút, một hệ sinh thái lớn hơn có thể là lựa chọn tốt hơn.

Giấy phép cũng đáng đọc trước khi tiếp nhận: sử dụng phi thương mại được cấp phép theo điều khoản MIT, trong khi sử dụng thương mại yêu cầu đăng ký và chứng nhận miễn phí cho từng dự án. Đăng ký thương mại miễn phí; xem \`LICENSE\` của kho để biết điều khoản chính xác.

## Dành cho ai?

HX được xây cho các nhóm viết ứng dụng nội bộ nặng dữ liệu bằng React: quản lý đơn hàng, biểu mẫu hậu trường, bảng có thể cấu hình, quy trình nhiều bước, và các trang kết hợp model, kiểm tra hợp lệ, hành động và overlay. Nó cũng là một thử nghiệm về việc một thư viện thành phần trông thế nào khi lớp dữ liệu, hợp đồng liên kết và mô tả trang được thiết kế cùng nhau thay vì gắn thêm vào ba thư viện riêng biệt.

Nó cũng dành cho các nhóm nơi nhà thiết kế, chuyên viên phân tích nghiệp vụ và lập trình viên phải làm việc trên cùng một trang doanh nghiệp: cây trang dễ đọc với cả ba, và lập trình viên có thể làm sâu thêm điều BA hoặc nhà thiết kế đã mô tả thay vì bắt đầu lại từ một ảnh chụp màn hình.

Nếu bạn đã từng sao chép một bản ghi vào React state chỉ để một biểu mẫu có thể chỉnh sửa nó, viết một \`useEffect\` để vô hiệu hóa một nút dựa trên một trường, hoặc đấu tranh với \`!important\` để tạo kiểu lại một thành phần bên thứ ba, HX đáng để xem qua.

## Liên kết

- **Trang đích:** [https://hxbl.vercel.app/](https://hxbl.vercel.app/)
- **Tài liệu:** [https://botlikes456.github.io/hx/](https://botlikes456.github.io/hx/)
- **Storybook (thành phần):** [https://hxbl-storybook.vercel.app/components/](https://hxbl-storybook.vercel.app/components/)
- **Storybook (DSL trang):** [https://hxbl-storybook.vercel.app/page/](https://hxbl-storybook.vercel.app/page/)
- **GitHub:** [https://github.com/botlikes456/hx](https://github.com/botlikes456/hx)
- **npm:** [\`@hxbl/data\`](https://www.npmjs.com/package/@hxbl/data) · [\`@hxbl/components\`](https://www.npmjs.com/package/@hxbl/components) · [\`@hxbl/page\`](https://www.npmjs.com/package/@hxbl/page)

\`\`\`bash
npm install @hxbl/components
\`\`\`
`;function i(e){let n={a:`a`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{id:`nếu-dữ-liệu-là-state-trang-là-dsl-và-toàn-bộ-stack-hướng-tới-ai-thì-sao`,children:`Nếu dữ liệu là state, trang là DSL và toàn bộ stack hướng tới AI thì sao?`}),`
`,(0,t.jsx)(n.p,{children:(0,t.jsx)(n.em,{children:`Không bản sao useState. Không đồng bộ useEffect. Không đường ống useRef. Chỉ có mô hình reactive, liên kết tự động, một DSL trang — và một từ vựng mà AI agent có thể đọc.`})}),`
`,(0,t.jsx)(n.p,{children:(0,t.jsxs)(n.em,{children:[`Cũng được đăng trên `,(0,t.jsx)(n.a,{href:`https://medium.com/@bradwoo8621/what-if-data-were-the-state-pages-were-a-dsl-and-the-whole-stack-was-ai-oriented-0b1f3763d6ad`,children:`Medium`}),`.`]})}),`
`,(0,t.jsx)(n.p,{children:`Đã có rất nhiều thư viện thành phần React. Một số được thiết kế đẹp, một số có hàng trăm thành phần, một số cung cấp mọi nguyên thủy trợ năng bạn có thể mong muốn. Thêm một thư viện nữa cần một lý do tốt hơn "các thư viện hiện có không hợp khẩu vị của chúng tôi."`}),`
`,(0,t.jsxs)(n.p,{children:[`HX là câu trả lời của chúng tôi cho câu hỏi đó: `,(0,t.jsx)(n.strong,{children:`dữ liệu là state, và trang là một DSL.`}),` Nó tồn tại vì một lý do — `,(0,t.jsx)(n.strong,{children:`hầu hết thư viện thành phần React để phần khó lại cho ứng dụng.`})]}),`
`,(0,t.jsxs)(n.p,{children:[`Chúng cho bạn một nút, một input, một bảng và một hộp thoại. Sau đó ứng dụng phải quyết định dữ liệu sống ở đâu, một trường biểu mẫu chạm tới nó thế nào, một thông điệp kiểm tra hợp lệ tới trường thế nào, một nút bị vô hiệu hóa biết biểu mẫu không hợp lệ thế nào, một bảng và một biểu mẫu giữ đồng bộ ra sao, và làm sao để toàn bộ thứ đó không biến thành một đống hook `,(0,t.jsx)(n.code,{children:`useState`}),`, `,(0,t.jsx)(n.code,{children:`onChange`}),` và `,(0,t.jsx)(n.code,{children:`useEffect`}),`. Mã keo đó là nơi hầu hết ứng dụng React doanh nghiệp dành thời gian — và cũng là nơi hầu hết lỗi của chúng sinh sống.`]}),`
`,(0,t.jsx)(n.p,{children:`HX có quan điểm về câu hỏi đó thay vì để nó mở. Nó không chỉ là một tập widget; nó là một stack nhỏ gồm bốn ý tưởng gắn kết:`}),`
`,(0,t.jsxs)(n.ol,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Mô hình Reactive`}),` — một lớp dữ liệu không phụ thuộc framework với sự kiện thay đổi được địa chỉ hóa bằng đường dẫn.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Tự động liên kết`}),` — các thành phần đọc và ghi model qua `,(0,t.jsx)(n.code,{children:`$model`}),` và `,(0,t.jsx)(n.code,{children:`$field`}),`.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`React không trạng thái`}),` — state nghiệp vụ sống trong model, không phải trong thành phần.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`DSLilize`}),` — toàn bộ trang có thể được mô tả dưới dạng một cây dữ liệu dễ đọc.`]}),`
`]}),`
`,(0,t.jsx)(n.p,{children:`Bốn ý tưởng này là lý do thư viện tồn tại. Mọi thứ khác theo sau từ chúng — bao gồm lớp hướng tới AI: vì một trang là một cây dữ liệu với một từ vựng được phát hành và kiểm thử, con người hay agent đều có thể sinh và kiểm tra hợp lệ nó theo cùng hợp đồng. Chúng cũng thay đổi cách các nhóm doanh nghiệp phân chia công việc: một nhà thiết kế hoặc chuyên viên phân tích nghiệp vụ có thể mô tả một trang trong cùng cây mà lập trình viên sau đó làm sâu thêm tại chỗ, không cần viết lại.`}),`
`,(0,t.jsx)(n.h2,{id:`vấn-đề-mã-keo`,children:`Vấn đề mã keo`}),`
`,(0,t.jsx)(n.p,{children:`Đây là biểu mẫu React điển hình — mẫu mà mọi lập trình viên React đã viết hàng trăm lần:`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`user`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`setUser`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`] `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` useState`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({name: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`''`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, email: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`''`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`Input`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  value`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{user.name}`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  onChange`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` setUser`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`...`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`user, name: event.target.value})}`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`/>`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`Input`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  value`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{user.email}`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  onChange`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` setUser`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`...`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`user, email: event.target.value})}`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`/>`})})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`Nó bắt đầu nhỏ. Rồi bạn thêm một thư viện biểu mẫu để xử lý kiểm tra hợp lệ, một store dùng chung để đồng bộ hai panel, một state suy ra hoặc `,(0,t.jsx)(n.code,{children:`useEffect`}),` để vô hiệu hóa một nút khi một trường rỗng, một bản sao dữ liệu hàng cho bảng, và một hành động đặt lại phải nhớ mọi trường. Mỗi bản sao của state là một chỗ nữa nơi giá trị có thể bị lệch.`]}),`
`,(0,t.jsx)(n.p,{children:`Không có điều nào trong số này là chỉ trích React. Mô hình thành phần có điều khiển của React đơn giản và có thể dự đoán. Nhưng nó có nghĩa là mọi thư viện thành phần xây trên nó đều phải trả lại cho ứng dụng cùng vấn đề nối dây đó.`}),`
`,(0,t.jsx)(n.p,{children:`HX giải quyết nó ở lớp dữ liệu.`}),`
`,(0,t.jsx)(n.h2,{id:`01--mô-hình-reactive`,children:`01 — Mô hình Reactive`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`@hxbl/data`}),` là một mô hình reactive dựa trên proxy với `,(0,t.jsx)(n.strong,{children:`sự kiện thay đổi được địa chỉ hóa bằng đường dẫn`}),`. Bạn tạo một đối tượng thuần, bọc nó bằng `,(0,t.jsx)(n.code,{children:`reactive()`}),`, và thay đổi nó như JavaScript thông thường:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {reactive, ERO} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/data'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` order`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` reactive`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  customer: {name: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Ada Lovelace'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, email: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'ada@example.com'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`},`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  amount: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`1250.5`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`ERO`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`on`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(order, `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'customer.name'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  console.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`${"}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`pathToRoot`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"}: ${"}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`oldValue`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"} -> ${"}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`newValue`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"}`"}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`order.customer.name `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` 'Grace Hopper'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`Sự kiện mang đường dẫn (`,(0,t.jsx)(n.code,{children:`customer.name`}),` hoặc `,(0,t.jsx)(n.code,{children:`items.[0].quantity`}),`), giá trị cũ và giá trị mới. Wildcard cũng hoạt động: `,(0,t.jsx)(n.code,{children:`customer.*`}),` theo dõi toàn bộ cây con, `,(0,t.jsx)(n.code,{children:`*`}),` theo dõi mọi thứ. Mảng cũng reactive, nên `,(0,t.jsx)(n.code,{children:`push`}),`, `,(0,t.jsx)(n.code,{children:`splice`}),`, `,(0,t.jsx)(n.code,{children:`sort`}),` và những người bạn của chúng đều phát thay đổi.`]}),`
`,(0,t.jsx)(n.p,{children:`Không có React state nào liên quan ở cấp này. Model là một store có thể thay đổi, có thể đọc đồng bộ từ bất kỳ đâu — một trình xử lý sự kiện, một hàm kiểm tra hợp lệ, một service, một test — mà không phải hỏi React giá trị hiện tại.`}),`
`,(0,t.jsx)(n.h2,{id:`02--tự-động-liên-kết`,children:`02 — Tự động liên kết`}),`
`,(0,t.jsx)(n.p,{children:`Các thành phần liên kết trực tiếp với model đó:`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxInput`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{order} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"customer.name"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxLabel`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{order} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"customer.name"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`Không có cặp `,(0,t.jsx)(n.code,{children:`value`}),` / `,(0,t.jsx)(n.code,{children:`onChange`}),` để viết. Gõ vào input ghi qua proxy, và mọi thành phần đăng ký theo dõi đường dẫn đó đều cập nhật — dù nó nằm cạnh input, trong tab khác, trong ô bảng, hay trong thanh công cụ phụ thuộc vào nó. Không cần ngữ cảnh dùng chung, event bus hay việc cha render lại; đồng bộ giữa các thành phần tự nảy sinh từ hệ thống sự kiện của model.`]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`$model`}),` cũng `,(0,t.jsx)(n.strong,{children:`kế thừa xuống cây`}),`. Đặt nó một lần trên container và các hậu duệ chỉ cần `,(0,t.jsx)(n.code,{children:`$field`}),`:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxPanel`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{order} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"customer"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxInput`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"name"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxInput`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"email"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxPanel`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`Các trạng thái reactive là một phần của cùng câu chuyện liên kết. `,(0,t.jsx)(n.code,{children:`$visible`}),`, `,(0,t.jsx)(n.code,{children:`$disabled`}),` và `,(0,t.jsx)(n.code,{children:`$readonly`}),` chấp nhận boolean, hàm, hoặc monitor `,(0,t.jsx)(n.code,{children:`{on, handle}`}),` được đánh giá lại khi đường dẫn được theo dõi thay đổi. Một nút có thể phụ thuộc vào việc `,(0,t.jsx)(n.code,{children:`customer.name`}),` khác rỗng; một trường có thể trở thành chỉ đọc khi `,(0,t.jsx)(n.code,{children:`order.locked`}),` lật. Kiểm tra hợp lệ được khai báo với `,(0,t.jsx)(n.code,{children:`$check`}),` và chạy qua cùng model reactive.`]}),`
`,(0,t.jsx)(n.p,{children:`Kết quả là một model, một phong cách liên kết, và không có lớp nối dây giữa chúng.`}),`
`,(0,t.jsx)(n.h2,{id:`03--react-không-trạng-thái`,children:`03 — React không trạng thái`}),`
`,(0,t.jsxs)(n.p,{children:[`Đây là ý tưởng mọi người thường hiểu nhầm, nên đáng nói chính xác: `,(0,t.jsx)(n.strong,{children:`dữ liệu là state`}),`.`]}),`
`,(0,t.jsxs)(n.p,{children:[`"React không trạng thái" không có nghĩa là một ứng dụng React hoàn toàn không có state. Nó có nghĩa là `,(0,t.jsx)(n.strong,{children:`state nghiệp vụ không sống bên trong state thành phần`}),`. Model sở hữu nó. Các thành phần là những trình render nhỏ đăng ký theo dõi các đường dẫn chúng hiển thị và ghi vào các đường dẫn chúng chỉnh sửa. Một `,(0,t.jsx)(n.code,{children:`useState`}),` của React được dành cho các mối quan tâm chỉ thuộc UI như một popup đang mở hoặc một hàng đang hover.`]}),`
`,(0,t.jsx)(n.p,{children:`Điều đó có hệ quả thực tế:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsx)(n.li,{children:`Một biểu mẫu không giữ bản sao của bản ghi đang được chỉnh sửa.`}),`
`,(0,t.jsx)(n.li,{children:`Một bảng không giữ bản sao của các hàng nó render.`}),`
`,(0,t.jsx)(n.li,{children:`Một thanh công cụ không cần prop truyền qua bốn tầng chỉ để biết biểu mẫu có hợp lệ hay không.`}),`
`,(0,t.jsx)(n.li,{children:`Đặt lại là một thay đổi của model, không phải một lượt thăm state cục bộ của mọi thành phần.`}),`
`]}),`
`,(0,t.jsx)(n.p,{children:`Thư viện vẫn dùng React bình thường: nó là các thành phần React 18/19 thông thường, được React render, với hook và ngữ cảnh ở nơi hiện thực cần chúng. Khác biệt nằm ở chỗ nguồn sự thật đặt ở đâu. Mô hình render của React không đổi; các thành phần đăng ký theo dõi đường dẫn rõ ràng và chỉ cập nhật khi các đường dẫn chúng quan tâm thay đổi.`}),`
`,(0,t.jsx)(n.p,{children:`Điều này cũng làm model dễ test. Bạn có thể thay đổi nó, gọi một validator và khẳng định kết quả mà không cần mount cây thành phần.`}),`
`,(0,t.jsx)(n.h2,{id:`04--dsl-hóa-dslilize`,children:`04 — DSL hóa (DSLilize)`}),`
`,(0,t.jsx)(n.p,{children:`Nếu dữ liệu là state, câu hỏi tiếp theo là tự nhiên: vì sao bản thân trang phải là JSX nối dây thủ công?`}),`
`,(0,t.jsxs)(n.p,{children:[`HX phát hành một gói thứ hai, `,(0,t.jsx)(n.code,{children:`@hxbl/page`}),`, mô tả một trang như một `,(0,t.jsx)(n.strong,{children:`cây dữ liệu thuần dễ đọc`}),`. Một trang trông giống như trang:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {page, flex, grid, input, select, table, button, label, renderPage} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/page'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` tree`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` page.flex.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`vertical`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({gapY: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'md'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, $model: order}, [`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  grid.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`c12`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({gapX: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'md'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}, [`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    input`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'customer.name'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, $label: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Customer'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, gridColumnSpan: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`6`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}),`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    select`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'priority'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, $label: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Priority'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, gridColumnSpan: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`6`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, options: priorityOptions}),`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    table`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      $field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'items'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      gridColumnSpan: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`12`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      headers: [{title: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'SKU'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}, {title: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Item'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}, {title: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Qty'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}],`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      columns: [`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        {content: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`label`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'sku'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})},`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        {content: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`label`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'name'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})},`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        {content: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`label`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'quantity'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})}`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      ]`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    })`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ]),`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  button`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Submit'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, {color: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'primary'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, $events: {onClick: submit}})`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`]);`})}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` element`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` renderPage`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(tree);`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`Những cái tên bạn đã biết từ thư viện thành phần — `,(0,t.jsx)(n.code,{children:`$model`}),`, `,(0,t.jsx)(n.code,{children:`$field`}),`, `,(0,t.jsx)(n.code,{children:`$visible`}),`, `,(0,t.jsx)(n.code,{children:`$disabled`}),`, `,(0,t.jsx)(n.code,{children:`$check`}),`, `,(0,t.jsx)(n.code,{children:`$change`}),` — hoạt động ở cấp cây. Constructor trả về đối tượng thuần và không bao giờ tự render gì. Runtime kiểm tra cây và render nó qua đúng các thành phần `,(0,t.jsx)(n.code,{children:`@hxbl/components`}),` thật.`]}),`
`,(0,t.jsx)(n.p,{children:`"DSLilize" là động từ chúng tôi dùng cho việc này: biến một trang thành mô tả dễ đọc, có thể tuần tự hóa. Nó vẫn là TypeScript, vẫn được trình biên dịch kiểm tra, vẫn là React bên dưới — nhưng lớp kết hợp là dữ liệu.`}),`
`,(0,t.jsx)(n.p,{children:`Vì sao điều đó quan trọng?`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Trang đọc như chính kết quả.`}),` Bố cục, trường, bảng và hành động hiển thị trong một cây thụt đầu dòng thay vì rải rác khắp các tệp thành phần.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Toàn bộ trang chia sẻ một model.`}),` Liên kết, kiểm tra hợp lệ, trạng thái reactive và hành động đều kế thừa từ gốc.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Nó có thể kiểm tra như dữ liệu.`}),` Vì cây là các đối tượng thuần, công cụ có thể đi bộ nó, kiểm tra hợp lệ nó, hoặc sinh nó.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Nó được thiết kế để công cụ đọc.`}),` Vì cây là dữ liệu thuần, nó có thể được kiểm tra, kiểm tra hợp lệ, tuần tự hóa hoặc sinh — kể cả bởi AI agent. Phần tiếp theo giải thích điều đó hoạt động ra sao.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`Chúng tôi sẽ không tranh luận rằng mọi ứng dụng phải viết trang dưới dạng cây. `,(0,t.jsx)(n.code,{children:`@hxbl/components`}),` vẫn là một thư viện thành phần React bình thường, và DSL có một lối thoát (`,(0,t.jsx)(n.code,{children:`hxc`}),` / `,(0,t.jsx)(n.code,{children:`rc`}),`) cho bất kỳ thành phần React hay tag native nào. Nhưng với các trang doanh nghiệp nhiều biểu mẫu, nhiều bảng, mô tả trang dưới dạng dữ liệu loại bỏ thêm một lớp keo.`]}),`
`,(0,t.jsx)(n.h2,{id:`từ-nhà-thiết-kế-hoặc-ba-tới-production-không-cần-viết-lại`,children:`Từ nhà thiết kế hoặc BA tới production, không cần viết lại`}),`
`,(0,t.jsx)(n.p,{children:`Một trong những bàn giao tốn kém nhất trong một nhóm phần mềm doanh nghiệp diễn ra giữa những người hiểu trang nghiệp vụ và những người hiện thực nó.`}),`
`,(0,t.jsx)(n.p,{children:`Một chuyên viên phân tích nghiệp vụ hoặc nhà thiết kế biết màn hình đơn hàng nên chứa gì: những trường nào thuộc cùng nhau, những trường nào chỉ đọc sau khi gửi, bảng nằm dưới biểu mẫu thế nào, hành động nào mở hộp thoại xác nhận, thông điệp kiểm tra hợp lệ nào xuất hiện khi tên khách hàng quá ngắn. Họ diễn đạt điều đó trong một ticket, một khung Figma, một bảng tính hoặc một cuộc họp. Một lập trình viên sau đó dịch nó sang React: cây thành phần, state, trình xử lý, kiểm tra hợp lệ, overlay. Yêu cầu thay đổi, khung Figma thay đổi, ticket được cập nhật — và bản hiện thực React lại được dịch lại. Mỗi bước dịch làm mất chi tiết, và những người quan tâm tới quy tắc nghiệp vụ không thể đọc mã nơi các quy tắc đó sống.`}),`
`,(0,t.jsx)(n.p,{children:`HX thay đổi phương tiện của bàn giao đó.`}),`
`,(0,t.jsxs)(n.p,{children:[`Vì một trang là một cây thuần của các node được tài liệu hóa, một nhà thiết kế hoặc BA có thể mô tả nó trực tiếp — bằng tay, bằng cách chỉnh sửa một tài sản JSON thiết kế, hoặc với một trợ lý AI đọc từ vựng được phát hành. Họ làm việc với cùng các khái niệm mà hiện thực dùng: `,(0,t.jsx)(n.code,{children:`flex.vertical`}),`, `,(0,t.jsx)(n.code,{children:`grid.c12`}),`, `,(0,t.jsx)(n.code,{children:`input`}),` với `,(0,t.jsx)(n.code,{children:`$label`}),`, `,(0,t.jsx)(n.code,{children:`table`}),` với định nghĩa cột, một `,(0,t.jsx)(n.code,{children:`button`}),` có `,(0,t.jsx)(n.code,{children:`$events`}),` mở một hộp thoại. Kết quả không phải một mockup phải viết lại sau này. Nó là một mô tả trang dễ đọc đã diễn đạt cấu trúc, nhãn, bố cục và ý định tương tác.`]}),`
`,(0,t.jsx)(n.p,{children:`Sau đó lập trình viên lấy cùng cây đó và làm sâu thêm tại chỗ:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[`liên kết một `,(0,t.jsx)(n.code,{children:`$model`}),` gốc và thêm các đường dẫn `,(0,t.jsx)(n.code,{children:`$field`}),`;`]}),`
`,(0,t.jsxs)(n.li,{children:[`thêm kiểm tra hợp lệ `,(0,t.jsx)(n.code,{children:`$check`}),`, quy tắc `,(0,t.jsx)(n.code,{children:`$visible`}),` / `,(0,t.jsx)(n.code,{children:`$disabled`}),` / `,(0,t.jsx)(n.code,{children:`$readonly`}),` và monitor `,(0,t.jsx)(n.code,{children:`$change`}),`;`]}),`
`,(0,t.jsxs)(n.li,{children:[`gắn trình xử lý sự kiện thật qua `,(0,t.jsx)(n.code,{children:`$events`}),` và API `,(0,t.jsx)(n.code,{children:`context`}),` (`,(0,t.jsx)(n.code,{children:`overlay`}),`, `,(0,t.jsx)(n.code,{children:`checks`}),`, `,(0,t.jsx)(n.code,{children:`language`}),`, `,(0,t.jsx)(n.code,{children:`theme`}),`);`]}),`
`,(0,t.jsx)(n.li,{children:`thay tùy chọn giữ chỗ bằng nguồn động, kết nối phân trang, nối overlay và toast;`}),`
`,(0,t.jsxs)(n.li,{children:[`thêm lối thoát `,(0,t.jsx)(n.code,{children:`hxc`}),` / `,(0,t.jsx)(n.code,{children:`rc`}),` ở nơi cần một thành phần React tùy chỉnh.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`Không có gì bị vứt bỏ giữa hai giai đoạn. Khác biệt giữa "mô tả của BA" và "trang production" chính là logic nghiệp vụ — liên kết, kiểm tra hợp lệ, trình xử lý, dữ liệu — không phải viết lại từ một tài sản thị giác sang một mô hình lập trình khác. Một nhà thiết kế vẫn có thể đọc cây sau khi lập trình viên xong. Một BA có thể xem lại xem quy tắc họ yêu cầu có thực sự nằm ở nơi họ muốn hay không. Khi yêu cầu thay đổi, thay đổi xảy ra ở một nơi dễ đọc, và `,(0,t.jsx)(n.code,{children:`validatePage(tree)`}),` báo cáo lỗi cấu trúc với đường dẫn node chính xác trước khi ai đó mở trình duyệt.`]}),`
`,(0,t.jsx)(n.p,{children:`Sự phân công lao động này không nhằm thay thế nhà thiết kế hay lập trình viên. Nhà thiết kế vẫn sở hữu thiết kế thị giác, sắc thái tương tác và hệ thống thiết kế; lập trình viên vẫn sở hữu kiến trúc, luồng dữ liệu, hiệu năng và chất lượng production. Cái biến mất là lớp dịch mất mát giữa "trang có ý nghĩa gì" và "trang là gì". Cây trang là cả hai. Đó là phần mà nhiều nhóm doanh nghiệp đã thiếu: một mô tả chung, thực thi được của màn hình, tồn tại qua bàn giao từ ngôn ngữ nghiệp vụ sang mã production.`}),`
`,(0,t.jsx)(n.h2,{id:`hướng-tới-ai-theo-thiết-kế`,children:`Hướng tới AI theo thiết kế`}),`
`,(0,t.jsxs)(n.p,{children:[`Nhiều thư viện giờ đang thêm "hỗ trợ AI" như một lớp bọc mỏng: một prompt, một trang tài liệu, có lẽ một MCP server. HX coi AI agent là người tiêu thụ hạng nhất của cùng kiến trúc, vì bốn ý tưởng trên đã tạo ra thứ mà agent đặc biệt giỏi làm việc: `,(0,t.jsx)(n.strong,{children:`một từ vựng hữu hạn và một cây dữ liệu có thể được kiểm tra hợp lệ trước khi render.`})]}),`
`,(0,t.jsxs)(n.p,{children:[`Lớp hướng tới AI được phát hành bên trong `,(0,t.jsx)(n.code,{children:`@hxbl/page`}),` dưới dạng một tài sản JSON duy nhất, được xuất khẩu tại `,(0,t.jsx)(n.code,{children:`@hxbl/page/ai/vocabulary.json`}),`. Nó không phải văn xuôi tài liệu được sinh sau đó; nó là hợp đồng mà các test kiểm tra dựa vào. Nó chứa:`]}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`nodes`})}),` — mọi node trang và các factory, trường, kiểu, mặc định, quy tắc kiểm tra hợp lệ và quy tắc nội dung chính xác của nó.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`guide`})}),` — cách đọc cây: hình dạng node, các nhóm DOM, truyền `,(0,t.jsx)(n.code,{children:`$model`}),`, mẫu overlay và tham chiếu.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`patterns`})}),` — các công thức theo hình dạng nhiệm vụ ("khi bạn cần X, hãy kết hợp các node như thế này"), bao gồm quy trình đầu-cuối từ một yêu cầu người dùng tới một trang đã xác minh: hiệu chỉnh đối tượng, hỏi câu hỏi làm rõ với mặc định, viết JSON thiết kế có cấu trúc trước, suy ra model ERO và cây trang, bao phủ trạng thái đang tải/rỗng/lỗi và trợ năng, rồi xác minh thị giác kết quả được render trong trình duyệt.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`reference`})}),` — tài liệu tra cứu chính xác: token, số đo khoảng cách, quy tắc grid, ngữ nghĩa trường, quy tắc dữ liệu-model, i18n, theming, hành vi runtime và API host native.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`page_examples`})}),` — các ví dụ hoàn chỉnh ghép JSON thiết kế có cấu trúc với DSL trang đã kiểm tra hợp lệ cho các trang danh sách, chi tiết/chỉnh sửa, tạo biểu mẫu và bảng điều khiển.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`skill_materialization`})}),` — hướng dẫn biến patterns và mục reference thành skill của dự án host.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`Bên cạnh đó, gói phát hành một danh sách kiểm tra `,(0,t.jsx)(n.code,{children:`AGENTS.md`}),` bảo agent đọc từ vựng trước, liệt kê các cạm bẫy dễ sai nhất (`,(0,t.jsx)(n.code,{children:`gridColumnSpan`}),` chỉ trên con trực tiếp của grid, đối tượng monitor cho `,(0,t.jsx)(n.code,{children:`$visible`}),`/`,(0,t.jsx)(n.code,{children:`$disabled`}),` điều khiển bởi model, quy tắc `,(0,t.jsx)(n.code,{children:`valueFormat`}),` ngày/giờ, `,(0,t.jsx)(n.code,{children:`hxc`}),` so với `,(0,t.jsx)(n.code,{children:`rc`}),`, v.v.), và tài liệu hóa cách xác minh một trang.`]}),`
`,(0,t.jsx)(n.p,{children:`Vì sao điều này hoạt động tốt hơn việc đưa cho một agent một thư viện thành phần lớn và hy vọng?`}),`
`,(0,t.jsxs)(n.ol,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Ngữ pháp là đóng và tường minh.`}),` Một agent không phải đoán xem một prop là `,(0,t.jsx)(n.code,{children:`paddingY`}),` hay `,(0,t.jsx)(n.code,{children:`paddingT`}),`, một giá trị là token hay số pixel, hay thuộc tính `,(0,t.jsx)(n.code,{children:`data-hx-*`}),` nào do thư viện quản lý. Từ vựng liệt kê các trường được chấp nhận và giá trị hợp lệ cho mọi node.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Trang có thể tuần tự hóa.`}),` Vì một trang là cây đối tượng thuần, agent có thể tạo JSON thiết kế có cấu trúc, rồi biến nó thành cây trang, kiểm tra hợp lệ nó, và giải thích các lựa chọn của nó. Hình dạng trên màn hình giữ nguyên hình dạng trong dữ liệu.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Lỗi có cấu trúc, không phải ngoại lệ.`}),` `,(0,t.jsx)(n.code,{children:`validatePage(tree)`}),` trả về bộ thu thập mà `,(0,t.jsx)(n.code,{children:`.result()`}),` của nó cho ra `,(0,t.jsx)(n.code,{children:`{valid, errors}`}),`; `,(0,t.jsx)(n.code,{children:`renderPage`}),` / `,(0,t.jsx)(n.code,{children:`renderRoot`}),` render một danh sách `,(0,t.jsx)(n.code,{children:`Path=..., Message=...`}),` được đánh số khi cây không hợp lệ thay vì bỏ agent với một màn hình trống hoặc một stack trace. Kiểm tra hợp lệ bật theo mặc định ngoài production và có thể bật/tắt rõ ràng.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Runtime trỏ agent lại nguồn sự thật.`}),` Mỗi lần kiểm tra hợp lệ hoặc render ghi một thông điệp hướng dẫn chỉ dành cho phát triển trỏ tới từ vựng và hướng dẫn agent (cấu hình được qua `,(0,t.jsx)(n.code,{children:`configHxPageAiGuidance`}),`), nên agent có thể khám phá hợp đồng từ một trang thất bại thay vì tìm kiếm trên internet.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Từ vựng được kiểm thử, không phải mong ước.`}),` `,(0,t.jsx)(n.code,{children:`test/ai-spec.test.ts`}),` khẳng định rằng các bảng trường, trường dùng chung và nhóm DOM luôn đồng bộ với các node runtime, và mọi mẫu đều đúng định dạng. Tiêu chuẩn nghiệm thu tường minh: agent phải có thể dùng mọi node đúng cách, khám phá khả năng native, bố trí trang không cần thử-và-sai, và tuân theo quy trình giao hàng chỉ từ `,(0,t.jsx)(n.code,{children:`vocabulary.json`}),`.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`Liên kết hoạt động theo cùng hướng. `,(0,t.jsx)(n.code,{children:`$model`}),` và `,(0,t.jsx)(n.code,{children:`$field`}),` là các chuỗi mang đường dẫn vào một đối tượng thuần (`,(0,t.jsx)(n.code,{children:`order.customer`}),`, `,(0,t.jsx)(n.code,{children:`items.[0].quantity`}),`), nên agent có thể đọc và ghi cùng model bằng thao tác JSON thông thường, và mọi thành phần liên kết với một đường dẫn tự cập nhật. Từ vựng dùng chung trên `,(0,t.jsx)(n.code,{children:`@hxbl/components`}),`, `,(0,t.jsx)(n.code,{children:`@hxbl/data`}),` và `,(0,t.jsx)(n.code,{children:`@hxbl/page`}),` nghĩa là agent học quy tắc một lần và áp dụng chúng cho input, bảng, picker, container bố cục và overlay như nhau.`]}),`
`,(0,t.jsx)(n.p,{children:`Điều này không có nghĩa là các trang HX được "sinh bởi AI" hay agent thay thế lập trình viên. Nó có nghĩa là thư viện phơi bày một hợp đồng đọc được bằng máy, kiểm tra hợp lệ tất định và một tập nhỏ các nguyên thủy có thể kết hợp thay vì giấu hành vi sau các quy ước thành phần ngầm định. Điều đó cũng hữu ích cho con người đọc một mã nguồn xa lạ — cùng từ vựng giúp agent xây một trang đúng cũng chính là thứ làm cây trang dễ đọc với một đồng đội mới.`}),`
`,(0,t.jsx)(n.h2,{id:`styling-không-đấu-tranh`,children:`Styling không đấu tranh`}),`
`,(0,t.jsx)(n.p,{children:`React state không phải nơi duy nhất thư viện thành phần tạo ma sát. Styling là nơi còn lại.`}),`
`,(0,t.jsxs)(n.p,{children:[`HX không dùng CSS-in-JS. Các thành phần render DOM thuần và phơi bày bề mặt styling của chúng qua thuộc tính `,(0,t.jsx)(n.code,{children:`data-hx-*`}),`:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`button`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  data-hx-button`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  data-hx-color`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"danger"`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  data-hx-button-variant`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"solid"`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  data-hx-disabled`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`""`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  Delete`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`button`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})}),`
`,(0,t.jsx)(n.p,{children:`Các trạng thái như hover, focus, active, disabled và checked cũng là thuộc tính, nên CSS phản ứng với trạng thái một cách native — cùng một quy tắc bao phủ cả focus chuột lẫn focus bàn phím.`}),`
`,(0,t.jsx)(n.p,{children:`Hai quyết định nữa làm việc ghi đè trở nên nhàm chán:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Custom property cho slot.`}),` Mọi giá trị thị giác là một custom property `,(0,t.jsx)(n.code,{children:`--hx-*`}),`. Tạo kiểu lại thường có nghĩa là định nghĩa lại một token hoặc một slot (`,(0,t.jsx)(n.code,{children:`--hx-button-font-family`}),`, `,(0,t.jsx)(n.code,{children:`--hx-bg-color-this-default`}),`) thay vì đấu tranh với một chuỗi độ đặc hiệu.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Một cascade layer.`}),` Mọi stylesheet HX sống trong `,(0,t.jsx)(n.code,{children:`@layer hx`}),`. CSS ứng dụng không lớp luôn thắng bất kể độ đặc hiệu — không `,(0,t.jsx)(n.code,{children:`!important`}),`, không thủ thuật `,(0,t.jsx)(n.code,{children:`:where()`}),`, không cuộc đua vũ trang thời gian sinh mã.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`Thư viện cũng chỉ reset những gì nó sở hữu: `,(0,t.jsx)(n.code,{children:`box-sizing`}),` và `,(0,t.jsx)(n.code,{children:`position: relative`}),` được giới hạn trong `,(0,t.jsx)(n.code,{children:`[data-hx-root]`}),` / `,(0,t.jsx)(n.code,{children:`[data-hx-portal-root]`}),`, và reset `,(0,t.jsx)(n.code,{children:`html`}),` / `,(0,t.jsx)(n.code,{children:`body`}),` là chọn tham gia. Thả HX vào một ứng dụng hiện có không thể âm thầm thay đổi mô hình hộp của trang host.`]}),`
`,(0,t.jsxs)(n.p,{children:[`Các lựa chọn này là một phần của API. Nếu bạn thích prop `,(0,t.jsx)(n.code,{children:`sx`}),` và đối tượng style runtime, HX sẽ có vẻ thiên về quan điểm và cấp thấp. Nếu bạn thích CSS có thể dự đoán mà bạn đọc được trong devtools, nó sẽ là một sự nhẹ nhõm.`]}),`
`,(0,t.jsx)(n.h2,{id:`những-gì-có-trong-gói`,children:`Những gì có trong gói`}),`
`,(0,t.jsx)(n.p,{children:`Stack hiện phát hành ba gói:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`@hxbl/data`})}),` — mô hình reactive với sự kiện thay đổi được địa chỉ hóa bằng đường dẫn và không phụ thuộc runtime.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`@hxbl/components`})}),` — các thành phần React: input và input định dạng, checkbox và radio, select, picker ngày giờ đa lịch, nút và thanh hành động, nguyên thủy bố cục, panel, tab, bảng và phân trang, overlay (hộp thoại, ngăn kéo, alert, toast, popup), upload, tooltip, hook và tiện ích. Khoảng 35 thành phần, tất cả dùng cùng từ vựng prop, thuộc tính `,(0,t.jsx)(n.code,{children:`data-hx-*`}),` và cascade layer.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`@hxbl/page`})}),` — DSL trang, kiểm tra hợp lệ runtime, constructor overlay và bố cục, cộng từ vựng AI.`]}),`
`]}),`
`,(0,t.jsx)(n.p,{children:`Một vài tính năng đáng nhắc đặc biệt:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Picker ngày giờ đa lịch.`}),` Ngoài lịch Gregory, picker hỗ trợ các provider lịch như kỷ nguyên Nhật, Phật lịch, Trung Quốc, Do Thái, Ethiopic, Hồi giáo và Ba Tư, với đầu trang, tên tháng và cách xử lý kỷ nguyên theo từng lịch. Mỗi provider được bật rõ ràng, và điều hướng bàn phím cùng con trỏ chia sẻ một trạng thái nổi bật để chuột không bao giờ có đường tương tác mà bàn phím thiếu.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Bảng liên kết với model.`}),` Mảng hàng, định nghĩa cột và các ô liên kết qua cùng cơ chế `,(0,t.jsx)(n.code,{children:`$field`}),` như input. Chỉnh sửa một trường trong biểu mẫu và hiển thị nó ở panel hoặc bảng khác không cần mã đồng bộ hóa.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Design token có kiểu.`}),` Prop dùng hợp token (`,(0,t.jsx)(n.code,{children:`paddingX="md"`}),`, `,(0,t.jsx)(n.code,{children:`color="primary"`}),`, `,(0,t.jsx)(n.code,{children:`borderRadius="md"`}),`) ánh xạ 1:1 tới CSS custom property. Giá trị pixel ad-hoc đi qua `,(0,t.jsx)(n.code,{children:`style`}),`, không qua API token.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Kênh sự kiện có phạm vi provider.`}),` Popup, select, picker, upload và actions giao tiếp nội bộ qua event emitter có phạm vi thay vì đưa state lên một provider gốc.`]}),`
`]}),`
`,(0,t.jsx)(n.h2,{id:`các-đánh-đổi`,children:`Các đánh đổi`}),`
`,(0,t.jsx)(n.p,{children:`HX không phải bản thay thế thả vào cho một thư viện thành phần có điều khiển, và nó không cố gắng trở thành. Tiếp nhận nó nghĩa là tiếp nhận các quan điểm của nó:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Model mang quan điểm.`}),` HX phát hành lớp dữ liệu và phong cách liên kết của riêng nó. Nếu ứng dụng của bạn đã có một vùng chứa state bạn yêu thích, HX không cắm vào nó như một thư viện biểu mẫu sẽ làm.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Model sống ngoài vòng render của React.`}),` Thay đổi model không tự render lại cây; các thành phần đăng ký theo dõi đường dẫn rõ ràng. Đây là thứ làm cập nhật có mục tiêu và logic dễ test, nhưng nó là một mô hình mental khác với `,(0,t.jsx)(n.code,{children:`useState`}),`.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`CSS là một phần của API.`}),` Tạo kiểu lại nghĩa là viết CSS dựa trên thuộc tính được tài liệu hóa và custom property. Không có prop styling JavaScript để dự phòng.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Hệ sinh thái còn trẻ.`}),` HX ở phiên bản 0.1.x. Bề mặt thành phần đáng kể, nhưng cộng đồng và tích hợp bên thứ ba vẫn đang hình thành.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Nó là một stack đầy đủ, không phải gói widget.`}),` Bốn ý tưởng hữu ích hơn khi đi cùng nhau so với tách riêng. Nếu bạn chỉ cần một nút, một hệ sinh thái lớn hơn có thể là lựa chọn tốt hơn.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`Giấy phép cũng đáng đọc trước khi tiếp nhận: sử dụng phi thương mại được cấp phép theo điều khoản MIT, trong khi sử dụng thương mại yêu cầu đăng ký và chứng nhận miễn phí cho từng dự án. Đăng ký thương mại miễn phí; xem `,(0,t.jsx)(n.code,{children:`LICENSE`}),` của kho để biết điều khoản chính xác.`]}),`
`,(0,t.jsx)(n.h2,{id:`dành-cho-ai`,children:`Dành cho ai?`}),`
`,(0,t.jsx)(n.p,{children:`HX được xây cho các nhóm viết ứng dụng nội bộ nặng dữ liệu bằng React: quản lý đơn hàng, biểu mẫu hậu trường, bảng có thể cấu hình, quy trình nhiều bước, và các trang kết hợp model, kiểm tra hợp lệ, hành động và overlay. Nó cũng là một thử nghiệm về việc một thư viện thành phần trông thế nào khi lớp dữ liệu, hợp đồng liên kết và mô tả trang được thiết kế cùng nhau thay vì gắn thêm vào ba thư viện riêng biệt.`}),`
`,(0,t.jsx)(n.p,{children:`Nó cũng dành cho các nhóm nơi nhà thiết kế, chuyên viên phân tích nghiệp vụ và lập trình viên phải làm việc trên cùng một trang doanh nghiệp: cây trang dễ đọc với cả ba, và lập trình viên có thể làm sâu thêm điều BA hoặc nhà thiết kế đã mô tả thay vì bắt đầu lại từ một ảnh chụp màn hình.`}),`
`,(0,t.jsxs)(n.p,{children:[`Nếu bạn đã từng sao chép một bản ghi vào React state chỉ để một biểu mẫu có thể chỉnh sửa nó, viết một `,(0,t.jsx)(n.code,{children:`useEffect`}),` để vô hiệu hóa một nút dựa trên một trường, hoặc đấu tranh với `,(0,t.jsx)(n.code,{children:`!important`}),` để tạo kiểu lại một thành phần bên thứ ba, HX đáng để xem qua.`]}),`
`,(0,t.jsx)(n.h2,{id:`liên-kết`,children:`Liên kết`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Trang đích:`}),` `,(0,t.jsx)(n.a,{href:`https://hxbl.vercel.app/`,children:`https://hxbl.vercel.app/`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Tài liệu:`}),` `,(0,t.jsx)(n.a,{href:`https://botlikes456.github.io/hx/`,children:`https://botlikes456.github.io/hx/`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Storybook (thành phần):`}),` `,(0,t.jsx)(n.a,{href:`https://hxbl-storybook.vercel.app/components/`,children:`https://hxbl-storybook.vercel.app/components/`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Storybook (DSL trang):`}),` `,(0,t.jsx)(n.a,{href:`https://hxbl-storybook.vercel.app/page/`,children:`https://hxbl-storybook.vercel.app/page/`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`GitHub:`}),` `,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx`,children:`https://github.com/botlikes456/hx`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`npm:`}),` `,(0,t.jsx)(n.a,{href:`https://www.npmjs.com/package/@hxbl/data`,children:(0,t.jsx)(n.code,{children:`@hxbl/data`})}),` · `,(0,t.jsx)(n.a,{href:`https://www.npmjs.com/package/@hxbl/components`,children:(0,t.jsx)(n.code,{children:`@hxbl/components`})}),` · `,(0,t.jsx)(n.a,{href:`https://www.npmjs.com/package/@hxbl/page`,children:(0,t.jsx)(n.code,{children:`@hxbl/page`})})]}),`
`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsx)(n.code,{children:(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`npm`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` install`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` @hxbl/components`})]})})})})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}export{a as default,n as frontmatter,r as source};