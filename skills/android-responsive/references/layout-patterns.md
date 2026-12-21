# Khuôn bố cục theo loại màn

Dùng file này khi đã có số đo bản hiện tại và cần quyết bố cục cho từng loại màn ở các cỡ cửa sổ. Đọc mục 1 và 2 trước (luật và token), rồi tra mục 3 theo loại màn. Mục 4 đến 6 là phần hay bị bỏ sót: cửa sổ thấp, hai pane, ghi chú cho dev.

Mọi con số và bố cục dưới đây thuộc một trong ba lớp, đánh dấu ngay tại chỗ: **Google** (số hoặc yêu cầu của Google), **Đã đo** (một app, một emulator, một ngày; app khác phải đo lại), **Mặc định** (số do app mẫu tự chọn để đi tiếp, designer chốt lại). Bố cục ở mục 3 và 5 toàn bộ là lớp Mặc định: đó là điểm xuất phát để dựng khung, không phải luật.

## Mục lục

1. Sáu nguyên tắc quyết bố cục
2. Token bố cục nên có
3. Bố cục theo loại màn
4. Cửa sổ thấp và điện thoại nằm ngang
5. Ca hành vi của hai pane (list-detail)
6. Ghi chú kiến trúc cho dev

## 1. Sáu nguyên tắc quyết bố cục

1. **Quyết theo cửa sổ app, không theo thiết bị.** Cỡ cửa sổ đổi được lúc app đang chạy: chia đôi màn hình, cửa sổ desktop, gập mở. Một điều kiện kiểu "là tablet" sai ngay khi người dùng kéo cửa sổ. Mọi điều kiện viết bằng dp của cửa sổ hoặc của khung chứa.
2. **Màn con đo theo khung chứa nó.** Khi một màn nằm trong pane, bề rộng của nó không còn bằng bề rộng cửa sổ. Dùng `BoxWithConstraints` hoặc bề rộng pane, không dùng `LocalConfiguration.screenWidthDp`.
3. **Thiết kế Expanded trước, rồi Medium, giữ nguyên bản Compact.** Expanded cho thấy hết các thứ phải chia chỗ. Medium là phiên bản rút gọn của nó. Compact đã được duyệt từ trước nên không đụng, chỉ thêm biến thể cho cửa sổ lớn hơn.
4. **Xét chiều cao trước bề rộng.** Điện thoại 412 dp nằm ngang khoảng 914 × 411 dp: bề rộng Expanded nhưng chiều cao Compact. Áp bố cục hai pane vào đó thì pane chi tiết không chứa nổi top bar, tab và player. Cửa sổ cao dưới 480 dp dùng bố cục "cửa sổ thấp" dù bề rộng là bao nhiêu. Google ghi nên xét thêm chiều cao cho điện thoại nằm ngang và nêu ví dụ rộng Medium, cao Compact thì hai pane không thực tế. Với rộng Expanded, cao Compact thì không có câu nào của Google. Thứ tự ưu tiên này là mặc định của app mẫu, designer chốt lại.
5. **Giữ bản Compact, thêm biến thể.** Điện thoại nằm ngang là một cửa sổ thấp, không phải một loại máy có bố cục riêng. Không nhân đôi thiết kế theo thiết bị.
6. **Đệm theo insets của cả bốn cạnh.** Dùng `WindowInsets.safeDrawing` (thanh hệ thống, tai thỏ, bàn phím), không chỉ trên và dưới. Khi nằm ngang, tai thỏ và thanh 3 nút nhảy sang cạnh bên. Nền, shader, ảnh vẫn tràn viền; chữ và nút nằm trong vùng an toàn.

Cách kiểm cả sáu: xem `references/pitfalls.md` nhóm 1, mỗi nguyên tắc có ít nhất một lỗi thật tương ứng.

## 2. Token bố cục nên có

Thêm vào nơi sinh token của app (không sửa tay file sinh). Tách hai loại: số của Google thì cố định, số khác phải dò trên khung.

