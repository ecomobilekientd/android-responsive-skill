---
name: android-responsive
description: "Lên plan, thiết kế, dựng Figma, audit và bàn giao bản responsive đa màn hình cho app Android (Jetpack Compose) theo 'Adaptive app quality guidelines' của Google, đạt tối thiểu Tier 2 (Adaptive optimized). Dùng skill này mỗi khi người dùng nhắc tới responsive, adaptive, đa màn hình, large screen, tablet, foldable, máy gập, Chromebook, desktop windowing, xoay ngang, landscape, split-screen, multi-window, window size class, two-pane hay list-detail, Tier 1/2/3 hay 'level 2' của Google, huy hiệu large screen của Google Play, hạn Play bắt buộc cho foldable, hoặc hỏi 'app này lên tablet có vỡ không', 'cần làm gì để đạt chuẩn màn hình lớn', 'dựng bản tablet lên Figma', 'audit bản responsive trên Figma so với app'. Dùng cả khi họ chỉ xin một phần, ví dụ bảng tiêu chí Google, bộ khung cần vẽ, đo bản hiện tại trên emulator, plan, soát frame Figma, ghi chú port Compose. Không dùng cho iOS, web, hay việc chỉ sửa một màn điện thoại dọc."
---

# Responsive đa màn hình cho app Android

Mục tiêu: một app Android chạy đúng ở mọi cỡ cửa sổ (điện thoại dọc và ngang, cửa sổ chia đôi, foldable, tablet, desktop) và qua được các bài test Tier 3 và Tier 2 của Google, với một file Figma bàn giao mà dev port được sang Compose.

Skill này gom lại một đợt làm thật: đo một app ở 9 khung, viết plan, dựng 138 frame trên Figma, rồi audit lại toàn bộ so với app. Những gì đợt đó làm sai cũng nằm ở đây, trong `references/pitfalls.md`.

Skill không quyết thay designer. Có xoay ngang trên điện thoại không, có làm hai pane không, sheet bám đáy hay nổi giữa: đó là quyết định của designer. Agent đề xuất kèm lý do và đánh đổi, designer chốt, rồi agent mới ghi thành luật.

## Ba lớp nội dung, không trộn

Mọi con số và luật trong plan, spec và trên Figma thuộc một trong ba lớp. Trộn chúng là cách đợt làm việc đi sai nhanh nhất, vì mặc định của agent sẽ bị đọc như yêu cầu của Google.

| Lớp | Là gì | Viết thế nào |
|---|---|---|
| Google | Tiêu chí, ngưỡng, mốc thời hạn của Google | Kèm URL và ngày tra. Không viết từ trí nhớ: tiêu chí đã đổi tên và đổi mã ít nhất hai lần |
| Đã đo | Số đo thật trên app, emulator, ngày cụ thể | Kèm điều kiện đo và nguồn số (cây UI, `dumpsys`, hay ước từ ảnh) |
| Mặc định làm việc | Số hoặc luật agent tự chọn để đi tiếp | Luôn mang nhãn "mặc định, designer chưa duyệt" cho tới khi designer chốt |

## Cần có

- Repo của app (đọc được manifest, mã Compose, file chuỗi). Không có repo thì chỉ làm được phần thiết kế, và phải nói rõ phần hiện trạng là suy đoán.
- Emulator Android hoặc máy thật cho bước đo. Không có thì dừng ở plan nháp và ghi các số còn thiếu.
- Figma MCP (`use_figma`, `get_screenshot`, `save_file_version`) cho bước dựng và audit. Trước mỗi lệnh `use_figma`, đọc skill `figma-use` của plugin Figma chính thức nếu có.
- Nếu app viết toàn bộ bằng Compose và dùng Navigation 3: Google có skill adaptive chính thức cho phần viết mã (xem cuối `references/google-criteria.md`). Skill này lo phần Google không phủ: quy trình thiết kế, điện thoại nằm ngang, dựng Figma, audit, mốc Google Play.

Đọc theo nhu cầu, đừng nạp hết một lượt:

| File | Đọc khi |
|---|---|
| `references/google-criteria.md` | Bước 1. Bảng tiêu chí Tier 3 và Tier 2, mã test, window size class, thiết bị tham chiếu, Android 16/17, mốc Google Play |
| `references/frames-and-insets.md` | Bước 2, 3 và 4. Bộ 9 khung, phần dùng được sau insets, bàn phím |
| `references/baseline-audit.md` | Bước 2. Quét repo và đo bản hiện tại trên emulator |
| `references/plan-template.md` | Bước 3. Khuôn plan và danh sách câu hỏi cho designer, cho dev |
| `references/layout-patterns.md` | Bước 3 và 4. Bố cục theo loại màn và theo lớp cửa sổ, ca hành vi của hai pane |
| `references/input-layer.md` | Bước 3 và 4. Focus, hover, bàn phím, chuột |
| `references/rotation-motion.md` | Khi app làm chuyển động lúc xoay hoặc đổi cỡ cửa sổ |
| `references/figma-build.md` | Bước 5. Cấu trúc page, cách dựng, chia lô, soát sau khi dựng |
| `references/figma-audit.md`, `references/audit-report-template.md` | Bước 6. Audit frame so với app |
| `references/compose-port.md` | Bước 7. Ghi chú port cho dev |
| `references/pitfalls.md` | Trước bước 4, 5 và trước khi giao việc cho agent con |
| `references/worked-example.md` | Khi cần thấy một ca trọn vẹn |
| `scripts/figma-frame-lint.js` | Bước 5 và 6. So frame với frame nguồn (chữ, instance, fill không gắn biến) qua `use_figma`, chỉ đọc. Không kiểm lưới hay số frame |

## Thư mục làm việc

Đặt cạnh tài liệu của app, hoặc nơi designer chỉ:

```
responsive/plan.md            plan (khuôn ở references/plan-template.md)
responsive/google-criteria.md bản tra Google của lượt này, có ngày
responsive/baseline.md        số đo bản hiện tại
responsive/figma-build.md     spec dựng: luật theo cỡ, kiểm kê frame, chỗ dựng xấp xỉ
responsive/audit-<ngày>.md    báo cáo audit
responsive/decisions.md       chỉ ghi khi designer nói chốt
```

Nếu dự án đã có quy ước chỗ để tài liệu thì theo quy ước đó.

## Quy trình

### Bước 0. Đầu vào

Hỏi gọn trong một lượt những gì chưa biết, đừng hỏi lại điều đã nói:

1. Mục tiêu: Tier 3, Tier 2 hay cao hơn; có hạn nào (bản phát hành, hạn của Google Play).
2. Repo nào là bản thật: bản demo giao diện hay bản dev phát hành. Hai bản có thể khác manifest và cách giữ state.
3. Bàn giao cuối ở đâu: Figma, board HTML, hay thẳng mã.
4. Có emulator, máy thật nào; ai cầm máy.
5. Vùng không được đụng trong repo và trong file Figma.
6. Chỉ Light hay cả Dark cho bản responsive.

### Bước 1. Tra chuẩn Google

Đọc `references/google-criteria.md`, rồi mở lại các URL trong đó để kiểm bảng tiêu chí và mốc thời hạn còn đúng không. Ghi bản của lượt này vào `responsive/google-criteria.md` kèm ngày: không chép lại cả bảng, chỉ ghi ngày tra, các dòng áp dụng cho app và chỗ Google đã đổi so với file của skill. Không có mạng thì ghi nguyên câu "Chưa tra lại, dùng bản của skill (ngày ghi trong file)" ở đầu plan và trong mục Chưa rõ. Lý do phải tra lại: Google đã đổi tên bộ tiêu chí, đổi mã, thêm lớp cửa sổ và thêm hạn bắt buộc trong vòng một năm; plan viết theo trí nhớ sẽ dẫn mã không còn tồn tại.

Từ bảng tiêu chí, đánh dấu dòng nào không áp dụng cho app này và ghi lý do. Đó là cách đọc của người viết plan, không phải của Google, nên ghi rõ như vậy.

### Bước 2. Đo bản hiện tại

Theo `references/baseline-audit.md`: quét repo để biết app đang giả định gì (khoá hướng, đo theo màn hình, hero canvas cố định, insets, cách giữ state, input), rồi chạy app ở 9 khung của `references/frames-and-insets.md` và chụp mọi màn. Không sửa mã ở bước này.

Đo trước khi vẽ vì số đo quyết định thứ tự ưu tiên. Ở app mẫu, đo cho thấy điện thoại nằm ngang là chỗ vỡ nặng nhất, còn cửa sổ rộng phần lớn chỉ giãn và trống. Đo cũng cho thấy sheet đã bị Material giới hạn 640 dp, nên việc cần làm là chọn số, không phải thêm giới hạn từ đầu.

