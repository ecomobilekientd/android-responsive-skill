# Đo bản hiện tại trước khi vẽ (baseline audit)

Dùng file này ở bước đầu của đợt làm responsive, khi chưa vẽ gì: biết app hiện vỡ ở đâu, ở khung nào, nặng cỡ nào, để board và Figma vẽ đúng chỗ vỡ thay vì đoán. Bước này không sửa mã. Gồm năm phần: quét repo (mục 1), đo trên emulator (mục 2), khuôn bảng kết quả (mục 3), việc cần máy thật (mục 4), bài học (mục 5). Tên khung (P, S, PL, F1, F4, T10, T8d, D, H) xem `references/frames-and-insets.md`.

Ba nhãn như mọi file: **Google**, **Đã đo**, **Mặc định làm việc**. Các lệnh dưới đây là lệnh đã chạy thật trong một đợt đo (emulator Android API 34); cờ nào chưa thử thì ghi rõ "chưa thử".

## Mục lục

1. Quét repo: hạng mục và lệnh `rg` mẫu
2. Đo trên emulator
   - 2.1 Bộ emulator
   - 2.2 Dựng từng khung
   - 2.3 Ma trận màn × khung
   - 2.4 Mở từng màn không cần chạm tay
   - 2.5 Đọc insets, toạ độ và cỡ khung chứa
   - 2.6 Đo bàn phím ảo
   - 2.7 Phím qua adb
   - 2.8 Xoay giữa chừng và quay video
3. Khuôn bảng kết quả
4. Việc cần máy thật
5. Bài học đã rút

## 1. Quét repo: hạng mục và lệnh `rg` mẫu

Quét trước khi chạy emulator: kết quả cho biết nên đo cái gì. Lệnh dưới là mẫu; đổi đường dẫn và tên cho khớp repo. Mỗi dòng bảng kết quả quét ghi kèm file nguồn.

