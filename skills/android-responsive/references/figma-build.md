# Dựng bản responsive lên Figma

File này dùng khi designer đã duyệt cho dựng bản responsive trên Figma và agent sắp ghi vào file. Đọc mục 1 trước (điều kiện được phép ghi), rồi mục 2 và 3 (cấu trúc page, tên frame), mục 4 và 5 khi bắt tay dựng. Mục 6 là bảng luật theo cỡ, chỉ là mặc định làm việc. Danh mục lỗi dựng nằm ở `pitfalls.md`, nhóm 2 và 4; file này chỉ trỏ sang đó.

Việc ghi chạy qua Figma MCP: `use_figma` (JavaScript Plugin API), `get_screenshot`, `save_file_version`. Skill `figma-use` của plugin Figma chính thức phải được đọc trước MỖI lệnh `use_figma`. File này chỉ bổ sung quy trình cho việc dựng responsive, không thay skill đó.

Mọi số dp và bố cục trong file này thuộc lớp **mặc định làm việc, designer chốt lại** trừ chỗ ghi khác. Chúng lấy từ một đợt dựng thật ở một app, chưa được designer duyệt. Số ngưỡng cửa sổ (600, 840, 1200, 1600) là số của Google; URL và ngày tra: chưa có dữ liệu trong file này, lấy ở file chuẩn Google của skill.

## Mục lục

1. Điều kiện trước khi ghi
2. Cấu trúc page
3. Quy ước tên
4. Cách dựng một frame
5. Insets trên canvas
6. Luật dựng theo cỡ (rút gọn)
7. Chia lô cho agent
8. Soát sau mỗi đợt
9. Bảng "lệch có chủ ý / dựng xấp xỉ"
10. Ghi chú cho dev trên canvas
11. Thế nào là bản cuối

## 1. Điều kiện trước khi ghi

1. **Designer duyệt từng lượt ghi.** Không ghi Figma khi designer chưa nói rõ cho phép lượt đó. "Tiếp tục" cho một lượt đã duyệt không phải duyệt cho lượt khác.
2. **Chỉ chạm vùng được giao.** Nếu file dùng chung với người khác, chỉ tạo và sửa trong page của đợt này (page mới tạo cho bản responsive). Không sửa, dời, xoá node ở page khác; không sửa variable, style, component gốc. Cần frame nguồn thì nhân bản sang page mới rồi sửa bản nhân bản (cách dựng: mục 4).
3. **Lưu version có tên trước và sau.** `save_file_version` trước lượt ghi đầu và sau mỗi lô. Tên nói rõ mốc, ví dụ "Responsive: trước đợt dựng" và "Responsive: sau lô S". Id version do nhiều lô tự báo có lúc trùng nhau; mốc khôi phục chỉ dùng id do phiên chính lưu.
4. **Ẩn, không xoá.** Chỉ xoá đúng id nêu trong spec, và ghi lại đã xoá gì (`pitfalls.md` 4.4).
5. **Không ghi ngoài Figma** trong đợt này: không sửa mã, không ghi file quyết định của dự án, trừ khi designer giao.
6. **Dark không dựng** nếu designer đã nói chưa cần. Ghi rõ trong Update log để lượt sau khỏi tự thêm.

## 2. Cấu trúc page

Một page cho cả đợt, tên có nhãn nháp và ngày (ví dụ `Responsive (NHÁP dd/mm)`). Đổi nhãn khi designer xác nhận (mục 11).

**Hai kiểu sắp xếp**, chọn một và nói rõ trong Update log:

| Kiểu | Section là | Hàng là | Khi nào dùng |
|---|---|---|---|
| Theo màn (lúc đầu) | một nhóm màn của app | một cỡ | Lúc dựng, vì mỗi lô agent giữ một nhóm màn |
| Theo cỡ (khuyên dùng khi bàn giao) | một cỡ màn hình | một nhóm màn | Khi designer muốn so cùng một màn qua các cỡ cạnh nhau, và dev muốn nhìn "màn này ở cỡ này" |

