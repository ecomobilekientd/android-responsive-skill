# Bộ khung, insets và preview nhiều cỡ

Dùng file này khi chọn các cỡ cửa sổ để thiết kế và soát, khi cần biết phần app dùng được sau khi trừ thanh hệ thống, tai thỏ và bàn phím, và khi đặt quy ước `@Preview`. Đọc mục 1 và 2 trước để biết có những khung nào và khung nào vẽ đủ. Mục 3 đến 6 là số đo và cạm bẫy về insets. Số của Google không chép lại ở đây: xem `references/google-criteria.md`.

Mọi con số trong file mang một trong ba nhãn: **Google**, **Đã đo** (một app, một emulator, một ngày, app khác đo lại) hoặc **Mặc định làm việc** (đợt làm việc tự chọn, designer chưa duyệt, designer chốt lại).

## Mục lục

1. Bộ 9 khung và vì sao có từng khung
2. Khung nào vẽ đủ, khung nào chỉ soát bằng ảnh
3. Phần dùng được sau insets (đã đo)
4. Insets cạnh bên khi nằm ngang
5. Bàn phím ảo khi nằm ngang
6. Cạm bẫy: lớp cửa sổ tính theo cả cửa sổ hay theo phần dùng được
7. Quy ước `@Preview` nhiều cỡ
8. Biểu diễn insets trên Figma

## 1. Bộ 9 khung và vì sao có từng khung

Số dp là cả cửa sổ, chưa trừ insets. Lớp theo bảng window size class của Google (rộng: Compact dưới 600, Medium 600 đến 839, Expanded 840 đến 1199, Large 1200 đến 1599, Extra-large từ 1600; cao: Compact dưới 480, Medium 480 đến 899, Expanded từ 900). Nguồn của bảng lớp: xem `references/google-criteria.md`.

| Mã | dp | Lớp (rộng × cao) | Đại diện | Vì sao có |
|---|---|---|---|---|
| P | 360 × 800 | Compact × Medium | Điện thoại dọc | Bản gốc của app, mọi khung khác so với nó. Giữ nguyên |
| F1 | 802 × 802 | Medium × Medium | Foldable 1:1 mở | Thiết bị tham chiếu của Google. Là Medium nên vẫn một pane |
| F4 | 1024 × 768 | Expanded × Medium | Foldable 4:3 mở | Thiết bị tham chiếu của Google. Tablet 8 inch nằm ngang (1024 × 640) rơi cùng lớp |
| T10 | 1280 × 800 | Large × Medium | Tablet 10,5 inch ngang | Thiết bị tham chiếu của Google. Là lớp Large đầu tiên |
| T8d | 640 × 1024 | Medium × Expanded | Tablet 8 inch (Google ghi 1024 × 640), ở đây dựng hướng dọc 640 × 1024 | Cửa sổ cao hơn rộng ở lớp Medium |
| D | 1600 × 900 | Extra-large × Expanded | Desktop, Chromebook 13 inch | Thiết bị tham chiếu của Google. Đại diện nhóm desktop (danh sách của Google còn có một loại máy không nêu cỡ dp, khung D thay cho nhóm đó) |
| H | 320 × 700 | Compact × Medium | Cửa sổ hẹp khi chia 1/3 | **Thêm cho cửa sổ hẹp**, không phải thiết bị tham chiếu của Google. Đại diện cửa sổ app khi chia màn hình theo 1/3; kiểm co ngang ở cỡ hẹp hơn điện thoại dọc |
| S | 800 × 360 | Medium × Compact | Điện thoại 360 dp nằm ngang | **Thêm cho app này**. Cũng là foldable 1:1 chia đôi trên dưới và cửa sổ desktop kéo thấp, nên bố cục cho khung này dùng chung ba hoàn cảnh |
| PL | 914 × 411 | Expanded × Compact | Điện thoại 412 dp nằm ngang | **Thêm cho app này**. Rộng Expanded nhưng cao Compact: khung duy nhất kiểm câu hỏi "ưu tiên bề rộng hay chiều cao" |

Hai khung S và PL tồn tại vì điện thoại xoay ngang không phải loại thiết bị riêng, nó chỉ là một cửa sổ thấp. Nếu app của bạn khoá hướng dọc trên điện thoại thì hai khung này vẫn nên giữ cho trường hợp chia đôi màn hình và cửa sổ desktop thấp (xem lý do ở luật vàng 3 trong `SKILL.md`).