| Hạng mục | Cần tìm | Lệnh mẫu | Vì sao |
|---|---|---|---|
| Khoá hướng | `screenOrientation`, `resizeableActivity`, `minAspectRatio`, `maxAspectRatio` trong manifest | `rg -g '!**/build/**' -n -e 'screenOrientation' -e 'resizeableActivity' -e 'AspectRatio' --glob '*Manifest.xml'` | Khoá hướng quyết định có phải làm cửa sổ thấp trên điện thoại không, và có bị letterbox không. Quy tắc của Google về khoá hướng: xem `references/google-criteria.md` |
| Đổi cấu hình | `configChanges` của Activity | `rg -g '!**/build/**' -n 'configChanges' --glob '*Manifest.xml'` | Nếu Activity tự xử lý `orientation`, `screenSize`, `smallestScreenSize`, `screenLayout`, `density` thì không dựng lại khi xoay, và state `remember` còn nguyên. Kiểm danh sách có thiếu `keyboard`, `navigation` không (cắm bàn phím ngoài có thể dựng lại Activity: chưa kiểm) |
| SDK và thư viện | `compileSdk`, `targetSdk`, `minSdk`, phiên bản Compose | `rg -g '!**/build/**' -n -e 'compileSdk' -e 'targetSdk' -e 'minSdk' --glob '*.kts' --glob '*.gradle'` và `rg -g '!**/build/**' -n 'compose' gradle/libs.versions.toml` | Thư viện adaptive có thể đòi `compileSdk` và Compose mới hơn. Chưa kiểm là chưa kết luận |
| Hạ tầng adaptive | `WindowSizeClass`, `material3-adaptive`, `androidx.window`, `currentWindowAdaptiveInfo` | `rg -g '!**/build/**' -n -e 'WindowSizeClass' -e 'material3.adaptive' -e 'androidx.window' -e 'currentWindowAdaptiveInfo'` | Chưa có thì phải chọn thư viện hoặc tự dựng bằng `BoxWithConstraints` |
| Đo theo màn hình | Màn con đọc cỡ cả màn hình thay vì khung chứa | `rg -g '!**/build/**' -n -e 'screenWidthDp' -e 'screenHeightDp' -e 'LocalConfiguration' -e 'smallestScreenWidthDp' -e 'isTablet'` | Khi màn nằm trong pane, bề rộng của nó không còn bằng cửa sổ. Thay bằng `BoxWithConstraints` hoặc bề rộng pane |
| Hero vẽ trên canvas cố định | Toạ độ dp cứng trong hình vẽ rồi phóng cả khối | `rg -g '!**/build/**' -n -e 'Canvas' -e 'drawBehind' -e 'graphicsLayer.*scale' -e 'min\(.*/ *360'` rồi đọc từng hình | Hệ số phóng kiểu `min(rộng/360, cao/440)` không có trần và sàn thì hero co hẳn ở cửa sổ thấp và phình ở cửa sổ rộng. Ghi công thức, kèm trần và sàn nếu có |
| Sidebar, sheet, dialog tự dựng | `ModalBottomSheet`, `sheetMaxWidth`, `Dialog`, khung đẩy của sidebar | `rg -g '!**/build/**' -n -F -e 'ModalBottomSheet' -e 'sheetMaxWidth' -e 'Popup' -e 'Dialog('` | Material mặc định giới hạn bề rộng sheet (số đo ở app mẫu: 640 dp). Sheet tự tắt scrim của Material rồi vẽ lớp mờ riêng thì lớp mờ chỉ rộng bằng sheet |
| Cách giữ state | `ViewModel`, `rememberSaveable`, `remember` | `rg -g '!**/build/**' -c -F -e 'rememberSaveable' -e 'viewModel('` và `rg -g '!**/build/**' -n -F 'remember {'` ở các màn có nhập liệu | Bản demo giữ state vì Activity không dựng lại không có nghĩa bản phát hành giữ. Hỏi dev (xem lỗi 1.15 ở `references/pitfalls.md`) |
| Dịch vụ nền | Foreground service, loại, giữ mic hay camera khi mất focus | `rg -g '!**/build/**' -n -e 'foregroundServiceType' -e 'android:foregroundServiceType' --glob '*Manifest.xml'` | Tiêu chí multi-window về tài nguyên có thể liên quan; xem `references/google-criteria.md` |
| Input | `focusable`, `onKeyEvent`, `onPreviewKeyEvent`, `hoverable`, `Key.Escape`, `tooltip`, `FocusRequester` | `rg -g '!**/build/**' -n -e 'onKeyEvent' -e 'onPreviewKeyEvent' -e 'Key.Escape' -e 'focusable' -e 'hoverable' -e 'FocusRequester'` | Không có chỗ nào bắt phím thì `Esc` sẽ không làm gì. Ghi rõ lệnh đã chạy và kết quả rỗng, vì "rỗng" là một kết quả |
| Token bố cục | Lề, bề rộng tối đa, mốc chiều cao, mốc bề rộng | `rg -g '!**/build/**' -n -e 'margin' -e 'max-width' -e 'max_width' -e 'breakpoint' -e 'compact' tokens/` (đổi `tokens/` thành thư mục token của repo) (đổi thư mục theo nơi để token) | Token có mà chưa ai dùng thì ghi "có, chưa dùng". Một ngưỡng chiều cao riêng của app (nếu có) cũng ghi lại |
| Preview, test | `@Preview` với `widthDp`, `heightDp`, test ảnh chụp | `rg -g '!**/build/**' -c '@Preview'` và `rg -g '!**/build/**' -o -e 'widthDp ?= ?[0-9]+' -e 'heightDp ?= ?[0-9]+'` và `rg -g '!**/build/**' -n -e 'paparazzi' -e 'roborazzi' -e 'screenshot'` | Biết đã có bao nhiêu cỡ preview, có test ảnh chụp không |
| Insets | `enableEdgeToEdge`, `WindowInsets`, `safeDrawing`, `displayCutout`, `navigationBarsPadding`, `statusBarsPadding`, `imePadding` | `rg -g '!**/build/**' -n -e 'enableEdgeToEdge' -e 'safeDrawing' -e 'displayCutout' -e 'WindowInsets' -e 'navigationBarsPadding' -e 'statusBarsPadding' -e 'imePadding'` | Tách hai nhóm: chỗ dùng modifier đệm đủ các cạnh và chỗ tự đọc riêng một cạnh. Nhóm sau sẽ bỏ sót cạnh bên khi nằm ngang |

