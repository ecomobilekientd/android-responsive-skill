# Khuôn plan responsive cho một app mới

Dùng file này khi bắt đầu một đợt responsive cho một app: copy khuôn, điền từng mục, giao designer duyệt. Bắt đầu bằng hai danh sách câu hỏi (hỏi designer và hỏi dev) vì câu trả lời quyết định phạm vi. Mỗi mục sau có 2 đến 4 dòng hướng dẫn điền, khuôn bảng rỗng và một dòng ví dụ đã ẩn danh (ví dụ lấy từ một app ghi âm và ghi chú, "app mẫu").

Không chép số của dòng ví dụ vào hiện trạng của app mới: mọi dòng ví dụ bắt đầu bằng "VD (app mẫu):" và chỉ để minh hoạ cách viết. Ô chưa đo thì ghi "chưa có dữ liệu".

Bản nháp gửi cổng 1 bắt buộc có các mục: định nghĩa xong (1), hiện trạng (3), khung (4), bảng khoảng cách theo tiêu chí (9), bố cục theo màn (6), cần designer chốt (10), cần hỏi dev (11), chưa rõ (13). Các mục token (5), chuyển động (7), input chi tiết (8) và giai đoạn (12) có thể để dàn ý ở bản nháp.

Nguyên tắc khi điền: mỗi con số hoặc luật thuộc một trong ba lớp, ghi ngay tại chỗ. **Google** (kèm nguồn, xem `references/google-criteria.md`), **Đã đo** (điều kiện đo, ngày), **Mặc định, designer chốt lại**. Chỗ nào chưa có dữ liệu thì ghi "chưa có dữ liệu", không đoán.

## Mục lục

0. Câu hỏi đầu tiên: hỏi designer, hỏi dev
1. Định nghĩa "xong"
2. Mốc thời hạn và thứ tự
3. Hiện trạng
4. Nguyên tắc và khung
5. Token
6. Bố cục theo màn
7. Chuyển động
8. Input
9. Bảng khoảng cách theo tiêu chí
10. Cần designer chốt
11. Cần hỏi dev
12. Giai đoạn
13. Chưa rõ
14. Không làm

## 0. Câu hỏi đầu tiên

### 0.1 Hỏi designer (trước khi dựng bất cứ thứ gì)

Mỗi câu kèm khuyến nghị của skill (lớp mặc định) để designer chỉ cần đồng ý hoặc đổi. Hỏi một lượt, ghi câu trả lời vào mục 10.