| Token (tên gợi ý) | Giá trị | Lớp |
|---|---|---|
| `layout/breakpoint/medium`, `expanded`, `large`, `xlarge` (bề rộng) | 600, 840, 1200, 1600 | Google. Xem `references/google-criteria.md` |
| `layout/breakpoint/height-compact` | 480 (Medium từ 480 đến 899, Expanded từ 900) | Google |
| `layout/margin/compact`, `medium`, `expanded` | 16, 24, 32 | Mặc định, designer chốt lại. Lề của màn riêng lẻ có thể khác (app mẫu có một màn dùng 20) |
| `layout/max-width` (cột đọc) | 600 | Mặc định, designer chốt lại |
| `layout/form-max` (sheet, thẻ nổi, dialog) | 480 | Mặc định, designer chốt lại. Đã đo: `ModalBottomSheet` của Material 3 không đặt `sheetMaxWidth` thì rộng tối đa 640 dp, căn giữa (app mẫu, emulator API 34). Chọn giữ 640 hay nhỏ hơn là việc của designer, không phải thêm giới hạn từ đầu |
| `layout/controls-max` (cụm điều khiển: ba nút ghi âm, thanh công cụ nổi) | 400 | Mặc định, designer chốt lại |
| `layout/dock-max` (dock: tìm kiếm, nút chính của màn danh sách) | 480 | Mặc định, designer chốt lại. Tách khỏi `controls-max` |
| `layout/card-max` (thẻ Settings và trang con) | rộng 600, cao tối đa 720 | Mặc định, designer chốt lại. Không dùng `form-max` cho Settings |
| `layout/pane/list` | 400 | Mặc định, designer chốt lại. Dò ở khung rộng 1024: phải chứa đủ danh sách và chi tiết |
| `layout/pane/gap` | không khe; hai pane ngăn bằng vạch 1 dp màu viền nhạt | Mặc định của một đợt dựng, chưa duyệt |
| `layout/cta-max` (nút chính, ô nhập, thẻ gói) | 360 | Mặc định, designer chốt lại |
| `layout/two-col-max` (cụm hai cột của onboarding, paywall) | 960 | Mặc định, designer chốt lại |
| Trần hệ số phóng hero | 1,25 | Mặc định của một đợt dựng, chưa duyệt. Sàn: dò trên khung, chưa có số |
| Vòng focus (độ dày, khoảng hở), lớp phủ hover | vòng 2 dp, hở 2 dp; hover là lớp phủ 8% | Mặc định của một đợt dựng, chưa duyệt. Màu vòng: dò trên khung. Mục "Input" của `references/plan-template.md` nói component nào cần |

Lưu ý:
- Nếu app đã có token ngưỡng chiều cao riêng (ví dụ 700 để chuyển hero gọn), đặt tên khác hẳn token 480 của Google, kẻo hai tên quá giống nhau gây nhầm. Đổi tên một trong hai khi thêm.
- Bảng lề, gutter, số cột của Material 3: chưa có dữ liệu trong nguồn của skill này. Tiêu chí Tier 2 không nêu số dp nào, nên số dò trên khung là đủ. Ai cần đối chiếu thì mở trang Material 3 bằng trình duyệt.
- Mặc định lề 16/24/32 trùng bước của bề rộng breakpoint (Compact, Medium, Expanded) nhưng không phải số do Google quy định.

## 3. Bố cục theo loại màn

Toàn bảng là lớp **Mặc định, designer chốt lại**: đề xuất để dựng khung, chưa chốt. Cột Compact là bản đã có, không liệt kê. Cột "Cửa sổ thấp" áp cho mọi bề rộng khi cao dưới 480 dp (nguyên tắc 4), nên cũng là bố cục của điện thoại nằm ngang. Cột Large trở lên chỉ ghi khác biệt so với Expanded. Chỉ lấy các dòng ứng với màn app có.