Ví dụ một app đã làm: dựng theo màn trước, sau khi đủ frame designer đòi "trình bày theo tỉ lệ màn hình", nên một lô riêng xếp lại cả page thành section theo cỡ (mục 7, bảng hoàn tác). Nếu biết trước kiểu nào sẽ bàn giao, dựng thẳng kiểu đó để khỏi dời hàng trăm frame.

### Section theo cỡ

Thứ tự từ trên xuống, đi từ cửa sổ thấp đến rộng nhất, sau đó mới tới section không phải cỡ:

| Thứ tự | Section | Ghi chú |
|---|---|---|
| 00 | Khung và số dùng chung | Bảng số dùng chung (mục 6), sơ đồ insets. Không chứa frame màn |
| 01 | S · 800×360 · 20:9 ngang | Cửa sổ thấp |
| 02 | PL · 914×411 · 20:9 ngang | Cửa sổ thấp, rộng |
| 03 | H · 320×700 · 9:20 dọc | Compact hẹp |
| 04 | T8d · 640×1024 · 5:8 dọc | Medium, cao |
| 05 | F1 · 802×802 · 1:1 | Medium |
| 06 | F4 · 1024×768 · 4:3 | Expanded |
| 07 | T10 · 1280×800 · 16:10 | Large |
| 08 | D · 1600×900 · 16:9 | Extra-large |
| 09 | Input | Focus, hover, bảng phím |
| 10 | Chuyển động lúc xoay | Ghi chú, chưa dàn dựng nếu chưa có video thật |

Tên section gồm: số thứ tự, mã cỡ, `rộng×cao` bằng dp, tỉ lệ kèm hướng. Mã cỡ là mã trong bảng khung của skill (P, H, S, PL, T8d, F1, F4, T10, D). Cỡ điện thoại dọc (P) thường là frame nguồn đã có sẵn, không dựng lại.

### Hàng theo nhóm màn

Trong mỗi section theo cỡ, mỗi hàng là một nhóm màn của app, **cùng thứ tự ở mọi cỡ**, bỏ hàng trống. Nhóm là loại màn, không phải mã nội bộ. Ví dụ: 1 Home (kể cả frame gộp danh sách và chi tiết) · 2 Chi tiết (tóm tắt, bản chép, đang sửa, đang xử lý) · 3 Ghi âm toàn màn hình (kể cả thiếu quyền mic) · 4 Onboarding · 5 Paywall · 6 Sheet, Settings, Share, Splash. Frame biến thể "thanh 3 nút" đứng cuối hàng của màn nó thuộc về. Thứ tự các frame trong cùng hàng cũng giữ cố định (ví dụ paywall: chính, rồi các biến thể theo thứ tự cũ).

### Công thức lưới (mặc định làm việc)

- Mỗi section xếp một cột dọc tại x = 0, cách nhau 400; cỡ section vừa khít nội dung.
- Khoảng cách cột = rộng frame + 80. Khoảng cách hàng = cao frame + 200. Hàng đầu ở y = 200.
- Nhãn hàng là node chữ tên `Nhãn hàng · <nhóm>`, đặt tại x 80 và y hàng trừ 64. Style chữ tiêu đề cỡ vừa, màu biến màu chữ phụ (bind variable). Frame thuộc nhóm nào = frame có y bằng y nhãn cộng 64; quy tắc này để script soát đọc được.
- Section của cỡ chưa dựng hết giữ chỗ đủ hàng và cột (hàng trống không có nhãn thì bỏ), để lô sau dựng thêm mà không dời gì. Tính trước y từng hàng theo công thức rồi ghi vào brief của lô.
- Khi section có hai kiểu frame cao khác nhau trong cùng hàng, lấy cao nhất để tính hàng cách.

### Section số dùng chung, input, chuyển động

