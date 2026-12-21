# Lớp input cho Tier 2 khi app dùng component tự dựng

File này dùng khi app không dựa vào component Material có sẵn (nút, chip, card, dòng sheet, tab đều tự vẽ). Component có sẵn thường đã có focus, hover và phím cơ bản; component tự dựng thì không, nên Tier 2 chạm gần hết thư viện giao diện của app. Đọc mục 1 để biết việc gì phải trả lời ở thiết kế, mục 3 để biết số đo thật và giới hạn của nó, mục 5 để biết chỗ designer phải chốt.

Mã tiêu chí và mã test nằm ở `google-criteria.md` (mục 3). Lớp input là các mã: `Drawable_Focus`, `Keyboard_Navigation`, `Keyboard_Shortcuts`, `Keyboard_Media_Playback`, `Keyboard_Exit`, `Context_Menus`, `Content_Zoom`, `Hover_States`, `Touch_Targets`, cộng `Keyboard_Send` nếu app là app giao tiếp. Ba lớp nội dung: **Google** (kèm URL ở `google-criteria.md`), **Đã đo** (một app, một emulator), **mặc định, designer chốt lại**.

## Mục lục

1. Bảng việc
2. Cách nối ở Compose (API Google nêu)
3. Số đo thật về Esc và Tab, và giới hạn
4. Hai board nên dựng
5. Va chạm cần designer chốt
6. Cách kiểm

## 1. Bảng việc

Cột "Thiết kế phải trả lời" là câu hỏi designer trả lời trên board. Cột "Dev nối ở đâu" chỉ nói chỗ chạm trong mã; tên API ở mục 2.

| Việc | Thiết kế phải trả lời | Dev nối ở đâu |
|---|---|---|
| Vòng focus (`Drawable_Focus`) | Một kiểu vòng focus chung cho mọi phần tử bấm được. Nó thấy rõ trên nền sáng, nền tối và trên nền có shader hoặc ảnh không? Vẽ bên ngoài hay bên trong viền (tránh bị cắt bởi `clip`)? Bo theo hình phần tử | Lớp vùng bấm dùng chung (nếu có), nút, chip, card, dòng danh sách, dòng sheet, tab, cụm nút tròn, thanh điều hướng |
| Hover (`Hover_States`) | Một lớp phủ chung cho mọi thứ bấm được, hay mỗi loại một kiểu? Hover và focus khác nhau thế nào khi cùng bật? Hover có đổi con trỏ không | Như trên |
| Thứ tự Tab và phím mũi tên (`Keyboard_Navigation`) | Mỗi màn một thứ tự. Mặc định theo vị trí đọc: header, nội dung, dock hoặc thanh dưới. Danh sách dài thì Tab vào một lần, mũi tên đi trong đó, không bắt Tab qua từng dòng. Enter hoặc Space kích hoạt | Mỗi màn chính và mỗi sheet |
| Phím tắt chuẩn (`Keyboard_Shortcuts`) | Ô nhập tự dựng có chọn hết, cắt, chép, dán, undo, redo không? Nếu app có Undo/Redo riêng cho phiên sửa thì phím tắt nối vào đâu | Ô nhập tự dựng, ô tìm kiếm, ô đổi tên, trình sửa văn bản |
| Phát lại bằng phím (`Keyboard_Media_Playback`) | Space phát hoặc tạm dừng khi không có ô nhập nào đang focus; mũi tên trái phải tua. Bước tua bao nhiêu giây (mặc định, designer chốt lại) | Player |
| Esc (`Keyboard_Exit`) | Mỗi loại màn một luật, xem bảng bên dưới | Mọi màn, mọi lớp phủ |
| Chuột phải (`Context_Menus`) | Menu nào mở bằng chuột phải? Nó cùng nội dung với menu mở bằng giữ lâu chứ? Hiện ở đâu so với phần tử được chọn | Danh sách, card, dòng điều hướng |
| Zoom nội dung (`Content_Zoom`) | Cái gì zoom được (thường là chữ đọc)? Bước, mức nhỏ nhất và lớn nhất. Có hiện chỉ báo mức zoom không (mặc định, designer chốt lại) | Màn đọc nội dung dài |
| Vùng bấm 48 (`Touch_Targets`) | Soát lại ở bố cục mới: co hàng, chip, tab cho máy hẹp là chỗ hay tụt dưới 48 dp | Mọi màn |

**Esc theo loại màn** (ví dụ lấy từ các hành vi Google liệt kê ở `Keyboard_Exit`; chi tiết từng app là mặc định, designer chốt lại):