| Loại màn | Medium (600 đến 839) | Expanded (840 đến 1199) | Large trở lên (từ 1200) | Cửa sổ thấp (cao dưới 480) |
|---|---|---|---|---|
| Danh sách, feed | Một pane. Cột nội dung rộng tối đa `layout/max-width`, căn giữa. Dock (search, nút chính) rộng tối đa `layout/dock-max` | Hai pane nếu có màn chi tiết (mục 5): danh sách trái, chi tiết phải. Dock nằm trong pane danh sách | Như Expanded. Nếu app có sidebar hoặc drawer: thành cột cố định thứ ba (xem dòng sidebar) | Một pane kể cả khi rộng từ 840. Trả chiều cao cho danh sách trước: header cuộn đi, cụm điều khiển thấp lại hoặc gom về một phía |
| Danh sách trống | Cụm minh hoạ và lời mời căn giữa cột | Một pane căn giữa, không chia pane khi chưa có dữ liệu | Như Expanded | Xếp ngang: minh hoạ một bên, chữ và nút một bên |
| Tìm kiếm | Như Compact, ô tìm và kết quả trong cột giữa | Nằm trong pane danh sách, pane chi tiết giữ mục đang mở | Như Expanded | Ô tìm dính trên, kết quả cuộn bên dưới. Khi bàn phím mở thì ẩn cụm điều khiển nổi và lời chào để còn thấy kết quả |
| Chi tiết đọc nội dung (ghi chú, bài, tài liệu) | Một pane, cột đọc `layout/max-width`. Tab, player, thanh định dạng giữ; player nổi và pill có bề rộng tối đa | Là pane chi tiết, bố cục theo bề rộng pane, giống Compact hoặc Medium | Như Expanded. Tuỳ chọn về sau: mở chi tiết ra cả cửa sổ, hai chế độ xem đứng cạnh nhau | Top bar thu gọn sẵn, player thu gọn hoặc đổi chỗ. Cột đọc vẫn có trần. Player nổi không được che tab |
| Chi tiết đang xử lý hoặc lỗi | Như chi tiết đọc | Hiện trong pane chi tiết như mục khác | Như Expanded | Khối tiến trình và khối lỗi cuộn được, nút thử lại luôn thấy |
| Màn sửa, gõ chữ | Như chi tiết đọc, thanh công cụ theo bề rộng cột | Trong pane chi tiết. Thanh công cụ bám bàn phím ảo cần vị trí khác khi không có bàn phím ảo (bàn phím ngoài) | Như Expanded | Mục 4: chỉ giữ ô đang gõ và một hàng công cụ, phần khác ẩn hoặc cuộn |
| Màn toàn màn hình nền tràn viền kèm cụm điều khiển (ghi âm, camera, player) | Phủ cả cửa sổ, nền hoặc shader tràn viền. Cụm điều khiển nằm trong khung giữa rộng tối đa `layout/controls-max`. Timer, nhãn trạng thái căn giữa | Như Medium. Kiểm lại số của shader ở tỉ lệ ngang | Như Medium | Cần bố cục riêng: khối đồng hồ và nhãn một bên, cụm điều khiển một bên (đồng hồ lớn cộng nút tròn lớn không vừa 360 dp chiều rộng dọc, và ở ngang không vừa chiều cao). Nền vẫn tràn dưới tai thỏ |
| Màn xin quyền (mic, camera) | Khối chữ và nút trong cột giữa. Vị trí nút tính theo chiều cao khung chứa | Như Medium | Như Medium | Cuộn được, nút chính luôn thấy |
| Onboarding có hero | Hero vẫn phóng theo chỗ trống nhưng có trần hệ số, căn giữa. Chữ và nút trong cột giữa, nút có `layout/cta-max` | Hai cột: hero trái, chữ và nút phải | Như Expanded, cả cụm có bề rộng tối đa `layout/two-col-max` | Hai cột, hero co theo chiều cao. Cần sàn cho hero để không mất hẳn |
| Paywall | Cột giữa, nền phủ cả cửa sổ. Thẻ gói và nút chính có `layout/cta-max`. Số nhấn mạnh (giảm giá, %) giữ cỡ, không phóng theo cửa sổ | Hai cột: hero và lợi ích trái; gói, nút chính, dòng giá, link pháp lý phải | Như Expanded, có bề rộng tối đa | Hai cột hoặc cuộn. Màn thiết kế "không cuộn" phải có lối thoát: nút chính và link pháp lý không được rơi khỏi màn (mặc định, designer chốt lại: nút chính còn thấy ở 800 × 360). Nút đóng không đè thẻ gói, ở cả hai kiểu thanh điều hướng. Chạy lại bước soát paywall của bạn nếu có |
| Splash | Logo và cụm thương hiệu căn theo cửa sổ | Như Medium | Như Medium | Kiểm cụm dưới không đè logo. Bản tĩnh lấy trạng thái cuối của hoạt ảnh |
| Settings, trang con (FAQ, About) | Thẻ nổi giữa cửa sổ, rộng tối đa 600, cao tối đa 720 (`layout/card-max`), nền phía sau còn thấy. Trang con nằm trong thẻ | Như Medium | Như Medium | Thẻ cao hết cửa sổ, nội dung cuộn |
| Banner bán hàng trong Settings | Theo bề rộng thẻ, không kéo giãn | Như Medium | Như Medium | Cuộn cùng nội dung thẻ |
| Sheet và dialog (đặt tên, xoá, chuyển, xác nhận) | Rộng tối đa `layout/form-max`, căn giữa ngang. Bám đáy hay nổi giữa cửa sổ: chọn một lần cho cả họ sheet | Như Medium | Như Medium | Nằm trên bàn phím, nội dung cuộn. Hai nút của dialog xác nhận luôn thấy, không phải cuộn mới tới |
| Sheet chia sẻ, xuất | Thẻ nổi rộng tối đa, căn giữa | Như Medium | Như Medium | Phần xem trước thu nhỏ hoặc ẩn, các hành động luôn tới được |
| Menu ngữ cảnh (menu của thẻ, của dòng) | Giữ bản bottom sheet cho thao tác chạm ở Compact. Thêm menu nổi cạnh phần tử khi bấm chuột phải và ở Medium trở lên, cùng các mục | Như Medium | Như Medium | Giữ bottom sheet |
| Snackbar, pill ("quay về hiện tại") | Rộng theo nội dung, neo trong pane của nó | Như Medium | Như Medium | Như Medium, không đè cụm điều khiển nổi |
| Sidebar hoặc drawer tự dựng kiểu đẩy | Giữ kiểu đẩy, rộng cố định. Chọn rõ một trong ba: nội dung bị đẩy và cắt, nội dung co lại bằng chỗ còn trống, sidebar thành cột cố định | Như Medium, đẩy cả hai pane nếu có hai pane | Cột cố định, nút mở thành nút thu gọn. Mốc 1200 là mặc định, designer chốt lại, dò trên khung T10 và D | Giữ kiểu đẩy, nội dung sidebar cuộn, nút nổi (tạo mới) không che các hàng dưới |