- **Số dùng chung (00):** một bảng số (tên token đề xuất, giá trị, ghi chú) và một sơ đồ insets. Cả hai là frame thường, không phải layer hướng dẫn. Bảng phải ghi nhãn "mặc định, designer chốt lại" ở đầu.
- **Input (09):** một bảng trạng thái focus và hover cho nút, chip, card, dòng danh sách, tab, cụm điều khiển nổi; một bảng phím cho từng hành vi bàn phím (`Esc`, `Tab`, mũi tên, `Enter`). Hành vi `Esc` phải ghi "tự nối", vì hệ thống không tự đổi `Esc` thành Back (`pitfalls.md` 1.14).
- **Chuyển động (10):** chỉ ghi chú (bảng: chuyển động, từ cỡ nào sang cỡ nào, điều kiện). Chưa dàn dựng khi chưa có video thật từ máy thật.

### Khối Update log

Một khung chữ ở cấp page (ví dụ x −1100, y 0, cạnh các section), mỗi lô một dòng: ngày, lô, số frame, commit của bản nguồn. Các dòng đặt dọc, không chồng nhau, sắp theo thứ tự tạo. Lô ghi dòng của mình **trước khi** lưu version "sau".

## 3. Quy ước tên

**Frame:** `<Khung> · <route> · <state> · Light · NHÁP`. Ví dụ `F4 · list + detail · Light · NHÁP`. Chỉ dựng Light nếu designer chưa duyệt Dark. Khi dựng xong và designer xác nhận, bỏ đuôi `NHÁP` bằng một lượt đổi tên riêng, được duyệt riêng.

Tên phải đủ để script lọc: `Khung` là mã cỡ, `route` và `state` là tên trong mã của app. Quy tắc này chỉ giúp agent tìm frame; nó không phải tên hiển thị cho dev (dev đọc ghi chú ở mục 10).

Giữ tên gốc của frame nguồn ở trường mô tả hoặc ghi vào bảng kiểm kê, không đưa vào tên frame. Frame nhân bản có thể mang tên cũ của nguồn (ví dụ `paywall/sale`); lượt soát cấu trúc bắt tên lệch khuôn, rồi đổi tên là một lượt ghi riêng.

Layer con: `Insets (guide)` cho layer hướng dẫn insets (mục 5); `Nhãn hàng · <nhóm>` cho nhãn hàng; tên layer dựng tay mô tả vai trò ("Vùng cuộn Transcript"), không để tên mặc định kiểu "Frame 123" ở layer đang hiện (script audit đếm như lỗi nhẹ).

## 4. Cách dựng một frame

**Nguyên tắc:** nhân bản frame nguồn đã audit, đổi cỡ, xếp lại theo luật của cỡ đó, giữ instance và variable. Không vẽ lại từ đầu. Vẽ lại làm mất liên kết component và variable, và là nguồn của lỗi "frame dựng tay" ở `pitfalls.md` mục 2.6 (instance bị ép cỡ hoặc kéo giãn) và nhóm 3.

Trước khi nhân bản: audit frame nguồn (quy trình ở `figma-audit.md`). Lỗi ở nguồn thì sửa nguồn rồi nhân lại, nếu không mọi cỡ sai theo (`pitfalls.md` 3.7).

Kỹ thuật đã chạy được (Plugin API), lặp lại cho mọi frame:

1. `getNodeByIdAsync(id nguồn)` đọc được cả khi page nguồn không phải trang hiện tại. `setCurrentPageAsync(page đích)`, rồi `src.clone()` và `appendChild` vào đích **trong cùng một lệnh**; nếu tách ra, bản nhân sẽ rơi thừa ở page nguồn (và đó là việc ghi ngoài vùng được giao).
2. Frame gốc của cỡ mới: tạo bằng auto layout, gọi `resize` **trước**, rồi mới đặt `layoutSizingHorizontal` và `layoutSizingVertical`. `resize()` đưa sizing về FIXED, nên gán lại `FILL` sau mỗi `resize`. Padding của frame gốc bằng insets. Chia cột bằng frame auto layout con.
3. Nội dung nguồn rộng hơn khung mới: bọc trong frame `clipsContent = true`.
4. Instance con nhân bản được và giữ variable. Ẩn, hiện bằng `visible`, không xoá. Cần dáng khác thì `getMainComponentAsync()` rồi `createInstance()` thay vì kéo giãn instance (`pitfalls.md` 2.6).
5. Phần nổi (dock, player, thanh cạnh): `layoutPositioning = "ABSOLUTE"`, rồi đặt x, y **sau khi** đã append vào cha. Đọc lại x, y vì có lúc phải gán hai lượt.
6. **Bẫy:** instance nhân từ frame không phải auto layout giữ `layoutPositioning = ABSOLUTE` khi đưa vào auto layout, nên nằm ngoài vùng nhìn. Gán lại `AUTO`.
7. Chữ: `loadFontAsync`, rồi `setTextStyleIdAsync` với text style của hệ thống thiết kế; màu bind variable bằng `setBoundVariableForPaint`. Không để màu thô.
8. Dùng một bộ dữ liệu mẫu cho mọi frame, lấy từ fixture của app (`pitfalls.md` 3.4). Chuỗi lấy từ file chuỗi của app, không tự viết lại.