Mọi lệnh có `-g '!**/build/**'` để bỏ thư mục build (mã sinh ra làm nhiễu kết quả). Lệnh nhiều mẫu viết dạng `-e mẫu1 -e mẫu2`; không dùng dấu gạch đứng trong lệnh. Kết quả rỗng chỉ được ghi "không có" sau khi đã chạy lệnh đó với một mẫu chắc chắn có (ví dụ một tên hàm đã biết) và thấy nó ra kết quả: lệnh gõ sai cho kết quả rỗng giống hệt.

Cách ghi: một bảng "Hiện trạng" gồm cột hạng mục, kết quả, nguồn. Mặc định ghi `file:dòng` trong tài liệu làm việc của dự án; chỉ bỏ số dòng khi tài liệu đi ra ngoài repo. Phần nào repo này không trả lời được (ví dụ manifest của bản phát hành khác repo demo) thì ghi "chưa có dữ liệu" và chuyển thành câu hỏi cho dev.

Lưu ý: repo demo không nhất thiết là bản phát hành. Manifest, `targetSdk` và cách giữ state của bản phát hành có thể khác. Ghi rõ đang quét bản nào.

## 2. Đo trên emulator

### 2.1 Bộ emulator

VD (app mẫu): **Đã đo**: hai AVD API 34 `google_apis` arm64 đủ cho chín khung.
- Một AVD điện thoại (1080 × 2400 px) cho P, S, PL.
- Một AVD tablet (2560 × 1600 px, mật độ 320) cho T10 (cỡ gốc) và F4, F1, D, T8d, H (đổi cỡ màn hình).

Giới hạn: sáu khung trên AVD tablet dùng chung taskbar, tai thỏ và thanh hệ thống của một emulator, không phải của thiết bị tham chiếu. Chưa có khung nào dựng bằng chia đôi màn hình hay cửa sổ tự do. Bộ emulator foldable tham chiếu của Google chưa dùng. Số đo của bộ này là gần đúng cho bố cục, không thay được thiết bị thật.

Dùng bản **debug** của app, build ở một commit đã biết, và ghi commit đó (xem bài học 5.7). Cấp quyền trước khi chụp để hộp thoại quyền không lọt vào ảnh: `adb shell pm grant <package> android.permission.RECORD_AUDIO` (ví dụ với mic), tương tự cho quyền khác app cần. Đặt `adb shell settings put secure show_ime_with_hard_keyboard 1` để bàn phím ảo vẫn hiện khi emulator có bàn phím cứng.

Mọi lệnh kèm `-s <serial>`. Máy thật của người dùng có thể đang cắm: không chạy lệnh nào không có `-s`.

### 2.2 Dựng từng khung

VD (app mẫu): **Đã đo**, trên AVD tablet:

| Khung | Lệnh (đổi cỡ màn hình, rồi mật độ) | Kết quả dp cửa sổ |
|---|---|---|
| T10 | `wm size reset` và `wm density reset` | 1280 × 716 dùng được (sw800) |
| F4 | `wm size 2048x1536` và `wm density 320` | 1024 × 684 (sw768) |
| F1 | `wm size 1604x1604` và `wm density 320` | 802 × 718 (sw802) |
| D | `wm size 2560x1440` và `wm density 256` | 1600 × 816 (sw900) |
| T8d | `wm size 1280x2048` và `wm density 320` | 640 × 940 (sw640) |
| H | `wm size 640x1400` và `wm density 320` | 320 × 616 (sw320) |

Mỗi lệnh là `adb -s <serial> shell wm size <WxH>` và `adb -s <serial> shell wm density <số>`; chờ khoảng 4 giây sau khi đổi trước khi chụp. Quay về nguyên trạng bằng `wm size reset` và `wm density reset`.

Trên AVD điện thoại: S dựng bằng `wm density 480` rồi xoay ngang (800 × 360 dp). PL dùng mật độ mặc định của máy (420) rồi xoay ngang (914 × 411 dp). Xoay bằng `adb shell cmd window user-rotation lock 1` (ngang) và `lock 0` (dọc). Lệnh `settings put system user_rotation 1` **không** xoay được AVD điện thoại này (nhưng chạy được trên AVD tablet, sau khi đặt `accelerometer_rotation` về 0). Nếu lệnh này không hiệu quả trên máy của bạn thì thử lệnh kia.