Điều đã đo ở app mẫu, nói để thấy vì sao có dòng sidebar và cột đọc (đo trên emulator API 34, app khác đo lại):
- Sidebar kiểu đẩy rộng cố định 330 dp, nội dung chính bị đẩy mà giữ nguyên bề rộng nên phần bên phải rơi khỏi cửa sổ ở sáu khung PL, F1, F4, T10, D, T8d (khung S không bị cắt).
- Thẻ danh sách rộng bằng cửa sổ trừ lề: 710, 932, 1188 dp ở ba khung rộng; chữ trích chỉ chiếm khoảng 500 dp.
- Dòng chữ dài nhất ở màn đọc: 754 đến 1552 dp tuỳ khung. Player nổi 1248 dp ở khung 1280.

## 4. Cửa sổ thấp và điện thoại nằm ngang

### 4.1 Bàn phím

Đã đo (Gboard, emulator API 34, app mẫu; thiết bị và bàn phím khác đo lại): bàn phím cao 235 dp ở khung 800 × 360 và 261 dp ở khung 914 × 411; phần còn lại cho app, đã trừ thanh trạng thái, là 97 dp và 122 dp. Bàn phím không chuyển sang kiểu nhập toàn màn hình trong cả sáu phép đo.

Hệ quả:
- 97 dp chỉ vừa một ô nhập cao 48 và một hàng công cụ cao 48, không dư. Mặc định, designer chốt lại: khi đang gõ ở cửa sổ thấp, chỉ giữ ô đang gõ và một hàng công cụ, phần khác ẩn hoặc cuộn.
- Mọi state có gõ chữ phải có khung "bàn phím mở" ở cỡ thấp (mặc định, designer chốt lại): sửa nội dung kèm thanh định dạng, ô tiêu đề, tìm kiếm, sheet đặt tên, sheet đổi tên.
- Ghi từng số đo kèm nguồn (cây UI, `dumpsys`, hay ước từ ảnh). Ở app mẫu, một ca sheet đổi tên có cây UI nói ô nhập còn thấy trong khi ảnh thu nhỏ cho thấy bị che: hai nguồn lệch thì mở ảnh gốc, không chốt.

### 4.2 Insets cạnh bên

Đã đo (emulator API 34): tai thỏ thành dải bên trái 45 dp (khung 800 × 360) và 52 dp (khung 914 × 411); thanh điều hướng 3 nút sang cạnh phải, rộng 48 dp; app vẽ chữ và nút dưới cả hai. Phần app dùng được ở hai khung đó: 755 × 308 và 862 × 359. Tai thỏ có thể ở cạnh trái hoặc phải tuỳ hướng xoay.