**Instance trước, frame tay sau.** Ưu tiên instance của component sẵn có và variable sẵn có, để designer sửa tay được. Thứ chưa có component (ví dụ paywall của app mẫu) mới được dựng bằng frame auto layout, và phải vào bảng ở mục 9.

**Khi nào dùng ảnh chụp native thay vì layer:**

| Tình huống | Làm gì |
|---|---|
| Nguồn chỉ là ảnh (màn paywall chụp từ app) hoặc hero do app vẽ bằng mã | Dựng khung bằng component và variable sẵn có; phần hình lấy bằng cách nhân bản layer ảnh rồi cắt đúng vùng |
| Layer nguồn lệch app và sửa tốn công hơn chụp lại | Thay bằng ảnh chụp, ẩn layer cũ (không xoá), ghi commit của bản chụp |
| Ảnh raster cũ thay cho phần app vẽ bằng mã | Thay bằng ảnh chụp native mới nhất (`pitfalls.md` 3.9) |
| Cỡ rộng chưa có ảnh native | Không dựng ảnh giả thành "chuẩn"; ghi vào mục 9 rằng cỡ này chưa có chuẩn |

Ảnh crop: ưu tiên `FILL`; mỗi ảnh ghi "vùng chủ thể" và nhìn lại sau khi dựng (`pitfalls.md` 2.2, 2.3).

## 5. Insets trên canvas

Insets là phần cửa sổ bị hệ thống chiếm (status bar, tai thỏ, thanh điều hướng). Vẽ thành **một layer `Insets (guide)`** trong mỗi frame:

- Tên `Insets (guide)`; bốn hình chữ nhật (trên, dưới, trái, phải), fill bind một variable màu brand, `opacity = 0.2` đặt ở node, **khoá**, thêm sau cùng, `layoutPositioning = ABSOLUTE`.
- Chữ và nút nằm trong vùng an toàn. Nền, shader, ảnh hero tràn viền (quy ước của app mẫu; giữ cho mọi app dùng nền tràn).
- **Ẩn khi bàn giao.** Layer guide tồn tại để agent và designer kiểm vùng an toàn lúc dựng. Đặt `visible = false`, không xoá, để lượt sau bật lại (`pitfalls.md` 2.11). Soát cấu trúc kiểm: mỗi frame đúng một layer, đang ẩn.
- Ở khung rộng không vẽ taskbar của emulator. Số dưới 24 ở khung rộng là mặc định giả định thanh cử chỉ, không vẽ taskbar 60 dp của emulator; chưa đo trên thiết bị tham chiếu.
- Sơ đồ insets ở section 00 là frame thường, không ẩn.

Bảng số insets theo khung (một khung một dòng; lớp **mặc định làm việc**, trừ hai số đã đo):

| Khung | Frame | Trên | Dưới | Trái | Phải |
|---|---|---|---|---|---|
| S | 800 × 360 | 28 | 24 | 45 | 0 |
| S, bật thanh 3 nút | 800 × 360 | 28 | 0 | 45 | 48 |
| PL | 914 × 411 | 28 | 24 | 52 | 0 |
| F1, F4, T10, D, T8d, H | theo khung | 24 | 24 | 0 | 0 |

