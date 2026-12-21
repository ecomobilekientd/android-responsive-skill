# Ca đã làm: một app ghi âm và ghi chú

Đọc file này để thấy một đợt responsive thật đi qua những bước nào, chỗ nào chệch khỏi plan ban đầu và vì sao. Đây là một ca của một app, không phải khuôn bắt buộc: designer app khác có thể chọn khác. Phần dựng Figma và audit chỉ tóm tắt; chi tiết lỗi nằm ở `references/pitfalls.md`, chi tiết bố cục ở `references/layout-patterns.md`.

Ba lớp nội dung giữ nguyên như mọi file khác: **Google**, **Đã đo**, **Mặc định, designer chốt lại**. Ở file này, điều designer chốt được ghi là "designer chốt"; điều agent tự lấy để đi tiếp ghi là "mặc định, chưa duyệt".

## 1. App

App mẫu là một app ghi âm và ghi chú, giao diện Compose tự dựng. Toàn bộ component là tự dựng, không dùng component Material có sẵn. Có các loại màn: danh sách kèm sidebar thư mục kiểu đẩy, màn chi tiết có player, màn ghi âm toàn màn hình, onboarding có hero, paywall, splash, settings, họ sheet.

Hiện trạng lúc bắt đầu: không khoá hướng, một Activity tự xử lý `configChanges` nên không dựng lại khi xoay, chưa có `WindowSizeClass` hay thư viện adaptive. Bản demo của app dùng dữ liệu giả, không phải bản phát hành; chuyện này ảnh hưởng tới mọi kết luận về state (mục 6).

Mục tiêu: tối thiểu Tier 2 "Adaptive optimized" của Google. Nguồn và ngày tra tiêu chí: xem `references/google-criteria.md`.

## 2. Designer chốt gì và vì sao

Ba điểm designer chốt hướng. Đây là lựa chọn của app mẫu, không phải điều Google bắt buộc.

| Điểm | Designer chốt | Vì sao | Đánh đổi |
|---|---|---|---|
| Xoay ngang | Mở xoay ngang cả trên điện thoại | Người dùng hay xoay máy lúc đang ghi. Bài test xoay của Tier 3 chỉ chạy trên thiết bị smallest width từ 600 và Google không có câu nào bắt điện thoại phải xoay, nên đây là mức cao hơn Google đòi | Mọi màn cần đáp án cho cửa sổ thấp, insets cạnh bên phải xử lý, state gõ chữ phải vừa khi bàn phím mở. Bù lại: không cần khoá hướng theo cỡ màn, bố cục cửa sổ thấp dùng chung cho điện thoại nằm ngang, foldable chia đôi và cửa sổ desktop kéo thấp |
| Danh sách và chi tiết | Hai pane ở cửa sổ rộng | Danh sách mở chi tiết là ca kinh điển của list-detail. Phương án lùi là một pane giới hạn bề rộng | Thêm một bố cục cho màn phức tạp nhất và một bảng ca hành vi phải trả lời. Tiêu chí của Google chỉ ghi "nhiều pane khi phù hợp", không bắt buộc |
| Chuyển động lúc xoay | Làm chuyển động khi xoay | Yêu cầu của designer. Google không có tiêu chí nào về việc này, nên đây là phần app làm thêm | Hai lớp chồng nhau (hoạt ảnh xoay của hệ thống và chuyển động trong app), lớp hệ thống có thể che lớp của app; chỉ làm được khi Activity không dựng lại; cần thử trên máy thật |

Điều quan trọng: đây là chốt hướng, chưa chốt UI. Bố cục, số và chuyển động của từng màn vẫn phải qua designer. Một lần agent từng nhầm "chọn hướng" thành "chốt số" (ghi bề rộng pane thành quyết định); xem `references/pitfalls.md` mục 4.7.

## 3. Mặc định agent tự lấy (chưa duyệt)

Khi designer yêu cầu chạy tiếp mà không chốt từng điểm, agent lấy khuyến nghị của plan làm mặc định để dựng. Tất cả mang nhãn "mặc định, chưa duyệt", và designer sẽ sửa tay sau.

| Điểm | Mặc định đã lấy |
|---|---|
| Điện thoại nằm ngang rộng từ 840 dp (914 × 411) | Một pane khi cao dưới 480; hai pane chỉ khi rộng từ 840 và cao từ 480 |
| Sidebar | Cột cố định từ 1200; kiểu đẩy ở dưới mốc |
| Sheet và thẻ nổi | Giới hạn bề rộng cho cả họ; Settings thành thẻ giữa; vị trí bám đáy hay nổi giữa chọn trên khung |
| Onboarding, paywall | Hai cột từ Expanded và ở cửa sổ thấp; một cột giữa ở Medium |
| `Esc` khi đang sửa nội dung | Chưa đổi gì thì thoát; đã đổi thì hỏi bỏ thay đổi (xem `references/input-layer.md` mục 5) |
| Menu ngữ cảnh | Giữ bottom sheet cho chạm; thêm menu nổi cho chuột phải và Medium trở lên |
| Zoom nội dung | Chỉ cho chữ ở màn chi tiết |
| Pane chi tiết khi chưa chọn mục | Empty state, không tự mở mục mới nhất |
| Số bố cục (cột đọc 600, sheet 480, cụm điều khiển 400, pane danh sách 400, nút chính 360, cụm hai cột 960, lề 16/24/32) | Số làm việc, designer chốt lại |