- Lề trái và phải cộng thêm insets của tai thỏ và thanh 3 nút (nguyên tắc 6).
- Nền, shader, ảnh nền vẫn tràn dưới tai thỏ.
- Tìm trong mã những chỗ tự đọc riêng cạnh đáy của thanh điều hướng thay vì `safeDrawing`: chúng sẽ bỏ sót cạnh bên.
- Kiểm với cả hai kiểu thanh điều hướng (cử chỉ và 3 nút), vì thanh 3 nút chiếm thêm 48 dp bên phải.

### 4.3 Xoay giữa chừng

Yêu cầu `T-Config_State` của Google (xem `references/google-criteria.md`): xoay không làm mất state. Ca nên thử khi đã mở xoay cho điện thoại:
- Đang ghi âm hoặc phát: xoay không ngắt, timer không giật.
- Đang sửa chữ: giữ chữ, vị trí con trỏ, bàn phím.
- Đang mở sheet: sheet còn mở.
- Danh sách: giữ vị trí cuộn.

Lưu ý hai tầng: bản demo tự xử lý `configChanges` nên Activity không dựng lại và giữ state "miễn phí". Bản phát hành có thể khác. Hỏi dev bản phát hành giữ state bằng gì (xem `references/plan-template.md` mục "Cần hỏi dev").

## 5. Ca hành vi của hai pane (list-detail)

Chỉ dùng bảng này khi app có list-detail. Bảng là câu hỏi mà thiết kế hai pane phải trả lời từng dòng. Cột đáp án là mặc định của app mẫu, designer chốt lại. App có luật khác (ví dụ về sửa dở) thì đổi đáp án, nhưng không bỏ dòng nào.

Chọn hai pane là quyết định của designer. Ví dụ một app đã chọn: danh sách ghi chú và chi tiết ghi chú thành hai pane từ cửa sổ Expanded. Lý do: danh sách mở chi tiết là ca kinh điển của list-detail. Đánh đổi: thêm một bố cục cho màn phức tạp nhất, và thêm các ca bên dưới. Phương án lùi là một pane giới hạn bề rộng. Tiêu chí `Responsive_adaptive_layouts` của Google chỉ viết "tạo layout nhiều pane (khi phù hợp)", không bắt buộc; việc coi app danh sách mà thiếu hai pane là khó thuyết phục là "tối ưu" là phán đoán, không phải câu của Google.

| Ca | Câu hỏi thiết kế phải trả lời | Đáp án mặc định |
|---|---|---|
| Mốc chia pane | Từ cỡ nào hai pane, và bề rộng pane danh sách | Từ rộng 840 và cao 480. Foldable 802 × 802 là Medium nên vẫn một pane. `layout/pane/list` dò ở khung 1024 |
| Chưa chọn mục nào | Pane chi tiết hiện gì | Empty state, không tự mở mục mới nhất (tự mở có thể đánh dấu đã đọc ngoài ý người dùng) |
| Mục đang mở trong danh sách | Có đánh dấu "đang chọn" không | Có. Cần thiết kế trạng thái chọn cho card (Google mô tả list đánh dấu mục đang chọn) |
| Chạm mục khác khi mục đang mở sửa dở | Hỏi bỏ thay đổi hay lưu | Theo luật Back đã có của app. Ví dụ app mẫu: lưu rồi chuyển, không hỏi |
| Xoá mục đang mở, hoặc chuyển nó khỏi bộ lọc hiện tại | Pane chi tiết thế nào | Về empty state |
| Đổi bộ lọc làm mục đang mở không còn trong danh sách | Pane chi tiết thế nào | Pane giữ mục; không card nào được đánh dấu |
| Thu cửa sổ từ hai pane về một pane (gập máy, kéo cửa sổ, xoay) | Hiện pane nào | Có mục đang mở thì hiện chi tiết, Back về danh sách. Chưa chọn thì hiện danh sách. Mở rộng lại giữ mục đang mở |
| Back của hệ thống khi hai pane đang hiện | Back làm gì | Theo Back của hệ thống (rời app). Không dùng Back để bỏ chọn |
| Nút quay lại trên top bar của chi tiết | Còn không | Ẩn khi chi tiết nằm trong pane |
| Tạo mục mới bằng màn toàn màn hình (ví dụ ghi âm) | Màn đó phủ pane hay nằm trong pane, kết thúc thì sao | Màn toàn màn hình vẫn phủ cả cửa sổ. Kết thúc thì mục mới hiện ở pane chi tiết ở trạng thái đang xử lý, card được đánh dấu |
| Đổi mục khi player đang phát | Phát tiếp hay dừng | Dừng phát |
| Tìm kiếm trong pane danh sách | Pane chi tiết làm gì | Giữ mục đang mở; chạm kết quả thì đổi mục |
| Sidebar mở (kiểu đẩy, dưới mốc cột cố định) | Đẩy pane nào | Đẩy cả hai pane; chạm phần ló ra để đóng |
| Khung PL (rộng Expanded, cao Compact) | Hai pane hay một | Một pane khi cao dưới 480. Hai pane chỉ khi rộng từ 840 và cao từ 480. Đã đo ở app mẫu: phần dùng được ở khung 914 × 411 là 862 × 359; pane chi tiết phải chứa top bar, tab và player trong 359 dp, và khi sửa bàn phím chỉ chừa 122 dp. Hai pane còn làm cùng một máy đổi kiểu điều hướng mỗi lần xoay. Đây là phán đoán của app mẫu, designer chốt lại |