**Đã đo** (một emulator, app mẫu, đã ghi ở `pitfalls.md` 1.7): tai thỏ chuyển sang cạnh trái 45 đến 52 dp khi nằm ngang; thanh 3 nút sang cạnh phải 48 dp. App khác phải đo lại. Dải thanh 3 nút vẽ thành hình giữ chỗ ở bên phải, mọi chữ và phần tử bấm được lùi khỏi dải đó.

## 6. Luật dựng theo cỡ (rút gọn)

**Toàn bộ bảng này là mặc định làm việc, designer chưa duyệt, designer chốt lại.** Nó lấy từ khuyến nghị trong plan của một app và số đo baseline của app đó; app khác lấy làm điểm xuất phát rồi thay số.

Luật chung, theo thứ tự ưu tiên:

1. Cao dưới 480: bố cục cửa sổ thấp, một pane, ở mọi bề rộng (kể cả 914 × 411).
2. Rộng từ 840 và cao từ 480: danh sách và chi tiết thành hai pane. Rộng từ 1200: thêm thanh bên cố định thành ba cột. (Hai pane và ba cột là **ví dụ một app đã chọn**: designer muốn tận dụng cửa sổ rộng. Đánh đổi: thêm trạng thái "pane trống" và luồng chọn mục. App khác có thể chọn một pane giữa cột đọc.)
3. Rộng 600 đến 839: một pane, nội dung trong cột đọc căn giữa.
4. Thanh bên kiểu đẩy dưới mốc 1200: nếu phần còn lại từ 360 trở lên thì màn chính co lại bằng phần còn lại; nhỏ hơn thì đẩy và cắt như điện thoại.
5. Lớp mờ của mọi sheet phủ cả cửa sổ.
6. Vùng bấm tối thiểu 48 × 48; không phần tử nào nằm dưới tai thỏ hay thanh điều hướng.

Số dùng chung (đặt tên theo variable layout; section 00 ghi lại):

| Tên | Số | Ghi chú |
|---|---|---|
| Mốc bề rộng | 600 / 840 / 1200 / 1600 | Số của Google (nguồn và ngày tra: `references/google-criteria.md`) |
| Mốc cao thấp | 480 | Dưới mốc này dùng bố cục cửa sổ thấp |
| Lề ngoài theo lớp | 16 / 24 / 32 | Compact / Medium / Expanded |
| Bề rộng tối đa cột đọc, thẻ | 600 | |
| Bề rộng tối đa sheet dạng form | 480 | Material mặc định giới hạn 640; app mẫu chọn 480 |
| Cụm điều khiển nổi | 400 | |
| Pane danh sách | 400 | Cạnh pane chi tiết, vạch chia 1 dp màu viền nhạt, không khe hở |
| Thanh bên | 330 | Giữ cỡ cũ của app |
| Nút chính (CTA) | tối đa 360 | |
| Cụm hai cột (onboarding, paywall) | tối đa 960, căn giữa | |
| Vòng focus | 2 dp, hở 2 dp, màu accent | Dùng variable sẵn có, không tạo mới |
| Hover | lớp phủ màu chữ chính 8% | |

Luật theo loại màn:

| Loại màn | Cửa sổ thấp (cao < 480) | Medium (F1, T8d) | Expanded, Large, Extra-large (F4, T10, D) |
|---|---|---|---|
| Danh sách chính | Một cột tối đa 600; hàng trên 48 gom mọi điều khiển; cột phải rộng 72 cho tìm kiếm và nút chính | Một pane, thẻ trong cột 600 căn giữa; dock tối đa 480 | Hai pane (list 400); từ 1200 ba cột |
| Chi tiết | Top bar 48 một dòng, cột đọc tối đa 600, player thu gọn pill 48 | Cột đọc 600; player tối đa 480 | Trong pane chi tiết, không nút Back; cột đọc tối đa 600, căn giữa pane |
| Ghi âm toàn màn hình | Hai nửa: trái thông tin và đồng hồ, phải cụm nút xếp ngang | Đồng hồ và nhãn căn giữa; cụm nút trong khung 400 | Như Medium |
| Onboarding | Hai cột: hero co theo chiều cao, chữ và nút bên phải; nút Bỏ qua góc trên | Một cột: hero có trần (hệ số 1,25), chữ và nút trong cột 480 | Hai cột trong cụm 960, hero trái |
| Paywall | Hai cột: hero và lợi ích trái, gói và CTA phải; X trong vùng an toàn | Một cột 480 căn giữa | Hai cột trong cụm 960 |
| Sheet dạng form | Tối đa 480, căn giữa, neo đáy | Tối đa 480, neo đáy cách 16 | Như Medium |
| Settings, Share | Thẻ tối đa 600, cao hết vùng dùng được | Thẻ giữa 600, cao tối đa 720, nền sau thấy qua lớp mờ | Như Medium |
| Cửa sổ hẹp H (320) | Không áp dụng | Không áp dụng | Bố cục điện thoại dọc co về 320: lề 16, tiêu đề tối đa hai dòng, vùng bấm giữ 48 |

Mỗi số trong bảng cần một dòng lý do ở ghi chú section 00. Designer sẽ sửa số bằng tay trên Figma, nên số phải gắn variable hoặc dễ tìm.

Ba lựa chọn designer của app mẫu đã chốt hướng, ghi lại như ví dụ chứ không bắt buộc: mở xoay ngang cả trên điện thoại; danh sách và chi tiết thành hai pane ở cửa sổ rộng; làm chuyển động lúc xoay.

## 7. Chia lô cho agent

Mỗi lô một section và một người ghi. Lý do và các lỗi từng gặp: `pitfalls.md` 4.9 đến 4.11.

1. **Bản mẫu trước, song song sau.** Dựng một section hoặc hai frame mẫu (một cỡ thấp, một cỡ rộng), designer hoặc agent soát độc lập duyệt, rồi mới chạy song song các lô còn lại. Brief của lô sau chỉ ghi phần khác bản mẫu. Chạy song song khi khuôn chưa chốt thì mỗi agent ra một kiểu (`pitfalls.md` 4.10).
2. **Ngân sách lượt.** Mặc định không quá 40 lượt tool mỗi lô dựng (lô audit được 45, vì phải xem nhiều ảnh; xem `figma-audit.md` mục 6); tới khoảng 50 thì dừng và báo phần đã xong, phần còn lại. Việc lớn hơn chia thành nhiều lô có điểm dừng.
3. **Sở hữu section.** Mỗi lô chỉ ghi trong section được giao. Được nới bề rộng section của mình (`resizeWithoutConstraints`), không được dời section khác. Không tăng chiều cao section để khỏi đẩy lô khác.
4. **Ẩn thay vì xoá.** Layer thừa thì ẩn. Node do chính lô sinh ra ngoài vùng (bản nhân rơi ở page khác) thì xoá được, nhưng ghi id.
5. **Quét cuối lô.** Quét node rời ở cấp page của mọi page đã đọc, ghi một dòng vào Update log, `save_file_version`.
6. **Xếp lại hàng loạt là lô riêng.** Việc đổi bố cục cả page (ví dụ từ theo màn sang theo cỡ) chỉ chạy khi không có lô nào đang ghi (`pitfalls.md` 4.11). Dời bằng `appendChild`, không nhân bản; chỉ đổi cha, x, y, không đổi tên, cỡ, nội dung. Trước khi dời, lưu **bảng hoàn tác** (id, cha cũ, x, y cũ, cỡ) vào file ngoài Figma. Sau khi dời, so từng frame với bản chụp trước: tên, cỡ, visible, số con, số con cháu phải không đổi. Section cũ chỉ xoá khi đọc lại thấy không còn con.
7. **Frame cũ chỉ làm nguồn.** Một lượt "dựng thêm" chỉ thêm frame mới; frame đã có được nhân bản làm nguồn nhưng không sửa, không dời, vì designer có thể đã sửa tay và bản nhân sẽ mang sửa tay đó đi. Sửa frame cũ là lượt riêng, đọc lại frame trước khi sửa, chỗ designer đã sửa tay thì bỏ qua và báo.
8. **Tự xem ảnh, nhưng không tự chấm.** Mỗi lô tự xem ảnh từng frame sau khi dựng và sửa chữ tràn, chồng nhau, lệch vùng an toàn trước khi sang frame sau; nhưng lô dựng không tự chấm bài của mình (mục 8).