Kiểm khung đã dựng đúng chưa, trước khi chụp (`dumpsys activity activities`):
```
adb -s <serial> shell dumpsys activity activities | rg -o 'sw\d+dp w\d+dp h\d+dp \d+dpi \w+ \w+ \w+' | head -1
adb -s <serial> shell dumpsys activity activities | rg -o 'mAppBounds=Rect\([^)]*\)' | head -1
```
Dòng đầu cho `sw`, `w`, `h` của app (đã trừ insets) và `land` hay `port`; dòng sau cho vùng app theo px. So với bảng ở `references/frames-and-insets.md` mục 3.

**Giới hạn của cách đổi cỡ màn hình** (`wm size`, `wm density`):
- Đây là ghi đè của màn hình, không phải cửa sổ app thay đổi cỡ. App thấy một màn hình có cỡ khác, nhưng taskbar, tai thỏ và các thanh hệ thống vẫn là của emulator gốc.
- Không có bản lề, tư thế gập, chia đôi màn hình hay cửa sổ tự do: bài kiểm "đổi cỡ cửa sổ lúc đang chạy" không làm được bằng cách này.
- Cỡ và mật độ đổi mà không dựng lại emulator nên một số app có thể dựng lại Activity. Ở app mẫu thì không (pid không đổi).
- Với khung D, mật độ 256 để ra 1600 dp từ 2560 px. Chọn mật độ cho ra dp mong muốn: dp = px × 160 / mật độ.

### 2.3 Ma trận màn × khung

Lập danh sách màn từ kiểm kê route của app (đọc mã điều hướng), không từ trí nhớ. **Mặc định làm việc, designer chốt lại:**
- P: mọi màn (đây là mốc so).
- S, PL, T10, F4, F1: mọi màn và mọi state quan trọng (state trống, đang xử lý, thiếu quyền, đang gõ chữ, sheet đang mở).
- D, T8d, H: bộ rút gọn đủ để thấy xu hướng (ví dụ: danh sách, sidebar, ghi âm, chi tiết, paywall, onboarding, settings, một sheet).
- Light chụp đủ; Dark chụp riêng các màn nền tối đổi bố cục. Designer của app mẫu sau đó quyết định không dựng Dark cho bản responsive; chụp Dark chỉ khi cần.

VD (app mẫu): 9 khung, khoảng 30 ảnh mỗi khung ở các khung chính và 11 ảnh ở D, T8d, H.

### 2.4 Mở từng màn không cần chạm tay

App debug nên có cách mở thẳng vào từng màn và state bằng extra của Intent, để chụp lặp lại được. Việc này là yêu cầu dựng bản debug, không phải của skill; nếu app không có thì xin dev thêm hoặc dùng chuỗi chạm.

Lệnh mở (mẫu, đổi package và Activity): `adb -s <serial> shell am start -S -n <package>/<Activity> --es splash 0 <extras>`. Cờ `-S` dừng app trước khi mở, để mỗi lần ra từ trạng thái sạch. Tên Activity đọc từ `aapt2 dump badging`.

Với màn cần chạm (ví dụ tab trong một màn), tìm toạ độ từ cây UI chứ không ghi cứng:
- `adb -s <serial> shell uiautomator dump /sdcard/u.xml` rồi `adb -s <serial> shell cat /sdcard/u.xml`.
- Lọc node theo `text` hoặc `content-desc` bằng regex, lấy `bounds="[x1,y1][x2,y2]"`, chạm tâm bằng `adb -s <serial> shell input tap <x> <y>`.
- Cuộn: `adb -s <serial> shell input swipe <x1> <y1> <x2> <y2> <ms>`.
- Chụp: `adb -s <serial> exec-out screencap -p > <tên>.png`.
- Chụp kèm cây UI cùng lúc: số đo sau này (mục 2.5) đọc từ file XML của đúng ảnh đó.

