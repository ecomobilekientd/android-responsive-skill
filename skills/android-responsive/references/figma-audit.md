# Audit bản responsive trên Figma

File này dùng khi bản responsive đã dựng xong (một đợt hoặc một phần) và cần biết khung Figma có vẽ sai so với app thật không. Đọc mục 1 và 2 trước để biết audit trả lời gì và so với cái gì, mục 4 và 5 để chạy, mục 6 và 7 để gộp. Mục 10 liệt kê những thứ hay bị báo nhầm. Script chặng 1 là `scripts/figma-frame-lint.js`; khuôn báo cáo gộp là `audit-report-template.md`; danh mục lỗi để soát là `pitfalls.md`.

Mọi số về độ nhạy, số lượt và mức độ trong file này là **đã đo** ở một đợt audit của một app (138 frame, 8 cỡ, chín lô) hoặc **mặc định làm việc**; app khác phải đo lại. Chỗ nào là mặc định có nhãn.

## Mục lục

1. Audit trả lời câu gì, không trả lời câu gì
2. Chuẩn so
3. Định nghĩa lỗi và bốn mức
4. Hai chặng
5. Lô mẫu có frame gieo lỗi
6. Chia lô, brief, file kết quả
7. Gộp báo cáo
8. Soát bản gộp
9. Audit chỉ đọc
10. Phát hiện "không phải lỗi" hay gặp

## 1. Audit trả lời câu gì, không trả lời câu gì

**Trả lời:** frame trên Figma có **vẽ đúng app** không. Chữ, phần tử, component, icon, màu, ảnh, layer rác. Đây là audit lỗi vẽ.

**Không trả lời:**

- Bố cục đúng hay sai theo cỡ. Vị trí, bề rộng, số cột, pane, phần tử ẩn hay hiện mà spec dựng ghi cho cỡ đó **không phải lỗi**. Bố cục có đúng ý designer hay không thuộc về designer, không phải audit này.
- UX. Audit này chưa bàn nút to hay nhỏ có tiện không, trừ khi spec đặt luật cứng (vùng bấm 48 dp là luật của Google, có thể nêu ở mức D).
- Bản đang phát hành trên store, khi chuẩn so là bản debug (mục 2).

Nhờ tách như vậy, lô audit không cãi nhau với lô dựng về bố cục, và báo cáo ngắn hơn.

## 2. Chuẩn so

Theo thứ tự tin cậy, từ cao xuống thấp:

| # | Chuẩn | Dùng cho | Giới hạn |
|---|---|---|---|
| 1 | Ảnh chụp native của app ở cỡ điện thoại dọc, từ emulator hoặc máy thật, **đúng commit đã ghi** | Chữ, phần tử, màu, icon, ảnh | Chỉ có ở cỡ điện thoại. Mọi cỡ rộng so gián tiếp |
| 2 | Chuỗi và mã của app (file chuỗi, mã màn) | Chữ chính xác, phần tử nào có trong state nào, nhánh `if` | Chỉ đọc. Nêu API hay mẫu mã khi báo, không chép số dòng vào skill |
| 3 | Ảnh native đã đưa lên Figma (ví dụ ảnh chụp paywall) | Màn mà ảnh native duy nhất nằm trong Figma | Có thể lệch mã (ảnh cũ hơn, hoặc che bởi dải mờ) |
| 4 | Frame layer của điện thoại trên Figma (frame nguồn) | Chỉ để biết frame responsive nhân từ đâu | **Không phải sự thật.** Nguồn có thể lệch app, và các nguồn có thể mâu thuẫn nhau (`pitfalls.md` 3.7) |

Giới hạn phải ghi vào đầu báo cáo:

- **Không có ảnh native cho cỡ rộng.** Mọi cỡ rộng so bằng mã, spec và so với frame ở cỡ điện thoại ngang. Không chụp lại emulator cho cỡ rộng trong vòng audit này (audit chỉ đọc).
- **Bản debug chưa chắc trùng bản trên store** (`pitfalls.md` 4.8). Nếu đúng vậy, câu kết luận phải nói "chưa đối chiếu bản đang phát hành".
- **Mở từng ảnh chuẩn và đối chiếu nội dung với tên** trước khi dùng (`pitfalls.md` 3.10): ảnh tên "onboarding 4" từng là paywall; ảnh "rename" từng là đổi tên thư mục.
- Có state không có ảnh native nào (sửa nội dung, snackbar, search có kết quả, bàn phím): so bằng mã, ghi "chưa có dữ liệu" cho phần ảnh.
- Nếu mã và ảnh native lệch nhau (ví dụ chuỗi có 5 lợi ích, ảnh chỉ lộ 2 hàng vì dải mờ che), đặt ở mức D, không phải lỗi của frame.