## 8. Soát sau mỗi đợt

Hai lượt, độc lập với nhau và độc lập với lô dựng (`pitfalls.md` 4.1, 4.2). Mỗi lượt do một agent khác làm, chỉ đọc.

**Lượt 1, cấu trúc bằng script.** Skill **chưa kèm script** cho lượt này. `scripts/figma-frame-lint.js` chỉ so chữ, instance và lint của từng frame với frame nguồn (đó là chặng 1 của audit, chạy như một phần riêng). Agent soát tự viết một script chỉ đọc (không ghi, không tạo node) làm đủ các phép kiểm sau, không nhìn ảnh:

| Phép kiểm | Cách tính | Ngưỡng lỗi |
|---|---|---|
| Số frame theo section | Đếm con FRAME trực tiếp của từng section, so với bảng kiểm kê | Khác bảng kiểm kê |
| Cỡ khung | Rộng, cao của frame so với cỡ trong tên section và tên frame | Lệch bất kỳ |
| Khuôn tên | Tên khớp `<Khung> · <route> · <state> · Light · NHÁP` (mục 3) | Không khớp |
| Lưới | x, y của frame so với công thức mục 2 (cột cách = rộng + 80, hàng cách = cao + 200) | Lệch hơn 1 dp |
| Chồng nhau, ra ngoài | Hộp bao của các cặp frame cùng section giao nhau; frame vượt biên section | Có một cặp hoặc một frame |
| Nhãn hàng | Mỗi hàng có node `Nhãn hàng · <nhóm>` tại y hàng trừ 64 | Thiếu |
| `Insets (guide)` | Mỗi frame có đúng một layer tên đó và `visible = false` | Không có, hơn một, hoặc đang hiện |
| Node cấp page | Đếm con trực tiếp của page đợt này và của mọi page nguồn, so với bản chụp trước đợt | Khác bản chụp |
| Frame cũ trước và sau | Rộng, cao, visible, số con trực tiếp, số con cháu, tên so với bản chụp trước đợt | Đổi ngoài frame được sửa có chủ ý |
| Update log | Hộp bao các dòng chữ trong khối log | Hai dòng giao nhau |
| Vùng an toàn | Chữ, instance đang hiện giao hoặc sát dải insets, dải thanh 3 nút, hoặc ra ngoài frame | Báo để người xem; phần lớn là thẻ trong vùng cuộn cắt có chủ ý |

**Lượt 2, bằng mắt.** Nhìn ảnh từng frame được chọn, đối chiếu với ảnh native và bố cục dự kiến.

Những gì từng lượt đã bắt được ở app mẫu (để biết nên tìm gì):

| Lượt | Bắt được | Ví dụ |
|---|---|---|
| Script | Chồng frame, thiếu đuôi tên, node rời ở cấp page, cỡ sai, số con cháu đổi ngoài ý muốn, chữ sát dải insets | Hai frame chồng lên nhau ở một section; hai frame thiếu đuôi tên |
| Mắt | Màu CTA lệch giữa các cỡ, tiêu đề lệch tâm thẻ, crop cắt chi tiết, nút sát dải insets, vòng focus bị cắt cạnh, dải bóng chữ nhật | CTA xanh trong khi các cỡ khác hổ phách; tiêu đề lệch tâm 111 dp ở thẻ share |

Lô dựng báo "xong" vẫn để lọt các lỗi này, và lượt sửa sau soát cũng cần mắt thứ hai: ghi vào báo cáo frame nào mới chỉ có người sửa tự xem. Bản chụp "trước đợt" phải lưu ngoài Figma ngay trước lượt ghi đầu tiên; không có bản chụp thì lượt 1 không thể kiểm "frame cũ không đổi".