| Loại màn | Esc làm gì |
|---|---|
| Sheet, dialog, menu, popover | Đóng, giữ nguyên nội dung phía sau |
| Thanh bên hoặc ngăn điều hướng dạng lớp phủ | Đóng |
| Tìm kiếm đang có chữ | Xoá chữ; lần Esc tiếp theo thoát tìm kiếm |
| Chọn nhiều | Bỏ chọn tất cả |
| Đổi tên hoặc sửa tại chỗ | Chưa đổi gì thì thoát; đã đổi thì hỏi bỏ thay đổi (mặc định, designer chốt lại; xem mục 5) |
| Màn có nút đóng (paywall, giới thiệu) | Như bấm nút đóng |
| Màn toàn màn hình có thể thu nhỏ (ví dụ ghi âm, phát video) | Thu nhỏ hoặc thoát toàn màn hình; không huỷ công việc đang chạy |
| Focus đang nằm trên một phần tử, không có lớp phủ | Bỏ focus bàn phím |

## 2. Cách nối ở Compose (API Google nêu)

Nguồn: https://developer.android.com/develop/ui/compose/touch-input/input-compatibility-on-large-screens (kiểm 21/12/2026), trừ khi ghi khác. Đây là danh sách tên API cho dev; skill không viết mã dài.

- **Focus:** `focusable()`, `focusGroup()`, `onFocusChanged`. Để vẽ vòng focus thì đọc trạng thái từ `onFocusChanged` hoặc từ `InteractionSource` rồi vẽ ở lớp dùng chung.
- **Phím:** `onKeyEvent` với `KeyEventType.KeyUp`, `isCtrlPressed`, `isAltPressed`, `isShiftPressed`, `isMetaPressed`. Skill adaptive của Google (xem `google-criteria.md` mục 15) khuyên thêm: dùng `onPreviewKeyEvent` cho phím phải chạy khi text field đang focus (vì `onKeyEvent` không thấy phím text field đã ăn), chỉ xử lý `KeyEventType.KeyDown` và bỏ qua lặp (`repeatCount`), Ctrl là modifier chính, không đè phím soạn chữ chuẩn, gắn handler đúng tầm (toàn app ở gốc, modal trong dialog hoặc sheet).
- **Hover:** `Modifier.hoverable(interactionSource)` phát `HoverInteraction.Enter` và `Exit`; `collectIsHoveredAsState()`; `Modifier.clickable` đã "implicitly hoverable". Đổi con trỏ: `Modifier.pointerHoverIcon` (và `stylusHoverIcon`) với `PointerIcon`. Nguồn: https://developer.android.com/develop/ui/compose/touch-input/user-interactions/handling-interactions.md.txt và https://developer.android.com/reference/kotlin/androidx/compose/ui/input/pointer/package-summary.md.txt
- **Chuột phải:** trang input của Google vẫn hướng dẫn `View.OnContextClickListener` qua `AndroidView`; không thấy modifier Compose riêng cho right-click. Cách thuần Compose dùng `Modifier.pointerInput` và `PointerEvent.buttons.isSecondaryPressed` (`PointerButtons.isSecondaryPressed`, "right mouse button") là **suy luận của người viết, không phải khuyến nghị của Google**; dev tự thử và ghi kết quả.
- **Ctrl+cuộn:** `pointerInput` với `PointerEvent`, `PointerType`, `PointerEventType` (Scroll). Việc dùng sự kiện Scroll cho Ctrl+cuộn là suy luận của người viết từ danh sách kiểu sự kiện "press, move, scroll, release" của trang input. Pinch trên trackpad: chưa có dữ liệu về API cụ thể.
- **Keyboard Shortcuts Helper (bảng phím hiện khi bấm Meta+/):** không có API thuần Compose trong trang. Dùng `Activity.onProvideKeyboardShortcuts(data, menu, deviceId)` với `KeyboardShortcutGroup` và `KeyboardShortcutInfo` (framework, API 24 trở lên); mở từ code bằng `requestShowKeyboardShortcuts()` trên Activity. Nguồn: https://developer.android.com/develop/ui/compose/touch-input/keyboard-input/keyboard-shortcuts-helper.md.txt . Skill của Google ghi mỗi mục trong helper phải có handler khớp.
- **Vùng bấm 48:** không có API riêng trong nguồn đã đọc; làm bằng cỡ tối thiểu của vùng bấm ở lớp dùng chung.

## 3. Số đo thật về Esc và Tab, và giới hạn

**VD (app mẫu), đã đo** ở một app mẫu, khung S và T10 trên emulator API 34, bản debug có dữ liệu giả, phím gửi bằng `adb shell input keyevent`:

- `Esc` (`keyevent 111`) không rơi về Back. App không phản ứng ở: màn chi tiết, cài đặt, sheet menu, thanh bên, màn ghi âm toàn màn hình. Back thì đóng đúng ở bốn chỗ đã thử (chi tiết, cài đặt, sheet menu, thanh bên).
- `Tab` ba lần thì focus nằm ở taskbar hệ thống, không thấy vòng focus nào trong app.
- Mũi tên và Enter: chưa kết luận được.
- Suy ra (chưa thử): trạng thái đang sửa văn bản cũng không tự nhận luật Back của app.

