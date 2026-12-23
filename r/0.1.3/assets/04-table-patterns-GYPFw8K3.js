import{t as e}from"./index-CXtlMkcC.js";var t=e(),n=void 0,r=`## Tiêu đề nhiều hàng

Tiêu đề gộp qua \`rows\` / \`cols\`; các ô ở hàng tiêu đề sau khai báo \`row\` bắt đầu của chúng. Lưới gộp chúng thành tiêu đề cột nhóm.

<Demo id="multiheader"/>

## Hàng lồng nhau

Thêm một ô \`{nested: true}\` biến mỗi hàng dữ liệu thành hàng có thể mở rộng. Khi bật \`rowIndex\`, toán tử +/− dùng chung cột chỉ số hàng.

<Demo id="nested"/>

## Hàng nhóm

Hàm \`columns\` có thể thêm ô nhóm dưới các hàng cụ thể: ô chuẩn theo lưới cột, ô \`fullLine\` chiếm toàn bộ chiều rộng.

<Demo id="groups"/>

## Phân trang

\`pagination\` nối một thanh phân trang vào footer của bảng. Việc cắt lát diễn ra trong thân bảng; \`renderPrepare\` trả về toàn bộ các hàng (đã lọc) và sửa tổng số trên đối tượng criteria tại chỗ.

<Demo id="pagination"/>

## Nút footer dựng sẵn

\`buttons\` chọn vào các hành động footer dựng sẵn — chúng render dưới dạng thanh nút và tác động trực tiếp lên model đã liên kết: \`addInlineRow\` (thêm một hàng, tùy chọn từ một factory), \`removeSelectedRows\` (hàng đợi xóa được lấp đầy bởi các checkbox hàng), \`removeRenderedRows\` (trang hiện tại) và \`removeAllRows\`. \`custom\` chèn nội dung bổ sung bên cạnh chúng.

<Demo id="add-remove"/>

## Cuộn ngang

Với các cột đầu cố định, lưới cuộn ngang trong khi các cột đầu vẫn được ghim. Một ô nhóm full-line chiếm chiều rộng vùng cuộn và vẫn được ghim ở mép đầu nội tuyến, nên nhãn vẫn hiển thị trong khi nội dung cuộn bên dưới nó.

<Demo id="horizontal-scroll"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`tiêu-đề-nhiều-hàng`,children:`Tiêu đề nhiều hàng`}),`
`,(0,t.jsxs)(n.p,{children:[`Tiêu đề gộp qua `,(0,t.jsx)(n.code,{children:`rows`}),` / `,(0,t.jsx)(n.code,{children:`cols`}),`; các ô ở hàng tiêu đề sau khai báo `,(0,t.jsx)(n.code,{children:`row`}),` bắt đầu của chúng. Lưới gộp chúng thành tiêu đề cột nhóm.`]}),`
`,(0,t.jsx)(r,{id:`multiheader`}),`
`,(0,t.jsx)(n.h2,{id:`hàng-lồng-nhau`,children:`Hàng lồng nhau`}),`
`,(0,t.jsxs)(n.p,{children:[`Thêm một ô `,(0,t.jsx)(n.code,{children:`{nested: true}`}),` biến mỗi hàng dữ liệu thành hàng có thể mở rộng. Khi bật `,(0,t.jsx)(n.code,{children:`rowIndex`}),`, toán tử +/− dùng chung cột chỉ số hàng.`]}),`
`,(0,t.jsx)(r,{id:`nested`}),`
`,(0,t.jsx)(n.h2,{id:`hàng-nhóm`,children:`Hàng nhóm`}),`
`,(0,t.jsxs)(n.p,{children:[`Hàm `,(0,t.jsx)(n.code,{children:`columns`}),` có thể thêm ô nhóm dưới các hàng cụ thể: ô chuẩn theo lưới cột, ô `,(0,t.jsx)(n.code,{children:`fullLine`}),` chiếm toàn bộ chiều rộng.`]}),`
`,(0,t.jsx)(r,{id:`groups`}),`
`,(0,t.jsx)(n.h2,{id:`phân-trang`,children:`Phân trang`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`pagination`}),` nối một thanh phân trang vào footer của bảng. Việc cắt lát diễn ra trong thân bảng; `,(0,t.jsx)(n.code,{children:`renderPrepare`}),` trả về toàn bộ các hàng (đã lọc) và sửa tổng số trên đối tượng criteria tại chỗ.`]}),`
`,(0,t.jsx)(r,{id:`pagination`}),`
`,(0,t.jsx)(n.h2,{id:`nút-footer-dựng-sẵn`,children:`Nút footer dựng sẵn`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`buttons`}),` chọn vào các hành động footer dựng sẵn — chúng render dưới dạng thanh nút và tác động trực tiếp lên model đã liên kết: `,(0,t.jsx)(n.code,{children:`addInlineRow`}),` (thêm một hàng, tùy chọn từ một factory), `,(0,t.jsx)(n.code,{children:`removeSelectedRows`}),` (hàng đợi xóa được lấp đầy bởi các checkbox hàng), `,(0,t.jsx)(n.code,{children:`removeRenderedRows`}),` (trang hiện tại) và `,(0,t.jsx)(n.code,{children:`removeAllRows`}),`. `,(0,t.jsx)(n.code,{children:`custom`}),` chèn nội dung bổ sung bên cạnh chúng.`]}),`
`,(0,t.jsx)(r,{id:`add-remove`}),`
`,(0,t.jsx)(n.h2,{id:`cuộn-ngang`,children:`Cuộn ngang`}),`
`,(0,t.jsx)(n.p,{children:`Với các cột đầu cố định, lưới cuộn ngang trong khi các cột đầu vẫn được ghim. Một ô nhóm full-line chiếm chiều rộng vùng cuộn và vẫn được ghim ở mép đầu nội tuyến, nên nhãn vẫn hiển thị trong khi nội dung cuộn bên dưới nó.`}),`
`,(0,t.jsx)(r,{id:`horizontal-scroll`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};