Lý do tách S và PL thành hai khung thay vì một: lớp bề rộng khác nhau (Medium và Expanded) trong khi lớp chiều cao như nhau. Một quy tắc "hai pane từ rộng 840" sẽ đúng ở PL và sai ở S, nên cần cả hai để thấy chỗ quy tắc gãy.

Ví dụ một app đã chọn: máy thật dùng để soát là điện thoại 1080 × 2400 px ở 420 dpi, tức 411 × 914 dp ở cỡ hiển thị mặc định, đúng khung PL khi nằm ngang. Chọn khung PL theo máy thật của designer giúp ảnh emulator và ảnh máy thật so được với nhau.

## 2. Khung nào vẽ đủ, khung nào chỉ soát bằng ảnh

**Mặc định làm việc, designer chốt lại.** Cách chia này để giữ khối lượng vẽ vừa phải; designer đổi được.

| Khung | Vai trò mặc định |
|---|---|
| P | Đã có, giữ nguyên |
| F1, F4, T10 | Vẽ đủ mọi màn (Light trước) |
| S | Vẽ cho mọi màn, vì là khung xấu nhất ở cửa sổ thấp |
| PL | Vẽ cho các màn có đổi bố cục theo rộng (ở app mẫu là danh sách và chi tiết). Màn khác dùng ảnh mốc đo trên emulator, soát trên máy thật sau |
| T8d, D, H | Chỉ soát bằng ảnh chụp bản hiện tại |

Nếu designer yêu cầu dựng cả ba khung chỉ soát bằng ảnh, dựng theo luật mặc định suy ra từ các khung đã có và ghi rõ trong tài liệu dựng rằng luật đó chưa được duyệt. Ví dụ một app: ba khung D, T8d, H ban đầu chỉ soát bằng ảnh, sau đó designer yêu cầu dựng nốt, và các frame đó được dựng theo luật mặc định, chưa duyệt.

Khung vẽ đủ tính trước theo lớp, không theo thiết bị: nếu hai khung cùng lớp (F1 và T8d cùng Medium rộng) có bố cục giống nhau thì chỉ cần vẽ một, khung kia soát bằng ảnh.

## 3. Phần dùng được sau insets (đã đo)

Số dp của khung là cả cửa sổ. Phần app thật sự dùng được nhỏ hơn vì thanh trạng thái, thanh điều hướng, taskbar và tai thỏ. VD (app mẫu), đây là **Đã đo**.

Điều kiện đo: emulator Android API 34 (hình ảnh `google_apis`, arm64), một app ở một commit, đọc bằng `dumpsys activity activities` (dòng cấu hình `sw… w… h…` và `mAppBounds`) và `dumpsys window` (các `InsetsSource`). Điện thoại dùng thanh điều hướng cử chỉ. **App khác đo lại** vì thanh hệ thống, taskbar và tai thỏ phụ thuộc emulator và thiết bị.

| Khung | Cả cửa sổ | Dùng được | Bị trừ |
|---|---|---|---|
| S | 800 × 360 | 755 × 308 | Thanh trạng thái 28, thanh cử chỉ 24, dải tai thỏ bên trái 45 |
| PL | 914 × 411 | 862 × 359 | Thanh trạng thái 28, thanh cử chỉ 24, dải tai thỏ bên trái 52 |
| F1 | 802 × 802 | 802 × 718 | 84 chiều cao: thanh trạng thái và taskbar (taskbar 60, đo ở T10) |
| F4 | 1024 × 768 | 1024 × 684 | Như F1 |
| T10 | 1280 × 800 | 1280 × 716 | Như F1 |
| T8d | 640 × 1024 | 640 × 940 | Như F1 |
| D | 1600 × 900 | 1600 × 816 | Như F1 |
| H | 320 × 700 | 320 × 616 | Như F1 |