Kết quả: bảng mức nặng theo màn × khung, ảnh mốc, và danh sách việc cần máy thật. Không có emulator thì bước này mới xong một nửa: bảng quét repo đủ hạng mục, các ô đo ghi "chưa có dữ liệu", và plan phải nói rõ điều đó.

### Bước 3. Viết plan, rồi dừng cho designer chốt

Điền `references/plan-template.md`. Bản nháp gửi cổng 1 cần đủ: định nghĩa xong, hiện trạng, khung, ba bảng dưới đây, câu hỏi cho dev và mục chưa rõ; token, chuyển động, input chi tiết và giai đoạn có thể mới là dàn ý. Phần lõi của plan là ba bảng:

- Bảng khoảng cách: mỗi tiêu chí Tier 3 và Tier 2 một dòng, hiện thiếu gì, ai làm (thiết kế, giao diện, dev), test nào của Google chứng minh xong.
- Bảng bố cục theo màn × lớp cửa sổ, lấy khuôn từ `references/layout-patterns.md`. Mọi ô là đề xuất.
- Bảng "cần designer chốt": mỗi dòng một câu hỏi, một khuyến nghị, lý do và đánh đổi.

Thứ tự việc trong plan: Tier 3 trước (không vỡ, giữ state), rồi bố cục Tier 2, rồi lớp input. Tier 3 "for foldables" là hạn Google Play gần nhất (mốc ở `references/google-criteria.md`) nên không được để sau.

**Cổng 1.** Gửi plan cho designer và dừng. "Chọn hướng" khác "chốt UI": designer nói làm hai pane là chốt hướng, còn bề rộng pane và bố cục từng màn vẫn phải qua thiết kế. Chỉ ghi `decisions.md` khi designer nói chốt.

### Bước 4. Thiết kế theo cỡ

Luôn xét cả chiều cao. Mặc định của skill (designer chốt lại): cửa sổ cao dưới 480 dp dùng bố cục cửa sổ thấp dù rộng bao nhiêu, vì điện thoại nằm ngang rơi đúng vào đây. Google chỉ nêu ví dụ rộng Medium, cao Compact; với rộng Expanded, cao Compact thì Google không nói. Bản điện thoại dọc đã chốt thì giữ nguyên; chỉ thêm biến thể cho cửa sổ rộng hơn và thấp hơn.

Đi theo thứ tự: số dùng chung (bề rộng tối đa của cột đọc, sheet, cụm điều khiển, pane; lề) → cửa sổ thấp → cửa sổ rộng → chuyển động → input. Với mỗi nhóm màn, dựng một màn làm mẫu, designer duyệt, rồi mới làm các màn còn lại.

Mặc định (designer chốt lại): mỗi state có gõ chữ có một frame bàn phím mở ở khung thấp, và mỗi màn có nút chính phải cho thấy nút đó còn hiện ở khung 800 × 360.

### Bước 5. Dựng Figma

Theo `references/figma-build.md`. Tóm tắt những điều không được bỏ:

- Mỗi lượt ghi cần designer duyệt. Lưu version có tên trước và sau lượt ghi.
- Một page riêng. Khi bàn giao, nên xếp mỗi section là một cỡ màn hình, mỗi hàng là một nhóm màn, có nhãn hàng (hai kiểu xếp và lý do ở `references/figma-build.md` mục 2).
- Audit frame nguồn trước khi nhân bản. Lỗi ở nguồn sẽ nhân lên theo số cỡ.
- Ẩn, không xoá. Chỉ xoá đúng id nêu trong spec và ghi lại đã xoá gì.
- Chia lô theo section; bản mẫu trước, song song sau; mỗi lô có ngân sách lượt và điểm dừng.
- Sau mỗi đợt dựng có ba lượt soát, đều do agent khác với agent đã dựng: soát cấu trúc (số frame, lưới, tên, guide ẩn, so trước và sau; skill chưa kèm script cho lượt này, danh sách phép kiểm ở `references/figma-build.md`), so với frame nguồn bằng `scripts/figma-frame-lint.js`, và soát bằng mắt.
- Giữ bảng "lệch có chủ ý và dựng xấp xỉ" trong spec dựng. Thứ gì không có trong bảng mà khác bản điện thoại là lỗi.