## 3. Định nghĩa lỗi và bốn mức

**Là lỗi** (so với bản điện thoại, cùng màn, cùng state):

- **Chữ:** viết lại, thiếu, thừa, bịa, sai chính tả so với file chuỗi và ảnh native; chữ mẫu (tên mục, ngày giờ, giá) khác bản điện thoại mà không có lý do.
- **Phần tử:** thiếu, thừa, hoặc đổi thứ tự so với state đó trên điện thoại (không tính thứ spec bảo ẩn).
- **Component:** sai variant hoặc state, sai icon; instance bị detach thành frame hoặc ghép lại bằng tay; instance bị co giãn méo hoặc scale (cỡ chữ lẻ, bo góc lẻ, kích thước khác component gốc mà không do FILL).
- **Kiểu chữ và màu:** text style hoặc cỡ chữ khác cho cùng một chữ; màu khác ảnh native; fill hoặc stroke SOLID không bind variable ở chữ, icon, nền thẻ (khung layout bọc không màu thì bỏ qua); biến bind nhầm nghĩa (`pitfalls.md` 3.5).
- **Ảnh raster:** méo, crop mất chủ thể, mờ do phóng lớn.
- **Layer rác:** layer rỗng, trùng, đang hiện nhưng nằm ngoài vùng cắt, node ẩn thừa do lô dựng để lại, tên kiểu scratch hoặc copy.

**Bốn mức.** Mỗi phát hiện được xếp đúng một mức:

| Mức | Nghĩa | Việc kế tiếp |
|---|---|---|
| A | Sai rõ so với app, có bằng chứng | Sửa. Nêu node, frame, cách sửa gợi ý, và sửa ở đâu (trực tiếp ở frame responsive, hay ở nguồn rồi nhân lại) |
| B | Xấp xỉ **đã biết**: nằm trong bảng "lệch có chủ ý / dựng xấp xỉ" của spec dựng, và nay vẫn còn | Giữ. Không báo như lỗi mới. Xác nhận còn đó hay đã hết |
| C | Kế thừa từ frame nguồn: nguồn sai nên mọi cỡ sai | Sửa ở nguồn rồi nhân lại, hoặc sửa tay cả hai. Nếu designer coi là chấp nhận được thì hạ xuống mức khác ở bản gộp |
| D | Cần designer nhìn hoặc quyết; chưa đủ bằng chứng để gọi là lỗi | Viết thành **câu hỏi có/không**, kèm node. Không đoán |

Nguyên tắc xếp mức: không chắc thì D. Mức A phải có bằng chứng đọc được (giá trị script hoặc ảnh đã nhìn), không dựa vào báo cáo của lô dựng.

## 4. Hai chặng

Mỗi nhóm màn đi qua hai chặng, theo thứ tự. Chặng 0 (ánh xạ) làm trước.

**Chặng 0, bảng ánh xạ:** mỗi frame responsive ghép với frame nguồn (tìm theo tên và theo cấu trúc) và ảnh native tương ứng. Frame không ánh xạ được thì ghi rõ "không có nguồn" hoặc "không có ảnh native". Ghi lên bảng đầu file kết quả.

**Chặng 1, script** (`scripts/figma-frame-lint.js`, qua `use_figma`, chỉ đọc):

| Bắt được | Bỏ sót |
|---|---|
| Chữ thừa, thiếu, khác so với nguồn; text style, cỡ chữ, biến màu lệch | Node bị override ẩn đi (script bỏ qua node ẩn) và màu bên trong instance (không lint); chữ đang hiện trong instance vẫn được so |
| Instance khác component, khác thuộc tính, bị kéo méo so với main component | Chữ lệch app mà nguồn cũng lệch (script so với nguồn, không so với app) |
| Số lẻ (cỡ chữ, bo góc, độ dày nét); SOLID không bind (không tính chữ: chữ có fill thô chỉ lộ qua styleDiff khi lệch nguồn); layer rỗng, tên rác, tên mặc định | **Màu bind sai nghĩa.** Biến sai nhưng đang bind vẫn qua (chấm radio gắn biến "chữ trên nền brand" thay vì "chữ trên nút chính") |
| Ảnh: scaleMode và tỉ lệ; con nằm ngoài vùng cắt | Ảnh méo hay mất chủ thể: script chỉ in số; kết luận cần ảnh |
| | Hậu quả của vị trí (radio nằm ngoài thẻ, bị che): script chỉ thấy "ABSOLUTE" |