Ghi chú về cách đo:
- Hai khung điện thoại (S, PL) đo trên emulator điện thoại: 1080 × 2400 px, nằm ngang là 2400 × 1080 px. Mật độ 480 cho S và 420 (mặc định của máy) cho PL. Chiều cao dùng được tính được từ px: 1080 trừ 84 (S) hoặc 74 (PL) px thanh trạng thái, trừ 72 (S) hoặc 63 (PL) px thanh cử chỉ, ra 924 px và 943 px, tức 308 dp và 359 dp.
- Sáu khung còn lại đo trên **cùng một emulator tablet**: T10 là cỡ gốc (2560 × 1600 px, mật độ 320), năm khung kia dựng bằng đổi cỡ màn hình (xem `references/baseline-audit.md`). Taskbar 60 dp là của emulator đó. Thiết bị tham chiếu thật có thể cho phần dùng được khác. Số này **chưa có dữ liệu** trên thiết bị tham chiếu.
- Khi bật thanh 3 nút ở khung S, thanh sang cạnh phải và rộng 48 dp. Phần dùng được còn khoảng 707 × 332 dp (2400 trừ 136 trừ 144 px, và 1080 trừ 84 px, đổi sang dp ở mật độ 480). Số này là **tính**, không đọc trực tiếp.

## 4. Insets cạnh bên khi nằm ngang

Khi điện thoại nằm ngang, hai thứ chuyển từ trên và dưới sang cạnh bên: tai thỏ (lỗ camera) và thanh điều hướng 3 nút. Một app chỉ đệm trên và dưới sẽ để chữ và nút chui dưới cả hai.

VD (app mẫu), **Đã đo** (điều kiện như mục 3, thêm: emulator có tai thỏ sẵn, không cần bật overlay):
- Tai thỏ thành dải bên trái: `displayCutout` frame `[0,0][136,1080]`, tức 136 px, bằng 45 dp ở mật độ 480 và 52 dp ở mật độ 420. Vị trí lỗ camera sau khi xoay là số **tính** từ hình học (xoay 90 độ từ toạ độ tự nhiên), `dumpsys window` không in được hình chữ nhật đã xoay.
- Thanh 3 nút nằm cạnh phải, rộng 48 dp (144 px ở S, 126 px ở PL), cao hết màn.
- Thanh 3 nút không đổi cấu hình cửa sổ của app (dòng cấu hình vẫn như khi dùng cử chỉ): app vẫn vẽ dưới thanh.
- App mẫu vẽ chữ và nút dưới cả hai. Với thanh 3 nút, nó đè trọn các nút ở góc phải trên: Settings và Sort (danh sách), Minimize (ghi âm toàn màn hình), More options (chi tiết note), Close (paywall). Tai thỏ đè chữ ở danh sách, chi tiết note và paywall; màn ghi âm toàn màn hình chỉ có một nút ở bên trái và màn Settings không có gì ở đó.
- Chưa có dữ liệu: máy thật (vị trí lỗ camera thật, kiểu thanh điều hướng của máy thật).

Việc cần làm trong thiết kế và mã:
- Đệm cả bốn cạnh bằng `WindowInsets.safeDrawing` (gồm thanh hệ thống, tai thỏ và bàn phím), không chỉ `statusBars` và `navigationBars` ở cạnh trên và dưới.
- Nền, shader, ảnh vẫn tràn dưới insets (app dùng `enableEdgeToEdge`); chỉ chữ và nút nằm trong vùng an toàn.
- Cảnh báo trong mã: nhiều app có hàng chục chỗ dùng `navigationBarsPadding()` (đệm đủ các cạnh) lẫn vài file tự đọc riêng cạnh đáy của inset. Quét riêng nhóm tự đọc, vì chúng sẽ bỏ sót cạnh bên.
- Kiểm: bật thanh 3 nút, xoay ngang, chụp mọi màn có nút ở góc. Vùng 48 × 48 dp quanh mỗi nút phải nằm trong vùng an toàn.

## 5. Bàn phím ảo khi nằm ngang

VD (app mẫu), **Đã đo** (Gboard, điều kiện như mục 3; `dumpsys window` đọc `InsetsSource` loại `ime`, `dumpsys input_method` đọc `mInFullscreenMode`):

| Khung | Cao bàn phím | Phần còn lại cho app (đã trừ thanh trạng thái) |
|---|---|---|
| S | 235 dp (705 px) | 97 dp |
| PL | 261 dp (686 px) | 122 dp |

- Bàn phím không chuyển sang kiểu nhập toàn màn hình ở cả sáu phép đo (`mInFullscreenMode=false`).
- Phần còn lại 97 dp chỉ vừa một ô nhập cao 48 và một hàng công cụ cao 48, không dư. Đó là **số học từ số đo**, không phải số của Google.
- Bàn phím khác (SwiftKey, bàn phím của hãng máy) có thể cao hơn hoặc thấp hơn. **App khác đo lại, và đo thêm bàn phím khác.**
- Đã quan sát: ô tiêu đề của một màn bị che gần hết ở S và còn thấy khoảng một nửa ở PL; một ô tìm kiếm cần chạm hai lần mới hiện bàn phím (lần chạm đầu không hiện); một sheet đặt tên có đáy ô nhập sát đỉnh bàn phím (đệm 0 px) trong cây UI trong khi ảnh thu nhỏ cho thấy ô bị che: số đo và ảnh lệch nhau, cần mở ảnh gốc để kết luận.