| # | Câu hỏi | Khuyến nghị | Vì sao quan trọng |
|---|---|---|---|
| 1 | Điện thoại có xoay ngang không | Hỏi, không đoán. Nếu mở: mọi màn cần đáp án cửa sổ thấp | Quyết định khối lượng lớn nhất. Bài test xoay của Tier 3 chạy trên thiết bị smallest width từ 600, bản tra không có câu nào bắt điện thoại phải xoay; mở xoay cho điện thoại là lựa chọn cao hơn mức Google đòi |
| 2 | Danh sách và chi tiết: hai pane hay một pane giới hạn bề rộng | Hai pane từ Expanded nếu app có cặp danh sách và chi tiết | Hai pane thêm bảng ca hành vi phải trả lời (xem `references/layout-patterns.md` mục 5). Một pane rẻ hơn nhưng khó thuyết phục là "tối ưu" (phán đoán của plan, không phải câu của Google) |
| 3 | Sidebar hoặc drawer cố định từ mốc nào | Cột cố định từ Large (1200), kiểu cũ ở dưới mốc | Gần ý "panel điều hướng mở rộng" của Tier 2. Mốc là phán đoán, dò trên khung |
| 4 | Sheet và thẻ nổi ở Medium trở lên: bám đáy hay nổi giữa | Giới hạn bề rộng cho tất cả; chọn vị trí một lần cho cả họ sheet | Google đòi sheet không rộng hết cửa sổ, modal không phủ cả màn |
| 5 | Onboarding và paywall ở Expanded: hai cột hay một cột giữa | Hai cột từ Expanded và ở cửa sổ thấp; một cột giữa ở Medium | Hero không bị kéo giãn, nút chính và giá luôn thấy không cần cuộn |
| 6 | `Esc` khi đang sửa nội dung | Mặc định, designer chốt lại: chưa đổi gì thì thoát; đã đổi thì hỏi bỏ thay đổi (xem `references/input-layer.md` mục 5) | Google mô tả Esc là huỷ sửa không lưu; luật Back của app có thể khác |
| 7 | Zoom nội dung bằng Ctrl và cuộn, chụm trackpad: áp cho màn nào | Chỉ màn đọc nội dung | `Content_Zoom` là tiêu chí Tier 2; bước và giới hạn dò trên khung |
| 8 | Pane chi tiết khi chưa chọn mục nào | Empty state, không tự mở mục mới nhất | Tự mở có thể đánh dấu đã đọc ngoài ý người dùng |
| 9 | Menu ngữ cảnh: bản chạm và bản chuột phải | Giữ bottom sheet ở Compact, thêm menu nổi cạnh phần tử cho chuột phải và Medium trở lên | `Context_Menus` đòi chuột phải |
| 10 | Làm chuyển động lúc xoay và gập không; làm cho màn nào | Hỏi. Google không có tiêu chí nào về việc này | Mỗi màn có chuyển động riêng thêm một lượt dò trên máy thật |
| 11 | Thư viện `material3-adaptive` hay tự dựng | Hỏi dev trước (mục 0.2) | Đánh đổi ở `references/layout-patterns.md` mục 6 |
| 12 | Có dựng Dark cho bản responsive không | Hỏi. Dựng một chế độ trước rồi nhân sau rẻ hơn | Số khung nhân đôi |

### 0.2 Hỏi dev (không chặn nhánh thiết kế, chặn nhánh port)

1. Bản phát hành đang `targetSdk` bao nhiêu; manifest có khoá hướng hoặc `resizeableActivity="false"` không; có bật cờ opt-out tạm `PROPERTY_COMPAT_ALLOW_RESTRICTED_RESIZABILITY` không (bật thì app chạy compatibility mode và trượt `Config_Changes`).
2. State giữ bằng gì khi Activity dựng lại (ViewModel, `SavedStateHandle`): vị trí cuộn, mục đang mở, chữ đang sửa, vị trí phát. Bản phát hành có tự xử lý `configChanges` không; nếu không thì Activity dựng lại mỗi lần xoay, và chuyển động lúc xoay chỉ làm được khi Activity không dựng lại.
3. Nếu app dùng mic hoặc camera: giữ hay nhả khi app mất focus trong multi-window, và UI nhận tín hiệu "bị ngắt" từ đâu.
4. Hạn chế nền của API mới (foreground service, audio nền) ảnh hưởng gì tới service đang có.
5. Quảng cáo đặt ở đâu khi màn chính thành hai pane (nếu app có quảng cáo).
6. Thư viện `material3-adaptive` hay tự dựng: `compileSdk` và Compose hiện tại có đủ cho thư viện không.
7. Danh sách `configChanges` có `keyboard` và `navigation` chưa; cắm hay rút bàn phím ngoài có dựng lại Activity không.

## 1. Định nghĩa "xong"

Viết 2 đến 4 dòng: số tiêu chí Tier 3 và Tier 2 áp dụng (trừ dòng không áp dụng, có lý do ở mục 9) và bài test `T-…` tương ứng, chạy trên bộ emulator tham chiếu của Google. Thêm điều kiện riêng của app nếu có và nói rõ nó cao hơn mức Google đòi. Ghi việc "core app quality" (nhất là phần User experience) nếu plan không soát: Trang Tier 3 của Google ghi đó là điều kiện đi trước.