App mới phải tự thử; kết quả `rg` rỗng (không có `onKeyEvent`) chỉ nói app chưa nối phím, không thay cho thử bàn phím thật.

**Giới hạn của phép đo (đọc kỹ trước khi dùng số này):**
- Phím gửi qua `adb` có thể đi đường khác với bàn phím vật lý. Chưa kết luận được trước khi thử bàn phím thật.
- Mới thử một bản Android và một emulator.
- Với app khác: đo lại. Kết quả "Esc không làm gì" là điều kiện của app đã đo (không có `onKeyEvent` nào). App đã có handler sẽ khác.
- Phép đo này không thay `T-Keyboard_Exit` và `T-Keyboard_Navigation` của Google; hai mã đó cần chạy bằng bàn phím thật.

Cách đo để lặp lại: mở màn cần thử, gửi phím, ghi (màn, phím, kết quả nhìn thấy, màn đang focus). Với Back dùng `keyevent 4` làm đối chứng. Ghi điều kiện đo vào báo cáo.

## 4. Hai board nên dựng

1. **Board trạng thái của component.** Một hàng một component (nút chính, nút phụ, nút icon, chip, tab, card, dòng danh sách, dòng sheet, ô nhập). Cột: mặc định, hover, focus, hover cộng focus, nhấn, vô hiệu. Dựng trên nền sáng, nền tối, và trên nền có ảnh hoặc shader nếu app có. Ghi cạnh mỗi hàng: vòng focus vẽ ở đâu, độ dày, màu theo token nào, hover đổi gì. Dùng token của app, không số thô.
2. **Board bảng phím theo màn.** Một bảng cho mỗi loại màn: thứ tự Tab, phần tử nhận focus đầu tiên khi mở màn, mũi tên làm gì ở từng vùng, phím tắt, Esc, Space. Thêm sơ đồ đánh số thứ tự Tab lên ảnh màn. Ghi riêng chỗ chưa chốt.

Hai board này là bàn giao cho dev; dev không đoán được thứ tự Tab hay hình vòng focus từ ảnh tĩnh của màn.

## 5. Va chạm cần designer chốt

Bốn chỗ dưới đây app nào có component tự dựng cũng gặp. Google không nêu cách giải; đề xuất là **mặc định, designer chốt lại**.

| Va chạm | Hai phía | Đề xuất mặc định |
|---|---|---|
| Esc khi đang sửa, so với luật Back của app | Google `Keyboard_Exit` nêu "huỷ đổi tên/sửa không lưu". Nhưng nếu luật Back của app là "thoát và lưu" hoặc "thoát và hỏi" thì Esc làm khác Back | Mặc định, designer chốt lại (dùng chung với `plan-template.md`): chưa đổi gì thì thoát; đã đổi thì hỏi bỏ thay đổi. Phương án khác: bỏ focus trước, lần Esc sau mới huỷ. Designer chọn một và ghi vào bảng phím |
| Menu của thao tác chạm là bottom sheet, so với context menu nổi cho chuột phải | `Context_Menus` đòi mở bằng chuột phải; `UI_Secondary_Elements` đòi context menu hiện cạnh phần tử đã chọn. Bottom sheet phủ nửa cửa sổ rộng không giữ ngữ cảnh | Chạm giữ vẫn mở sheet ở cửa sổ hẹp; chuột phải ở cửa sổ rộng mở menu nổi cùng nội dung, neo vào phần tử. Cần vẽ menu nổi (một component mới) |
| Esc ở màn toàn màn hình đang chạy việc (ghi âm, phát) | Esc là "thoát", nhưng thoát có huỷ việc đang chạy không | Thu nhỏ, không huỷ việc; huỷ luôn qua nút riêng |
| Tab và nút đóng lớp phủ | Focus có bị nhốt trong sheet đang mở không | Nhốt trong sheet khi mở; Esc trả focus về phần tử đã mở nó |

## 6. Cách kiểm

- Mỗi hàng ở mục 1 có một dòng kiểm: thao tác, kết quả mong đợi, kết quả đo, máy và bàn phím dùng.
- Tab: đi hết một màn bằng Tab và Shift+Tab, mỗi bước có vòng focus nhìn thấy; không có phần tử bấm được bị bỏ sót; không có bẫy focus; focus không thoát ra khỏi app trừ khi cuối vòng.
- Esc: thử ở mọi loại màn ở bảng mục 1, ở cả hai chế độ sáng tối.
- Chuột: bấm, chọn, cuộn dọc và ngang (`T-Mouse_Trackpad_Basic`). Hàng cuộn ngang và pager cần cách khác ngoài vuốt, vì chuột không vuốt được: nút hoặc phím mũi tên.
- Báo cáo ghi rõ dòng nào đo bằng `adb` và dòng nào bằng bàn phím thật.