Ghi một bảng "recipe": tên màn, extras hoặc chuỗi chạm, thời gian chờ, ghi chú. Dùng lại được ở khung khác và ở đợt sau.

### 2.5 Đọc insets, toạ độ và cỡ khung chứa

Đổi px sang dp: `dp = px × 160 / mật độ`. Mật độ đọc bằng `adb -s <serial> shell wm density` (dòng cuối là mật độ đang dùng).

| Cần biết | Nguồn | Lệnh đã dùng |
|---|---|---|
| Cấu hình và vùng app | `dumpsys activity activities` | `rg -o 'sw\d+dp w\d+dp h\d+dp \d+dpi \w+ \w+ \w+'` và `rg -o 'mAppBounds=Rect\([^)]*\)'` |
| Thanh trạng thái, thanh điều hướng, tai thỏ, bàn phím (px) | `dumpsys window`, các dòng `InsetsSource` | Lệnh ở khối mã `bash` ngay dưới bảng |
| Tai thỏ tự nhiên | `dumpsys display` | `rg -o 'cutout DisplayCutout\{insets=Rect\([^)]*\)'` (in `boundingRect` ở hướng tự nhiên, không in hình chữ nhật đã xoay) |
| Overlay thanh điều hướng, tai thỏ đang bật | `cmd overlay list` | `adb shell cmd overlay list` rồi đọc các dòng `navbar` và `cutout` (dấu `[x]` là đang bật) |
| Kiểu thanh điều hướng | `settings` | `adb shell settings get secure navigation_mode` (2 là cử chỉ; giá trị khác: chưa thử) |
| Cỡ phần tử thật | cây UI | `uiautomator dump`, đọc `bounds` của node cần đo, chia mật độ |
| Phần tử nào nằm dưới một vùng (ví dụ dải tai thỏ) | cây UI | Tìm mọi node có `text`, `content-desc` hoặc `clickable="true"` giao hình chữ nhật của vùng đó; bỏ node nào rộng gần bằng cả cửa sổ (đó là nền) |

Lệnh đọc `InsetsSource` (đặt ngoài bảng để không phải thoát dấu gạch đứng):

```bash
adb -s <serial> shell dumpsys window | rg -o 'InsetsSource id=\S+ type=(ime|navigationBars|statusBars|displayCutout|tappableElement) frame=\[[0-9,]+\]\[[0-9,]+\]( visibleFrame=\[[0-9,]+\]\[[0-9,]+\])? visible=\w+'
```

Bề rộng của từng thành phần (thẻ, dòng chữ, cột, sheet): đọc `bounds` từ XML của chính ảnh, chia mật độ; lọc node rộng từ 150 dp trở lên và hẹp hơn root để bỏ nền. Đây là số **từ cây UI**. Số nào không có node tương ứng (hình vẽ trên Canvas) chỉ ước được từ ảnh; ghi là "ước từ ảnh".

Khai báo với từng số: số từ cây UI, số từ `dumpsys`, số **tính** từ hình học (ví dụ vị trí lỗ camera sau khi xoay), số **ước từ ảnh**. Xem mục 3.

### 2.6 Đo bàn phím ảo

Mục tiêu: biết bàn phím cao bao nhiêu và app còn lại bao nhiêu ở mỗi khung thấp, và ô đang gõ còn thấy không.

1. Mở state có gõ chữ, chạm vào ô để bàn phím hiện (có màn phải chạm hai lần: ghi lại nếu vậy).
2. Đọc `InsetsSource` loại `ime` từ `dumpsys window`: hình chữ nhật của bàn phím (px) và cao bằng bao nhiêu.
3. Đọc `adb shell dumpsys input_method` với `rg -o -e 'mInputShown=\w+' -e 'mInFullscreenMode=\w+'`: bàn phím có đang hiện và có sang kiểu nhập toàn màn hình không.
4. Đọc `bounds` của node `EditText` từ cây UI: so đáy ô với đỉnh bàn phím.
5. Ghi: cao bàn phím (dp), phần còn lại cho app, ô nhập có thấy trọn không (có thể thấy trong cây UI mà bị che trong ảnh: kiểm cả hai).