**Cổng 2.** Designer xem page. Bản trên Figma chỉ là bản cuối khi designer xác nhận ổn định; trước đó gọi là nháp, kể cả khi đã đủ frame.

### Bước 6. Audit so với app

Theo `references/figma-audit.md`. Audit trả lời một câu: frame có vẽ đúng app không (chữ, phần tử, component, màu, ảnh, layer rác). Nó không chấm UX và không coi bố cục theo cỡ là lỗi.

- Chuẩn so là ảnh chụp native đúng commit và mã của app. Frame nguồn trên Figma không phải sự thật.
- Chạy một lô mẫu có gieo sẵn vài lỗi để chứng minh cách làm bắt được lỗi, rồi mới chạy các lô song song.
- Bốn mức: A sai rõ, B xấp xỉ đã biết, C kế thừa từ nguồn, D cần designer quyết.
- Gộp các lô thành một báo cáo theo `references/audit-report-template.md`, cho một agent khác soát bản gộp, rồi mới gửi designer.
- Audit chỉ đọc. Sửa lỗi là một lượt ghi riêng, cần designer duyệt.

**Cổng 3.** Gửi báo cáo, hỏi một câu: có sửa các lỗi mức A và C không.

### Bước 7. Bàn giao và port

Ghi chú cho dev đặt ngay trên canvas, dùng từ vựng Compose (Column, Row, Box, `BoxWithConstraints`, `WindowInsets.safeDrawing`, bề rộng tối đa). Phần port theo `references/compose-port.md`: nền, Tier 3, bố cục Tier 2, input Tier 2, nghiệm thu bằng đúng mã test của Google. Trước nghiệm thu, tra lại tiêu chí thêm một lần.

## Luật vàng

1. Bố cục theo cửa sổ app, không theo loại máy. Cửa sổ đổi cỡ được lúc đang chạy.
2. Màn con đo theo khung chứa nó, không theo cả màn hình. Màn đó có thể nằm trong một pane.
3. Luôn xét cả chiều cao. Cửa sổ thấp là một bố cục riêng, dùng chung cho điện thoại nằm ngang, foldable chia đôi trên dưới và cửa sổ desktop kéo thấp. Ngưỡng và thứ tự ưu tiên giữa cao và rộng là mặc định, designer chốt.
4. Không gì kéo giãn hết cửa sổ: cột đọc, nút, ô nhập, player, sheet đều có bề rộng tối đa.
5. Insets đủ bốn cạnh. Nền tràn viền; chữ và nút ở trong vùng an toàn.
6. Đo trước, vẽ sau. Số ước từ ảnh không dùng để chốt.
7. Số của Google luôn kèm nguồn và ngày. Thiếu thì ghi "chưa có dữ liệu".
8. Mặc định của agent luôn mang nhãn chưa duyệt.
9. Người dựng không tự chấm. Mọi đợt ghi có soát độc lập.
10. Báo cáo nói rõ chuẩn so là bản nào. Bản debug chưa chắc là bản trên store.

## Giao việc cho agent con

Việc nào trả về ảnh (Figma, emulator) thì giao cho một agent riêng và chỉ nhận về chữ cùng nhiều nhất một ảnh; ảnh trung gian làm đầy ngữ cảnh rất nhanh. Brief cho mỗi agent đủ sáu mục: mục tiêu và lý do, đã biết gì, đầu vào cụ thể (đường dẫn, id node), ranh giới (chỉ đọc hay được ghi, không chạm gì), định dạng trả về, quy tắc nguồn ("chưa có dữ liệu" thay vì đoán). Ghi ngân sách lượt cho mỗi brief: mặc định 40, lô audit 45 vì phải xem nhiều ảnh.

Khi nhiều đầu ra cùng khuôn (nhiều cỡ của một màn, nhiều lô audit), làm một bản mẫu trước, duyệt, rồi mới chạy song song; brief các lô sau chỉ ghi phần khác bản mẫu.

## Khi được hỏi "xong chưa"

Trả lời theo cổng, không theo số frame. Bản responsive xong khi: mọi dòng áp dụng trong bảng tiêu chí có kết quả test; designer đã xác nhận bản Figma ổn định; báo cáo audit không còn lỗi mức A mở; danh sách "cần máy thật" đã chạy. Thiếu cái nào thì nói rõ cái đó còn thiếu.