Chạy theo nhóm 3 đến 7 cặp mỗi lệnh. Nhiễu của script nằm ở đầu file script và ở mục 10; người đọc kết quả phải lọc trước khi xếp mức.

**Chặng 2, bằng mắt.** Hai việc riêng:

- **(a) Mỗi MÀN một lần:** ảnh frame nguồn so với ảnh native. Mục đích là bắt lỗi kế thừa (mức C) một lần, khỏi đếm lại ở mọi cỡ.
- **(b) Mỗi frame responsive** so với ảnh native cùng state. Chỉ soi chữ, phần tử, component, icon, màu, ảnh; **không soi bố cục**. Mục còn nghi thì cố chốt bằng ảnh native và mã trước khi xếp D.

Bắt được ở chặng mắt mà script không bắt: màu chấm radio, băng trắng đè nền xám, radio nằm ngoài thẻ, tag lệch chỗ, crop cắt chi tiết, ảnh hero lộ mép khác sắc nền. Chặng mắt bỏ sót: chữ nhỏ ở ảnh thu nhỏ; frame không đưa vào lượt nhìn. Vì vậy báo cáo gộp phải có bảng độ phủ (mục 7): frame nào **chỉ qua script**.

Ảnh: gộp 3 đến 5 ảnh mỗi lượt; zoom vào chỗ cần soi thay vì tin ảnh cả frame. Số đo từ ảnh là số ước; không dùng để chốt (`pitfalls.md` 4.6).

## 5. Lô mẫu có frame gieo lỗi

Trước khi chạy song song, chạy một **lô mẫu**: một nhóm màn nhỏ (ví dụ một màn chi tiết và một paywall, nhiều cỡ) làm trọn cả hai chặng. Lô mẫu làm hai việc:

1. **Chứng minh độ nhạy.** Chọn **hai frame có lỗi đã biết** (gieo sẵn: frame mà người chạy lô đã biết có chỗ khác nguồn rõ ràng, ví dụ một thẻ bị bỏ chữ meta, một sheet mất tiêu đề) và đưa vào lô **không nói trước** là chỗ nào. Nếu lô bắt được cả hai thì cách làm đủ nhạy để chạy hàng loạt. Nếu bỏ sót thì sửa cách làm (mục 4) trước, chưa mở rộng.
2. **Rút nhiễu và khuôn.** Lô mẫu cho biết script nhiễu ở đâu (mục 10), một lô tốn bao nhiêu lượt, và khuôn file kết quả cần cột nào.

Đã đo ở lô mẫu của một app: hai frame gieo sẵn đều bị bắt cả bằng script và bằng ảnh; khoảng 31 lượt tool cho 18 frame cộng 2 nguồn (khoảng 1,7 lượt mỗi frame), trong đó 16 lượt là ảnh gộp. Lưu ý rút ra: nhiều chỗ khác của frame gieo nằm sẵn trong bảng xấp xỉ đã biết, nên độ nhạy đạt nhưng muốn tách "lỗi dựng" khỏi "đã biết" thì phải đối chiếu bảng của spec dựng.

Lô mẫu chạy xong thì designer hoặc agent soát xem khuôn; **sau đó** mới giao các lô còn lại (brief các lô sau chỉ ghi phần khác lô mẫu).

## 6. Chia lô, brief, file kết quả

**Chia lô theo nhóm màn, không theo cỡ.** Một lô nhận một nhóm màn xuyên mọi cỡ (ví dụ tất cả frame paywall chính ở 8 cỡ), vì lỗi kế thừa chỉ cần xét ở một lần (chặng 2a) và lô thấy các cỡ cạnh nhau. Chia theo nhóm màn của hàng trên canvas (xem `figma-build.md` mục 2). Cỡ lô: khoảng 15 đến 25 frame. Nhóm lớn thì tách theo màn.

**Brief 6 mục cho một lô:**