Khuôn:

> Xong khi: [số] tiêu chí Tier 3 và [số] tiêu chí Tier 2 (trừ [các dòng không áp dụng]) qua bài test `T-…` trên bộ emulator tham chiếu. Điều kiện riêng của app, ngoài mức Google: [ví dụ].

VD (app mẫu): "Xong khi 10 tiêu chí Tier 3 và 12 tiêu chí Tier 2 (trừ các dòng ghi không áp dụng ở mục 9) qua bài test `T-…` tương ứng. Điều kiện riêng của app, ngoài mức Google đòi: mọi màn xoay được trên điện thoại mà không tràn, không mất state."

Lưu ý: "Tier 2 gồm cả Tier 3" là suy luận từ cấu trúc trang tổng quan của Google, không phải câu của Google. Ghi như vậy.

## 2. Mốc thời hạn và thứ tự

Lấy mốc từ Google, ghi ngày tra. Rút ra hệ quả cho app: target API hiện tại, app có khoá hướng không. Thứ tự luôn là Tier 3 trước (không vỡ), rồi bố cục Tier 2, rồi lớp input. Số liệu dưới đây lấy ngày tra 17/12/2026; phải tra lại trước khi dùng cho app khác (xem `references/google-criteria.md`).

| Mốc | Nội dung | Hệ quả cho app |
|---|---|---|
| | | |

VD (app mẫu): `04/2027 | App phải đạt tối thiểu Tier 3 "for foldables", nếu không thì không publish hay cập nhật được | Tier 3 là hạn cứng, làm trước`. Các mốc khác đã có trong nguồn: 31/08/2026 (target API 36, khoá hướng bị bỏ qua từ smallest width 600), 11/2026 (huy hiệu Large Screen), 08/2027 (target API 37, không còn cờ opt-out).

Việc cần ghi thêm: nếu luồng của designer là thiết kế rồi mới port, nhánh port đẩy ra sau và có thể chạm hạn cứng. Ghi hai cách giữ hạn (đặt mốc ngày cho nhánh thiết kế, hoặc cho phần Tier 3 đi trước) và để designer chọn.

## 3. Hiện trạng

Quét repo và đo bản chạy được, một dòng một hạng mục. Cột "Nguồn" bắt buộc: tên tệp hoặc "đo trên emulator API [số], [ngày]". Số ước từ ảnh phải ghi "ước từ ảnh" và không dùng để chốt. Không viết hiện trạng từ trí nhớ.

| Hạng mục | Hiện có | Nguồn |
|---|---|---|
| Khoá hướng, `resizeableActivity` | | manifest |
| `configChanges` | | manifest |
| `compileSdk`, `targetSdk`, `minSdk`, phiên bản Compose | | build file |
| Hạ tầng adaptive (`WindowSizeClass`, `material3-adaptive`, `androidx.window`) | | `rg` |
| Chỗ đo theo màn hình (`screenWidthDp`, `screenHeightDp`) | | `rg` |
| Hero, nền vẽ trên canvas cố định | | |
| Sidebar, drawer | | |
| Sheet (có đặt `sheetMaxWidth` không) | | |
| Giữ state (ViewModel, `rememberSaveable`) | | `rg` |
| Bàn phím, chuột (`focusable`, `onKeyEvent`, `hoverable`) | | `rg` và đo |
| Token bố cục có sẵn | | file token |
| Preview và test ảnh chụp | | `rg` |
| Insets cạnh bên (`displayCutout`, `safeDrawing`, `navigationBarsPadding`) | | `rg` và đo |

VD (app mẫu): `Sidebar Home | Tự dựng kiểu đẩy, rộng cố định 330 dp. Đã đo: Home bị đẩy mà giữ nguyên bề rộng nên phần bên phải cắt khỏi màn ở sáu khung PL, F1, F4, T10, D, T8d | tệp màn, đo emulator API 34`.