VD (app mẫu): **Đã đo** (Gboard, API 34): bàn phím cao 235 dp ở S và 261 dp ở PL; phần còn lại 97 và 122 dp; không sang kiểu nhập toàn màn hình. Chi tiết ở `references/frames-and-insets.md` mục 5. Bàn phím khác: chưa có dữ liệu.

### 2.7 Phím qua adb

Thử phím bằng `adb -s <serial> shell input keyevent <mã>`:

| Phím | Mã | Dùng để |
|---|---|---|
| Back | 4 | Đối chứng: hệ thống đóng đúng thì Back chạy |
| Esc | 111 | Kiểm app có nối `Esc` không |
| Tab | 61 | Kiểm thứ tự focus và vòng focus |
| Mũi tên phải, xuống | 22, 20 | Kiểm chuyển focus |
| Enter | 66 | Kiểm kích hoạt phần tử đang focus |

Cách thử: mở màn, đọc focus (`adb shell dumpsys window` rồi `rg -m1 mCurrentFocus`) và cây UI trước, gửi phím, chờ khoảng 1,5 giây, đọc lại. So cây UI và focus: giống hệt thì app không phản ứng. Thử mỗi phím ở mỗi loại màn: chi tiết, sheet, sidebar, màn ghi âm.

VD (app mẫu): **Đã đo** (một app, API 34): `Esc` không làm gì ở năm chỗ thử và không rơi về Back; Back đóng đúng ở bốn chỗ. Sau ba lần `Tab`, focus nằm ở taskbar hệ thống, không thấy vòng focus trong app. Mũi tên và Enter: ảnh không cho kết luận.

**Giới hạn, nói thẳng khi báo cáo:**
- Phím gửi qua adb có thể đi đường khác với phím cứng. Kết quả adb là **dấu hiệu**, chưa phải kết luận. Chỉ kết luận được sau khi thử bàn phím thật.
- Mới thử một bản Android.
- Vòng focus có thể không nhìn thấy trên ảnh dù focus có thật; vì thế ảnh không phải bằng chứng cho "không có focus", và cây UI không phải bằng chứng cho "có vòng focus".
- `Esc` ở một khung chưa thử không suy ra được từ khung khác.

### 2.8 Xoay giữa chừng và quay video

**Giữ state khi xoay.** Với mỗi ca, ghi trạng thái trước, xoay, ghi sau, xoay lại, ghi lần nữa:
- Ghi âm đang chạy: đọc đồng hồ từ cây UI trước, giữa và sau; đồng hồ phải tiếp tục tăng. VD (app mẫu): 12:56 tới 13:09 sau dọc rồi ngang rồi dọc, nút vẫn là "Pause".
- Ô đang gõ: gõ chữ bằng `adb shell input text <chữ>`, đọc nội dung `EditText` và `mInputShown` trước và sau.
- Sheet đang mở: đếm các mục của sheet trong cây UI.
- Vị trí cuộn: ghi 8 dòng đầu của cây UI trước và sau.
- Activity có dựng lại không: so pid (`adb shell pidof <package>`) trước và sau. Pid không đổi chỉ cho biết tiến trình không chết; Activity dựng lại hay không thì suy từ `configChanges` và chưa kiểm bằng log.

**Quay video xoay** (để xem lớp hệ thống che app bao lâu):
- `adb -s <serial> shell screenrecord --time-limit 16 --size 540x1200 --bit-rate 4000000 /sdcard/<tên>.mp4` chạy nền, đợi khoảng 1,5 giây, xoay, rồi `adb pull`.
- Phân tích khung hình đổi bằng `ffmpeg` (`select=gte(scene,0),metadata=print`, đọc `scene_score` và `pts_time`), gom các khung có điểm vượt ngưỡng (ngưỡng đã dùng: 0.004) thành cụm cách nhau dưới 0,4 giây.
- Ghi điều kiện: hệ số hoạt ảnh (`window_animation_scale`, `transition_animation_scale`, `animator_duration_scale`), đọc bằng `adb shell settings get global <tên>`. VD (app mẫu): 1.0, 1.0 và `null`.