1. **Mục tiêu và lý do:** audit lỗi vẽ (không bàn UX) nhóm màn X trên page Y, so với bản điện thoại; chỉ đọc.
2. **Đã biết / đã loại trừ:** file, page, version Figma đem audit; mã cỡ và id section; cách nhận biết nhóm frame (nhãn hàng, y); chuẩn so theo thứ tự tin cậy (đường dẫn ảnh native, file chuỗi); những gì không phải lỗi (mục 10); bảng xấp xỉ đã biết (xác nhận còn hay hết, không bỏ qua); layer `Insets (guide)` đang ẩn: đúng, không báo.
3. **Đầu vào cụ thể:** danh sách frame (id, cỡ), nguồn đã biết, đường dẫn script chặng 1 kèm lưu ý nhiễu, file kết quả lô mẫu để xem khuôn.
4. **Ranh giới:** chỉ đọc Figma, không ghi, không dời, không ẩn, không tạo node tạm (kể cả clone để xem). Không ghi file trong repo, không chạy app. Chỉ ghi vào thư mục kết quả. Ngân sách lượt (mặc định không quá 45, vì lô audit phải xem nhiều ảnh (lô dựng 40, xem `figma-build.md` mục 7); tới khoảng 50 thì dừng và báo frame nào chưa qua chặng nào).
5. **Định dạng đầu ra:** file kết quả theo khuôn dưới; phần trả về cho phiên chính: số phát hiện theo mức, mọi mức A đầy đủ id, năm mục D đáng chú ý nhất.
6. **Quy tắc nguồn:** mỗi phát hiện có bằng chứng đọc được; không lấy báo cáo của lô dựng làm bằng chứng; chuỗi đúng lấy từ file chuỗi, không tìm thấy thì ghi "chưa có dữ liệu"; không chắc thì mức D.

**Khuôn file kết quả của một lô:**

1. Bảng ánh xạ (frame, nguồn, ảnh native).
2. Bảng phát hiện: `#`, frame id kèm cỡ, node id, loại (chữ, phần tử, component, kiểu chữ-màu, ảnh, layer rác), "app là gì, frame là gì", bằng chứng (số script, hoặc ảnh nào), mức. **Cùng một lỗi ở nhiều frame gộp một dòng**, liệt kê đủ frame.
3. Bảng frame: frame nào đã qua chặng 1, chặng 2b; frame nào không có mức A.
4. Xấp xỉ đã biết trong spec mà nay **không còn** (đã sửa).
5. Nhận xét về cách làm: bắt gì bằng script, bắt gì bằng mắt, nhiễu gặp phải, số lượt.

## 7. Gộp báo cáo

Một agent gộp nhận file của mọi lô và làm ra một báo cáo (khuôn: `audit-report-template.md`).

1. **Khử trùng lặp giữa các lô.** Một lỗi thấy ở nhiều lô (ví dụ cùng một chấm radio ở hai màn) chỉ đếm một lần ở màn chính của nó. Bảng tổng ghi quy ước đếm.
2. **Lô có ảnh native thắng lô không có.** Hai lô nói khác nhau về cùng một điều: theo lô dùng ảnh native hoặc mã hơn là lô chỉ có nguồn. Ghi rõ lô nào thắng và vì sao.
3. **Giữ lời dè dặt.** Chỗ lô ghi "tính từ số liệu, chưa xác nhận bằng mắt" hoặc "ước từ ảnh" thì giữ nguyên câu đó ở bản gộp, và không nâng mức.
4. **Bảng độ phủ.** Mỗi nhóm: số frame, số qua script, số đã nhìn ảnh, **danh sách id chỉ qua script**. Đây là phần để designer biết chỗ nào audit yếu.
5. **Mâu thuẫn giữa các lô nêu cả hai phía**, không tự phán. Ví dụ: hai lô đo cùng một vị trí ra hai số khác nhau nhưng cùng kết luận; hoặc hai lô dùng hai nguồn chuẩn khác nhau. Nếu mã giải quyết được thì ghi "đã gỡ bằng mã ở lượt soát" kèm bằng chứng (mục 8).
6. Mức B và C giữ trong báo cáo (B để thấy nó còn đó; C để designer quyết sửa ở nguồn).
7. Phần cuối: danh sách "đã kiểm và đúng với app" (để người đọc biết audit không chỉ đi tìm lỗi) và "xấp xỉ đã biết nay không còn".
8. **Kết luận một câu ở đầu:** khớp hay chưa khớp so với bản nào, bao nhiêu nhóm lỗi A, nặng nhất ở đâu, và câu "chưa đối chiếu bản đang phát hành" nếu đúng.

Không tự sửa số khi gộp. Số nào không khớp với lô gốc thì quay lại file lô.

## 8. Soát bản gộp

Bản gộp phải qua **một agent khác** trước khi tới designer (`pitfalls.md` 4.12): bản gộp từng đổi mức lỗi, trỏ nhầm số mục, rơi dòng. Agent soát:

- Đối chiếu từng dòng của bản gộp với file lô gốc: mức, id, số frame.
- Kiểm tổng: tổng theo nhóm cộng ra tổng cuối; số frame cộng trừ trùng khớp số frame trên page.
- **Kiểm chéo bằng mã** cho chỗ hai lô mâu thuẫn: tìm dòng mã chứng minh (ví dụ hằng số kích thước của một thành phần, nhánh `if` hiển thị một phần tử), rồi ghi kết quả vào mục mâu thuẫn. Chỗ mã không trả lời được thì giữ hai phía.
- Báo lỗi soát ra **danh sách sửa**; người gộp sửa rồi báo lại. Không để agent soát tự viết lại báo cáo.

Ở đợt đã đo, lượt soát bản gộp bắt được: số mục trỏ nhầm, một lỗi bị đếm hai lần, và hai số đo mâu thuẫn mà một dòng mã gỡ được (kích thước hình minh hoạ của một state).

## 9. Audit chỉ đọc

- Audit **không sửa gì**. Không ghi, không dời, không ẩn, không xoá, không tạo node tạm, kể cả clone để nhìn kỹ. Lô nào cần xem một node phóng to thì dùng `get_screenshot` hoặc đọc số.
- Sửa lỗi là **một lượt ghi riêng**, cần designer duyệt (`figma-build.md` mục 1). Lượt đó lưu version trước và sau, chỉ chạm frame được nêu, và sau đó lại soát độc lập.
- Mỗi lỗi mức A trong báo cáo ghi "sửa ở đâu" để lượt ghi biết sửa ở frame responsive hay ở nguồn.
- Mức C: nếu sửa ở nguồn, phải nhân lại hoặc sửa tay từng frame đã nhân; không sửa nguồn mà tưởng các bản nhân tự cập nhật.

## 10. Phát hiện "không phải lỗi" hay gặp

Để lô sau khỏi báo nhầm. Đây là dương tính giả đã gặp, không phải danh sách đầy đủ.

| Thứ bị báo | Vì sao không phải lỗi | Cách phân biệt |
|---|---|---|
| `outside-clip` trong vùng cuộn | Nội dung cuộn bị cắt cố ý | Chỉ để ý node nằm ngoài khung cắt mà không thuộc vùng cuộn |
| `sizeFlag` ở instance auto layout kéo rộng | FILL hoặc HUG hợp lệ | Mở node xem `layoutSizing`; chỉ lỗi khi tỉ lệ đổi mà không có FILL/HUG |
| `unbound-fill` ở khung bọc layout | Khung bọc cố ý không có màu | Chỉ đếm icon, nền thẻ, ảnh; chữ không gắn biến chỉ lộ qua styleDiff khi lệch nguồn |
| `extra` / `missing` nhiều ở instance | Nguồn dựng tay, frame dùng component (hoặc ngược lại) | Đọc tay, so cấu trúc; chữ và phần tử mới là bằng chứng |
| Hình giữ chỗ (bàn phím, thanh điều hướng) có ký tự lạ và nhiều fill không bind | Đã ghi trong bảng xấp xỉ | Ghi mức B, đừng đếm vào số lỗi |
| Phần tử ẩn theo spec ở cỡ đó (ví dụ top bar rút gọn, sidebar thành cố định) | Spec cho phép | Đối chiếu bảng luật theo cỡ |
| Chip hoặc nhãn có mặt ở state đang xử lý | Mã cho phép chip đó ở state này | Đọc nhánh `if` của màn, đừng suy từ state chính (`pitfalls.md` 3.2) |
| Một thứ ảnh native không hiện (ví dụ chỉ 2 trong 5 lợi ích) | Dải mờ ở đáy vùng cuộn che các hàng sau | Đọc file chuỗi và mã; xếp D nếu ảnh và chuỗi lệch |
| Tab hay trạng thái mà spec ghi "khoá" nhưng app không khoá | Spec sai tiền đề (`pitfalls.md` 4.3) | Tìm preview hoặc mã; app là chuẩn, không phải spec |
| Vùng bấm dưới 48 vì component gốc nhỏ hơn | Cỡ của component, không phải lỗi dựng | Ghi B hoặc D; sửa ở component |
| Nhãn "NHÁP" trong tên frame, tên frame mang tên của nguồn | Quy ước tên đang dùng | Chỉ báo nếu thiếu đuôi theo khuôn (lỗi cấu trúc, không phải lỗi vẽ) |
| `Insets (guide)` đang ẩn | Theo lệnh designer | Không báo |
| Ảnh native cho thấy ít hơn mã | Trạng thái chụp lúc hoạt ảnh hoặc bị che | Đọc mã; khung giữa hoạt ảnh không phải chuẩn (`pitfalls.md` 3.8) |

Khi gặp thứ mới trông giống lỗi nhưng đã biết không phải, thêm vào bảng này ở lần cập nhật skill sau.