Dưới bảng, viết 2 đến 3 câu nêu điểm thuận lợi (ví dụ không khoá hướng nên không bị letterbox) và điểm yếu, và xếp mức nặng theo số đo: thường cửa sổ thấp vỡ nặng nhất, cửa sổ rộng phần lớn là giãn và trống. Việc đo từng màn ở từng khung và các giới hạn đo: xem `references/frames-and-insets.md`.

## 4. Nguyên tắc và khung

Chép sáu nguyên tắc từ `references/layout-patterns.md` mục 1, không viết lại. Ở mục này chỉ điền: bộ khung của app (bảng mã P, H, S, PL, T8d, F1, F4, T10, D theo `references/frames-and-insets.md`), khung nào vẽ, khung nào chỉ soát bằng ảnh, và bảng "cả cửa sổ và dùng được sau insets" cho từng khung.

| Khung | dp | Lớp | Vai trò | Dùng được sau insets (đo) |
|---|---|---|---|---|
| | | | Vẽ / chỉ soát ảnh | |

VD (app mẫu): `S | 800 × 360 | Medium × Compact | Vẽ cho mọi màn | 755 × 308 (thanh trạng thái 28, thanh cử chỉ 24, dải tai thỏ trái 45; đo emulator API 34)`.

Ghi quy ước preview: mỗi state có preview Light và Dark ở bề rộng điện thoại; mỗi màn thêm một bộ nhiều cỡ cho state chính.

## 5. Token

Liệt kê token cần thêm, giá trị, lớp. Số của Google thì cố định; số khác ghi "dò trên khung" hoặc "mặc định, designer chốt lại". Khuôn bảng và bộ token gợi ý ở `references/layout-patterns.md` mục 2. Cần ghi thêm: nơi sinh token (không sửa tay file sinh), và token nào trùng tên gần giống token đang có.

| Token | Giá trị | Lớp | Ghi chú |
|---|---|---|---|
| | | | |

VD (app mẫu): `layout/breakpoint/height-compact | 480 | Google | Khác token 700 đang có (ngưỡng riêng của một màn); đổi tên một trong hai`.

## 6. Bố cục theo màn

Một dòng một màn, bốn cột Medium, Expanded, Large trở lên, Cửa sổ thấp (cột cuối áp cho mọi bề rộng khi cao dưới 480). Bắt đầu từ bảng theo loại màn ở `references/layout-patterns.md` mục 3, thay loại màn bằng tên route thật của app. Đánh dấu cả bảng "đề xuất để dựng khung, chưa chốt". Thêm một bảng "Đo bản hiện tại → hệ quả cho khung" sau đó (mỗi màn một dòng: đo gì, nghĩa là gì cho thiết kế), vì số đo là bằng chứng cho bố cục.

| Màn (tên route) | Medium | Expanded | Large trở lên | Cửa sổ thấp |
|---|---|---|---|---|
| | | | | |

VD (app mẫu): `Màn ghi âm toàn màn hình | Phủ cửa sổ, cụm ba nút trong khung giữa tối đa 400 | Như Medium | Như Medium | Đồng hồ và nhãn trái, ba nút phải (đã đo: ở 800 × 360 nút chính chồng lên ngày giờ)`.

Nếu chọn hai pane: thêm bảng ca hành vi của `references/layout-patterns.md` mục 5 và trả lời từng dòng. Thêm ghi chú bàn phím, insets cạnh bên, xoay giữa chừng theo mục 4 của file đó.

## 7. Chuyển động

Chỉ điền nếu designer chọn làm (mục 0.1, câu 10). Google không có tiêu chí nào về chuyển động lúc xoay; đây là phần app làm thêm, ghi vậy. Hai lớp: hoạt ảnh xoay của hệ thống (app chỉ chọn kiểu qua `WindowManager.LayoutParams.rotationAnimation`, không đổi thời lượng) và chuyển động bố cục trong app (phần tử đi từ chỗ cũ sang mới). Rủi ro: hai lớp chồng nhau, lớp hệ thống có thể che lớp của app. Thử trên máy thật, vẽ sau.