## 9. Bảng "lệch có chủ ý / dựng xấp xỉ"

Mỗi lô duy trì một bảng, nằm trong spec dựng (ngoài Figma), cập nhật sau mỗi lô. Mục đích: designer biết chỗ nào phải sửa tay, và lượt audit biết đâu là xấp xỉ đã biết (mức B trong `figma-audit.md`) thay vì báo lỗi mới. Thứ bỏ đi so với bản điện thoại phải vào bảng (`pitfalls.md` 2.10).

Khuôn:

| Khung hoặc màn | Điều đã làm khác hoặc làm xấp xỉ | Loại | Lý do | Sửa thế nào |
|---|---|---|---|---|
| Paywall, mọi khung | Thẻ gói, tag, radio là frame auto layout dựng mới; bo góc và khoảng cách là số thô; icon lợi ích là vòng tròn giữ chỗ | Xấp xỉ | Chưa có component paywall | Làm component, thay |
| Ghi âm toàn màn hình, khung rộng | Nền shader là ảnh phóng 2,5 lần, hơi mờ | Xấp xỉ | Chưa có ảnh native cỡ rộng | Chụp lại ở cỡ rộng |
| Bàn phím, thanh 3 nút | Hình giữ chỗ | Xấp xỉ | Không có ảnh thật | Giữ, ghi rõ |
| Sheet đổi tên ở S | Một hàng cao 48, bỏ tiêu đề và icon | Lệch có chủ ý | Chỉ còn 97 dp trên bàn phím | Designer quyết giữ hay đổi |

Loại: **lệch có chủ ý** (spec cho phép, có lý do) hoặc **dựng xấp xỉ** (chưa đúng, chờ sửa tay). Lệch spec do agent tự quyết cũng vào bảng, ghi "tự quyết của đợt này". Bảng đi kèm danh sách "chưa dựng" (state còn thiếu) để designer biết độ phủ.

## 10. Ghi chú dev trên canvas

Ghi chú cho dev đặt cạnh frame hoặc trong khung chữ của section, dùng từ vựng Jetpack Compose, ngắn và đo được. Mỗi ghi chú có: tên thành phần, điều kiện bố cục (bằng dp của cửa sổ hoặc khung chứa), việc Compose cần làm.

Ví dụ: "Cột đọc: `Box` căn giữa, `Modifier.widthIn(max = 600.dp)`, lề `24.dp` ở Medium." Hoặc: "Điều kiện hai pane: đọc từ `BoxWithConstraints` của cửa sổ, không dùng `LocalConfiguration.screenWidthDp` (`pitfalls.md` 1.3)." Hoặc: "Insets: `WindowInsets.safeDrawing` cả bốn cạnh; nền và shader vẫn tràn viền."

Không đặt ghi chú dạng "làm giống thiết kế". Nếu một chỗ chưa chốt (ví dụ sidebar rộng hơn cửa sổ), ghi rõ "xử lý khi port" kèm số hiện tại của mã.

## 11. Thế nào là "bản cuối"

Bản cuối chỉ có khi **designer xác nhận** và nội dung đã ổn định. Agent không tự tuyên bố. Cụ thể:

- Designer đã xem và nói bản ổn (hoặc đã sửa tay xong). Sau đó mới đổi nhãn page, bỏ `NHÁP` khỏi tên frame (mục 3) và chép bảng ở mục 9 vào tài liệu bàn giao.
- Không còn lỗi mức A mở. Mức D còn lại là câu hỏi đã có người trả lời hoặc ghi "để sau".
- Các state còn thiếu (danh sách "chưa dựng") không còn, hoặc designer ghi rõ chấp nhận thiếu.
- Hai lượt soát (mục 8) đã chạy **sau lượt sửa cuối**, không chỉ trước đó.
- Mọi số ở mục 6 đã được designer duyệt hoặc sửa; số còn mang nhãn "mặc định" thì bản đó chưa phải bản cuối.

Còn thiếu gì trong năm điều trên thì chưa phải bản cuối. Ghi trạng thái vào Update log để người sau biết đang ở bước nào.