## 6. Ghi chú kiến trúc cho dev

Dành cho phần bàn giao. Những thứ dưới đây là đánh đổi để dev chọn, không phải khuyến nghị của skill.

- **Ghép hai pane ở tầng điều hướng.** Chỗ duy nhất được biết cả hai màn là tầng điều hướng của app (module `app` hoặc tương đương). Màn danh sách và màn chi tiết vẫn là hàm stateless nhận state và nhận sự kiện, không biết nhau. Tên route giữ nguyên; ở Expanded, màn chi tiết hiện trong pane thay vì phủ cả cửa sổ. Việc này chạm hợp đồng route, nên báo người sở hữu route trước khi đổi cách hiện.
- **Khung đẩy của sidebar.** Nếu sidebar tự dựng kiểu đẩy nằm trong màn danh sách và chỉ đẩy nội dung của màn đó, thì muốn đẩy cả hai pane hoặc đặt sidebar thành cột thứ ba phải đưa khung đẩy ra tầng điều hướng, hoặc cho màn danh sách nhận một slot nội dung. Chọn cách nào là việc của phiên port.
- **Màn con stateless và đo theo khung chứa.** Không đọc `LocalConfiguration`. Truyền bề rộng hoặc lớp cửa sổ từ trên xuống, hoặc dùng `BoxWithConstraints`.
- **Thư viện `material3-adaptive` hay tự dựng bằng `BoxWithConstraints`.** Thư viện có `ListDetailPaneScaffold`, giữ state pane và predictive back sẵn. Đánh đổi: có thể đòi nâng `compileSdk` và Compose (chưa kiểm cho từng app; hỏi dev trước), và nếu app có sidebar kiểu đẩy tự dựng thì phần đó vẫn phải tự dựng. Tự dựng thì không thêm phụ thuộc nhưng phải tự giữ state pane và Back. Nếu thêm thư viện, ghi nó vào file giấy phép của app trước. Tên hàm đọc window size class: `currentWindowAdaptiveInfoV2()` là suy luận từ release notes, xem `references/google-criteria.md` mục 6. Phiên bản tối thiểu: chưa kiểm, tra lại khi chọn.
- **Không có bottom bar thì không có `NavigationSuiteScaffold`.** App chỉ có sidebar thư mục (không phải điều hướng cấp cao) thì vai "navigation panel" trong tiêu chí Tier 2 do sidebar đảm nhận. Có thể người chấm đọc khác, nên ghi lý do trong plan.
- **Màn công cụ debug và gallery token** nằm ngoài phạm vi, chỉ cần không vỡ.
- **Lớp cửa sổ theo cả cửa sổ hay theo phần dùng được sau insets.** Đã đo ở app mẫu: hai số lệch nhau tới 84 dp chiều cao (cửa sổ cao 900 là Expanded, phần dùng được 816 là Medium). Ghi rõ hàm đọc trả số nào, và không đặt mốc bố cục sát ngưỡng.
- **Preview.** Giữ preview Light và Dark ở bề rộng điện thoại cho mọi state. Thêm một bộ preview nhiều cỡ (360 × 800, 802 × 802, 1024 × 768, 1280 × 800, 800 × 360) cho state chính, chỉ Light, bằng một annotation gộp. State nào đổi bố cục riêng theo cỡ thì thêm đúng cỡ đó. Cách này tránh nhân mọi state với mọi cỡ.