| Màn | Thứ nên đi liền mạch khi xoay hoặc đổi cỡ | Mức dàn dựng |
|---|---|---|
| | | Chỉ đổi cỡ mượt / Chuyển động riêng |

VD (app mẫu): `Màn ghi âm toàn màn hình | Shader không chớp, không khởi động lại; timer và nhãn trượt sang trái, cụm nút trượt sang phải; timer không nhảy số | Chuyển động riêng`.

Mặc định, designer chốt lại: tên token chuyển động theo hành động trước, rồi biến, tên theo chỗ dùng chỉ là mapping. Tôn trọng cài đặt tắt hoạt ảnh của máy (`ANIMATOR_DURATION_SCALE`). Xoay xong phải bấm được ngay, không chờ hoạt ảnh. Có shader (AGSL) thì dựng luôn state fallback cho Android thấp hơn 13. Tên các kiểu `rotationAnimation` và điều kiện hiệu lực: tra lại nguồn, đừng viết từ trí nhớ. Các API đưa phần tử trượt giữa hai bố cục (`SharedTransitionLayout` là experimental ở nhiều bản Compose) cần kiểm phiên bản Compose của app.

## 8. Input

Component tự dựng không có focus và hover sẵn như component Material. Mục này liệt kê việc, thường là khối thiết kế lớn nhất ngoài bố cục, cần một khung riêng. Điền cột "Chạm tới" bằng component thật của app.

| Việc | Đề xuất | Chạm tới |
|---|---|---|
| Vòng focus | Một kiểu chung, thấy rõ ở Light, Dark và trên nền shader | |
| Hover | Một lớp phủ chung cho mọi thứ bấm được | |
| Thứ tự Tab, phím mũi tên | Mỗi màn một thứ tự: header, nội dung, cụm điều khiển. Mũi tên đi trong list; Enter hoặc Space kích hoạt | |
| Phím tắt chuẩn | Chọn hết, cắt, chép, dán; `Ctrl+Z`, `Ctrl+Y` nối vào Undo/Redo nếu có | |
| Phát lại | `Space` phát hoặc dừng khi không có ô nhập đang focus; mũi tên trái phải để tua | |
| `Esc` | Đóng sheet, dialog, menu, sidebar; bỏ focus bàn phím; bỏ chọn tất cả; ở tìm kiếm xoá chữ rồi thoát; ở màn sửa: chưa đổi gì thì thoát, đã đổi thì hỏi bỏ thay đổi (mặc định, designer chốt lại; `references/input-layer.md` mục 5) | |
| Chuột phải | Mở cùng menu với giữ lâu | |
| Zoom nội dung | `Ctrl` + cuộn và chụm trackpad đổi cỡ chữ đọc | |
| Vùng bấm 48 | Soát lại ở bố cục mới | |
| Chuột không vuốt được | Pager, hàng chip cuộn ngang, mở sidebar bằng kéo: cần nút thay thế | |

Đã đo ở app mẫu (emulator API 34, phím gửi qua `adb input keyevent`, chưa thử bàn phím thật): `Esc` không rơi về Back, app không phản ứng; `Tab` ba lần thì focus ra taskbar hệ thống, không thấy vòng focus trong app. Phím qua adb có thể đi đường khác với phím cứng, nên chưa kết luận chắc. Mỗi hành vi `Esc` trong bảng phải tự nối; thử bằng bàn phím thật trước khi kết luận.

## 9. Bảng khoảng cách theo tiêu chí