Ba khung chỉ dự định "soát bằng ảnh" (desktop, tablet dọc, cửa sổ hẹp) cũng được dựng theo luật mặc định suy từ các mốc sẵn có, designer chưa duyệt luật đó.

## 4. Trình tự thực tế

1. **Tra tiêu chí Google và quét repo.** Ra một bảng khoảng cách theo tiêu chí (Tier 3 và Tier 2), mỗi dòng có cột Ai làm và Test. Một số dòng không áp dụng (camera, media projection, gửi tin bằng Enter), ghi lý do.
2. **Viết plan.** Theo khuôn `references/plan-template.md`: định nghĩa xong, mốc thời hạn, hiện trạng, nguyên tắc, token, bố cục theo màn, input, bảng chốt, câu hỏi dev, giai đoạn hai nhánh (thiết kế rồi port). Plan ghi sẵn luồng board HTML, designer chốt, rồi mới lên Figma.
3. **Đo bản hiện tại ở 9 khung** trên emulator API 34. Không sửa code. Kết quả đã làm lệch ba giả định của plan viết trước đó:
   - Cửa sổ thấp mới là chỗ vỡ nặng nhất, điện thoại dọc không màn nào vỡ, cửa sổ rộng phần lớn là giãn và trống.
   - Sheet đã bị Material 3 giới hạn 640 dp sẵn, nên việc không phải "thêm giới hạn từ đầu" mà là chọn số và sửa lớp mờ hẹp theo sheet.
   - Bàn phím ở khung thấp chừa 97 đến 122 dp; thanh 3 nút và tai thỏ chiếm cạnh bên 48 và 45 đến 52 dp.
   Giới hạn của số đo: một emulator tablet đổi cỡ màn hình để ra năm khung rộng, chưa có máy thật, phím gửi qua adb, một số số là ước từ ảnh. Sáu ảnh hỏng cần chụp lại.
4. **Sửa plan theo số đo**, rồi dựng thẳng lên Figma (mục 5).
5. **Audit bản Figma so với app.** Mục 5.

## 5. Dựng Figma và audit (tóm tắt)

Dựng: designer yêu cầu chạy thẳng tới Figma, nên agent nhân bản frame điện thoại sẵn có rồi xếp lại, ra **138 frame Light theo 8 cỡ**. Các frame xếp thành page theo cỡ màn.

Audit: so toàn bộ frame với app, ra **21 nhóm lỗi mức A (sai rõ), 15 nhóm mức C (kế thừa từ frame nguồn), 29 nhóm B và 32 câu hỏi D**. Danh mục lỗi đã gom ở `references/pitfalls.md`.

Chi tiết dựng: `references/figma-build.md`; chi tiết audit: `references/figma-audit.md`; khung và insets: `references/frames-and-insets.md`. File này không lặp lại.

## 6. Điều đi chệch plan ban đầu

| Plan ban đầu | Thực tế | Lý do |
|---|---|---|
| Mỗi màn có board HTML, designer chốt, rồi mới lên Figma | Bỏ bước board HTML và cổng chốt từng board; dựng thẳng Figma | Lệnh của designer: chạy liên tục tới khi bản cuối lên Figma, designer sửa tay sau |
| Dựng Light và Dark | Chỉ dựng Light | Designer: không cần Dark cho bản responsive |
| Ba khung (desktop, tablet dọc, cửa sổ hẹp) chỉ soát bằng ảnh | Cũng dựng frame | Designer yêu cầu dựng nốt; luật dựng là mặc định suy từ mốc có sẵn, chưa duyệt |
| Mỗi lượt ghi Figma có designer duyệt | Chạy liền, bù bằng audit độc lập | Đã nêu trong lệnh; lượt audit thay cổng duyệt từng lượt |

## 7. Bài học

1. **Đo trước, rồi mới sửa plan.** Plan viết trước số đo đã sai ở ba chỗ (mục 4 bước 3). Plan nào chưa có số đo thì chỉ là giả thuyết.
2. **Xét chiều cao trước bề rộng.** Điện thoại 360 dp nằm ngang (800 × 360) vỡ nặng nhất; 914 × 411 là khung kiểm câu hỏi rộng hay cao.
3. **Tách chốt hướng và chốt UI.** Ba quyết định của designer là hướng. Mọi số bố cục vẫn là mặc định cho tới khi designer duyệt.
4. **Bỏ bước board là đánh đổi.** Nhanh hơn, nhưng lỗi bị kế thừa từ frame nguồn sang mọi cỡ và chỉ lộ ở audit. Audit frame nguồn trước khi nhân bản sẽ rẻ hơn audit sau.
5. **Hai lượt soát độc lập**, một bằng script (cấu trúc) và một bằng mắt, do agent khác làm. Agent dựng tự chấm bài sẽ bỏ sót lỗi màu, lệch tâm, crop.
6. **Kết quả đo bản demo không nói gì về bản phát hành.** Bản demo tự xử lý `configChanges`, dữ liệu giả; hỏi dev bản phát hành giữ state bằng gì.
7. **Ghi mọi số kèm nguồn đo** (cây UI, `dumpsys`, ước từ ảnh) và nói rõ chưa có máy thật. Số ước từ ảnh không dùng để chốt.
8. **Giữ nhãn lớp trong mọi file.** Plan và spec lẫn lộn giữa yêu cầu của Google, số đã đo và mặc định là lỗi dễ gây hiểu nhầm nhất cho người đọc sau.