**Mặc định làm việc, designer chốt lại:** khi đang gõ ở cửa sổ thấp, chỉ giữ ô đang gõ và một hàng công cụ, phần khác ẩn hoặc cuộn. Mỗi state có gõ chữ cần một frame "bàn phím mở" ở khung thấp nhất. Xem lỗi 1.8 trong `references/pitfalls.md`.

## 6. Cạm bẫy: lớp cửa sổ tính theo cả cửa sổ hay theo phần dùng được

Cùng một cửa sổ cho hai số tuỳ hàm đọc. VD (app mẫu): khung D cao 900 dp (cả cửa sổ, Expanded) nhưng phần dùng được là 816 dp (Medium); chênh 84 dp, đủ để rơi vào hai lớp khác nhau. Khung F1, F4, T10, T8d, H cũng chênh 84 dp, nhưng chỉ D nằm sát ngưỡng 900.

Tên hàm đọc lớp: `currentWindowAdaptiveInfoV2()` là suy luận từ release notes 1.3.0-alpha10; trang size class của Google còn ghi bản cũ; xem `references/google-criteria.md` mục 6. Hàm đó tính theo cả cửa sổ hay phần dùng được: **chưa có dữ liệu**. Việc cần làm:
- Ghi rõ trong thiết kế và trong tài liệu dev rằng lớp được tính theo số nào.
- Không đặt mốc bố cục sát ngưỡng. Nếu bố cục đổi ở chiều cao 900 thì khung D (900 hoặc 816) sẽ rơi vào hai nhánh tuỳ hàm đọc.
- Kiểm bằng cách in ra `Configuration` và kích thước thật của khung chứa ở khung D khi dev đã chọn hàm.

## 7. Quy ước `@Preview` nhiều cỡ

**Mặc định làm việc, designer chốt lại.** Mục tiêu: không nhân mọi state với mọi cỡ.

- Mỗi state giữ `@Preview` Light và Dark ở bề rộng điện thoại như đang có.
- Mỗi màn thêm **một** bộ preview nhiều cỡ cho state chính, chỉ Light. Bộ cỡ đề xuất: P, F1, F4, T10, S. Dùng một annotation gộp (`@Preview` lồng nhau) đặt ở module giao diện dùng chung.
- State nào đổi bố cục riêng theo cỡ (ví dụ danh sách khi đang mở sidebar, chi tiết khi đang sửa) thì thêm đúng cỡ đó.
- Kích thước preview đặt theo dp của cả cửa sổ (`widthDp`, `heightDp`); preview không có insets thật, nên phần dùng được ở mục 3 phải tự trừ nếu muốn khớp ảnh máy.
- VD (app mẫu), trước khi làm: preview chỉ có ba bề rộng điện thoại (360, 412, 393 dp), không có preview tablet, foldable hay nằm ngang, và không có test ảnh chụp.

## 8. Biểu diễn insets trên Figma

**Mặc định làm việc, designer chốt lại.**
- Mỗi frame có một nhóm layer guide đặt tên cố định (tên thống nhất `Insets (guide)`), gồm các hình chữ nhật mờ cho thanh trạng thái, thanh điều hướng, dải tai thỏ và vùng bàn phím, theo bảng số ở `references/figma-build.md` mục 5.
- Layer guide **ẩn** trong bản bàn giao, nhưng giữ layer (không xoá) để lượt sau bật lại. Guide đang hiện lọt vào bản bàn giao là lỗi 2.11 ở `references/pitfalls.md`.
- Mỗi frame ghi thêm một bảng số ngắn: cỡ cả cửa sổ, phần dùng được, insets từng cạnh, nguồn số (mục 3). Bảng này dev đọc trước khi mở layer.
- Vùng an toàn dùng làm khung đệm cho chữ và nút; nền và hình tràn ra ngoài đúng như mã.
- Ở khung rộng, "dưới 24" là mặc định giả định thanh cử chỉ; không vẽ taskbar 60 dp của emulator. Chưa đo trên thiết bị tham chiếu.