Một dòng một tiêu chí Tier 3 và Tier 2 áp dụng. Tên tiêu chí và mã test `T-…` lấy từ `references/google-criteria.md`. Dòng không áp dụng thì ghi lý do (ví dụ app không dùng camera thì `Camera_Preview` không áp dụng; `Keyboard_Send` không áp dụng cho app không phải app giao tiếp, và ghi đó là cách đọc của plan, Google không nói rõ cho loại app đó).

Cột "Ai": **Designer** (thiết kế khung), **UI** (port giao diện), **Dev** (lõi app, state thật). Cột "Test": mã `T-…`. Cột "Khoảng cách hiện tại" bám số đo mục 3, không viết từ trí nhớ.

### 9.1 Tier 3

| Tiêu chí | Yêu cầu (tóm) | Khoảng cách hiện tại | Ai | Test |
|---|---|---|---|---|
| | | | | |

### 9.2 Tier 2

| Tiêu chí | Yêu cầu (tóm) | Khoảng cách hiện tại | Ai | Test |
|---|---|---|---|---|
| | | | | |

VD (app mẫu) Tier 2: `Keyboard_Exit | Esc đóng modal, dialog, menu; xoá chữ hoặc thoát tìm kiếm; bỏ focus bàn phím; bỏ chọn tất cả; huỷ đổi tên hoặc sửa mà không lưu | Chưa có gì. Đo (adb, chưa xác nhận bằng bàn phím thật): Esc không làm gì ở năm chỗ thử | Designer, UI | T-Keyboard_Exit`.

VD (app mẫu) Tier 3: `Config_Changes | Lấp đầy cửa sổ, không letterbox, giữ state khi xoay, gập, đổi cỡ | Không khoá nên không letterbox; bố cục chưa hợp cửa sổ rộng và cửa sổ thấp (đã đo: phần tử chồng nhau ở bốn màn ở khung 800 × 360). State dựa vào việc Activity không dựng lại | Designer, UI; Dev cho state app thật | T-Config_Orientation, T-Config_State`.

## 10. Cần designer chốt

Mỗi điểm một dòng: câu hỏi, khuyến nghị, lý do và đánh đổi. Điểm designer đã chốt thì ghi "chốt hướng, ngày", không ghi "chốt UI": chọn hướng không có nghĩa là số và bố cục của từng màn đã chốt. Bắt đầu từ bảng 0.1.

| # | Câu hỏi | Khuyến nghị | Lý do, đánh đổi |
|---|---|---|---|
| | | | |

VD (app mẫu): `Điện thoại nằm ngang rộng từ 840 (ví dụ 914 × 411): hai pane hay một | Một pane khi cao dưới 480. Hai pane chỉ khi rộng từ 840 và cao từ 480 | Đã đo: phần dùng được 862 × 359; pane chi tiết không chứa nổi top bar, tab và player. Đây là phán đoán của plan, designer chốt lại`.

## 11. Cần hỏi dev

Chép danh sách ở mục 0.2, thêm câu riêng của app. Cột "Chặn gì": nhánh port, hay một quyết định thiết kế.

| # | Câu hỏi | Chặn gì |
|---|---|---|
| | | |

VD (app mẫu): `Bản phát hành có tự xử lý configChanges như bản demo không | Chặn chuyển động lúc xoay (chỉ làm được khi Activity không dựng lại) và cách giữ state`.

## 12. Giai đoạn

Hai nhánh: **thiết kế** (kết thúc ở bản bàn giao thiết kế, thường là file Figma) và **port** (chỉ bắt đầu khi designer duyệt bản thiết kế). Mỗi bước có cột "Xong khi" kiểm được. Mỗi màn một phiên; số phiên là ước lượng. Lô lớn thì chia theo section, mỗi lô có điểm dừng; một lô ghi, một lô khác soát. Khuôn nên dựng một mẫu, duyệt, rồi mới chạy song song (xem `references/pitfalls.md` nhóm 4).

### 12.1 Nhánh thiết kế