**Đã đo**: lớp hoạt ảnh xoay khoảng 0,05 đến 0,32 giây trên video emulator. **Chỉ để tham khảo**: `screenrecord` tự cấu hình lại khi xoay và chỉ ghi khi hình đổi, nên không phải thời gian hoạt ảnh hệ thống chính xác. Thời lượng thật phải đo trên máy thật, từng kiểu hoạt ảnh xoay.

## 3. Khuôn bảng kết quả

**Khi không có emulator hoặc máy thật.** Bước đo xong MỘT NỬA, và kế hoạch phải ghi rõ như vậy. Tiêu chí: bảng quét repo (mục 1) đủ mọi hạng mục; mỗi ô đo ở bảng 2 và 3 ghi "chưa có dữ liệu"; bảng 4 liệt kê việc cần emulator hoặc máy thật. Không suy số đo từ mã.

Một file dữ liệu cho cả đợt (không nằm trong repo nếu repo không nhận dữ liệu thô), gồm bốn bảng.

**Bảng 1. Khung đã dựng.**
| Khung | dp cả màn | dp app nhận | Cách dựng | Số ảnh |
|---|---|---|---|---|

Kèm một dòng điều kiện đo: emulator nào, API, commit của app, ngày, chỉ emulator hay có máy thật.

**Bảng 2. Mức nặng theo màn × khung.** Mỗi ô là mức và một câu hiện tượng.
| Màn | P | S | PL | F1 | F4 | T10 | D, T8d, H |
|---|---|---|---|---|---|---|---|

Thang mức, **mặc định làm việc, designer chốt lại**:
- **nặng**: mất nội dung hoặc nút, chồng đè, không dùng được, dòng quá dài hoặc cắt khỏi màn.
- **vừa**: dùng được nhưng giãn, trống, phải cuộn hoặc khó với.
- **nhẹ**: lệch nhỏ.
- **không**: ổn.
- Mức chỉ ghi cho ảnh đã có người mở xem. Ảnh chưa xem ghi "chưa xem", ảnh hỏng ghi "ảnh hỏng", không điền mức.
- Lỗi "lớp mờ của sheet không phủ hết cửa sổ" tách riêng và đánh dấu: sheet vẫn dùng được, chỉ nền hai bên sáng. Mức của lỗi này **designer định** (hai agent của app mẫu xếp nó là nặng, designer chưa xác nhận).

**Bảng 3. Số đo trả lời điểm chưa rõ.** Mỗi dòng: điểm, kết quả, khung, nguồn số (một trong: cây UI, `dumpsys`, tính, ước từ ảnh).
| Điểm | Kết quả | Khung | Nguồn số |
|---|---|---|---|

Ví dụ dòng: "Chiều cao dùng được khi nằm ngang: 308 dp (S), 359 dp (PL) | S, PL | `dumpsys activity`".

**Bảng 4. Chưa có dữ liệu.** Liệt kê thẳng: mọi thứ chỉ máy thật mới kết luận được (mục 4), phần tử chưa đo bằng số, ca chưa chụp được, ảnh hỏng cần chụp lại.

Nguyên tắc cho cả bốn bảng:
- Mỗi số ghi nguồn. Số **ước từ ảnh** không dùng để chốt kích thước (bài học 5.2).
- Chuyển từ cây UI (px) sang dp ở đúng mật độ của khung.
- Tên ảnh theo mẫu `<khung>_<màn>_<light|dark>.png` để so qua các khung.
- Báo cáo ghi commit và câu "chưa đối chiếu bản trên store" nếu đúng vậy.

## 4. Việc cần máy thật

Emulator không kết luận được những điều sau. Ghi vào bảng 4 và hẹn một buổi với máy thật:
- Tai thỏ thật: vị trí lỗ camera, kích thước dải sau khi xoay. Trên emulator chỉ có số tính từ hình học.
- Hai kiểu thanh điều hướng (cử chỉ và 3 nút) trên máy thật; cách đổi kiểu trên emulator không có trong nguồn của đợt này (danh sách overlay của emulator có `navbar.threebutton`; cách bật chưa ghi lại).
- Thời lượng hoạt ảnh xoay ở từng kiểu hoạt ảnh, trên từng bản Android.
- Bàn phím cứng: `Esc`, `Tab`, mũi tên, Enter, phím tắt; cắm và rút bàn phím ngoài có dựng lại Activity không.
- Bút, chuột, trackpad.
- Bàn phím ảo khác Gboard.
- Chia đôi màn hình, cửa sổ tự do, kéo đổi cỡ liên tục, bản lề và tư thế gập của foldable.
- Thiết bị tham chiếu thật của Google (phần dùng được có thể khác số emulator).
- Hành vi giữ mic hoặc camera khi app mất focus ở multi-window: phụ thuộc cả dev và tiêu chí của Google (xem `references/google-criteria.md`).
- Mọi thứ khác phụ thuộc cách bản phát hành giữ state: hỏi dev, không suy từ bản demo.