| Bước | Việc | Đầu ra | Xong khi |
|---|---|---|---|
| Đo bản hiện tại | Không sửa code. Chụp mọi màn ở các khung mục 4, đo bề rộng thật của sheet, kiểm Esc, bàn phím nằm ngang, insets cạnh bên | Bảng lỗi theo màn và khung, ảnh mốc | Đủ để dựng khung |
| Số dùng chung | Dò token mục 5 | Khung số chung | Designer chốt |
| Cửa sổ thấp và điện thoại nằm ngang | Mọi màn ở khung S; state gõ chữ khi bàn phím mở | Các khung | Designer chốt |
| Cửa sổ rộng | Hai pane, hero, paywall, thẻ nổi ở khung Medium, Expanded, Large | Các khung | Designer chốt |
| Chuyển động | Nếu chọn làm | Ghi chú chuyển động và token | Designer chốt |
| Input | Trạng thái focus, hover, bảng phím | Khung component và bảng phím | Designer chốt |
| Soát cuối | Đối chiếu từng khung với bản đã chốt, ghi chú cho dev bằng từ vựng Compose | Bản bàn giao | Designer xác nhận ổn định |

### 12.2 Nhánh port

| Bước | Việc | Xong khi |
|---|---|---|
| Nền | Token, hàm đọc lớp cửa sổ, annotation preview nhiều cỡ, chọn thư viện | Kiểm token qua, preview nhiều cỡ chạy |
| Tier 3: không vỡ, xoay được | Thay chỗ đo theo màn hình bằng đo theo khung chứa; đệm insets bốn cạnh; giới hạn bề rộng; đặt trần hero; bố cục cửa sổ thấp | Test `T-Config_*`, `T-Multi-Window_*`, `T-Keyboard_Input`, `T-Mouse_*`, `T-Stylus_*` đạt |
| Tier 2: bố cục | Mỗi màn một phiên | `T-Layout_Flow`, `T-Touch_Targets` đạt |
| Tier 2: input | Focus và hover vào lớp component trước, rồi bảng phím từng màn | `T-Drawable_Focus`, `T-Keyboard_*`, `T-Context_Menus`, `T-Content_Zoom`, `T-Hover_States` đạt |
| Nghiệm thu | Tra lại tiêu chí Google (có thể đã đổi); chạy đủ bộ test mục 9; ảnh store | Mọi dòng áp dụng đạt |

## 13. Chưa rõ

Liệt kê, đánh số, mỗi điểm một câu nêu cái chưa biết và ai trả lời được. Những điểm gần như app nào cũng gặp: tiêu chí Google đổi theo đợt (tra lại trước nghiệm thu); lớp cửa sổ tính theo cả cửa sổ hay theo phần dùng được sau insets; thứ tự ưu tiên giữa lớp bề rộng và lớp chiều cao ở tổ hợp rộng Expanded, cao Compact (Google không nêu); ngưỡng bỏ qua khoá hướng là "từ 600" hay "trên 600" (hai trang Google ghi khác nhau); giữ mic khi mất focus có đạt test không (nếu có ghi âm); dialog và thẻ nổi tự dựng có đạt ý "component Material mới nhất" của `UI_Secondary_Elements` không; mọi số đo mới chỉ có ở emulator, chưa có máy thật.

VD (app mẫu): `Taskbar 60 dp ở sáu khung rộng là của emulator tablet dùng để đo; thiết bị tham chiếu của Google có thể cho phần dùng được khác`.

## 14. Không làm

Ghi rõ ngoài phạm vi để khỏi mở rộng ngầm. Mặc định: Tier 1 (tư thế gập, kéo thả, nhiều cửa sổ cùng lúc, đổi nguồn mic, con trỏ tuỳ biến); Wear, TV, ô tô, XR, widget; bản iOS. Thêm điều riêng của app (ví dụ màn công cụ debug chỉ cần không vỡ).