## 5. Bài học đã rút

Từ một đợt đo thật, 9 khung, hơn 200 ảnh.

1. **Kiểm khung đã dựng trước khi chụp.** Đọc lại `sw`, `w`, `h` và `mAppBounds` (mục 2.2). Khung dựng sai thì cả loạt ảnh vô dụng, và chỉ phát hiện khi đối chiếu số.
2. **Số ước từ ảnh có thể sai thang.** Ví dụ thật: số đo hero ở khung F4 ước từ ảnh thu nhỏ ra lớn hơn cả cửa sổ. Ảnh được thu nhỏ để xem nhiều ảnh một lúc, nên thang không còn là mật độ gốc. Số nào ước từ ảnh thì ghi nhãn, không dùng để chốt, và đo lại bằng cây UI nếu phần tử có node.
3. **Ảnh hỏng là chuyện thường.** Ví dụ thật: ảnh splash trắng hoặc thiếu logo (chụp trước khi hoạt ảnh kịp vẽ), ảnh méo vì chụp giữa lúc xoay, ảnh màn trống chụp giữa lúc xoay. Mở từng ảnh trước khi dùng làm mốc. Ghi tên ảnh hỏng vào bảng 4 và chụp lại. Cho splash, đợi hoạt ảnh xong; cho ảnh sau khi xoay, chờ vài giây.
4. **Ảnh và cây UI có thể nói khác nhau.** Ví dụ thật: sheet đổi tên khi bàn phím mở, cây UI ghi ô nhập còn thấy, ảnh thu nhỏ cho thấy bị che. Khi hai nguồn lệch, mở ảnh gốc, không chọn một nguồn.
5. **Phím qua adb có thể đi đường khác với phím cứng.** Kết quả `Esc` và `Tab` qua adb chỉ là dấu hiệu (mục 2.7). Đặt thử bàn phím thật vào bảng 4, và đừng ghi "app không hỗ trợ Esc" trong báo cáo cuối.
6. **Một lệnh không xoay được máy này không có nghĩa là không xoay được.** Ví dụ thật: `settings put system user_rotation 1` không xoay AVD điện thoại, còn `cmd window user-rotation lock 1` thì xoay. Khi lệnh không có tác dụng, đọc lại cấu hình (`dumpsys activity activities`) trước khi nghi ngờ app.
7. **Ghi commit và loại bản của chuẩn so.** Bản debug ở một commit chưa chắc trùng bản đang phát hành (lỗi 4.8 ở `references/pitfalls.md`).
8. **Cùng một emulator cho nhiều khung thì lẫn thiết bị.** Taskbar, thanh trạng thái của emulator tablet lọt vào số đo của cả sáu khung. Báo cáo ghi nó, không ghi như thể mỗi khung là một máy riêng.
9. **Phần tử có thể vắng trong cây UI ở khung thấp.** Ví dụ thật: tab "Transcript" của một màn chi tiết không có trong cây UI ở khung S nên script chạm theo node không tới được, và ảnh cho thấy player nổi che vùng tab. Script không tìm thấy node là một kết quả đo (người dùng cũng có thể không chạm tới), không phải lý do bỏ màn: ghi vào bảng 2 và bảng 4.
10. **Mức nặng là phán đoán.** Hai lượt xem ảnh cùng một bộ ảnh ra mức khác nhau ở vài màn (ví dụ paywall ở F4: nặng ở một lượt, vừa ở lượt kia). Bảng ghi cả hai và đánh dấu ô lệch thay vì chọn một.
