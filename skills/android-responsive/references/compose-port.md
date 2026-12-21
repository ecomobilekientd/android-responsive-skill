# Port bản responsive sang Jetpack Compose

File này cho dev hoặc agent port bản responsive đã duyệt (Figma hay board) vào mã Compose. Đọc mục 1 để biết thứ tự và điều kiện "xong", mục 2 để có danh sách sửa điển hình, mục 4 để biết hai hướng về `configChanges` và điều hướng (dev chọn, skill không chọn hộ), mục 6 trước khi bắt đầu để hỏi đúng câu.

Mã tiêu chí và mã test lấy từ `google-criteria.md`. Skill không viết đoạn mã dài; chỉ nêu tên API có trong nguồn Google, và mẫu ngắn khi thật cần. API nào nguồn ghi "chưa kiểm" thì ở đây cũng ghi "chưa kiểm".

## Mục lục

1. Thứ tự và điều kiện "xong"
2. Danh sách sửa điển hình
3. Manifest và `targetSdk`
4. Hai hướng: `configChanges` và điều hướng
5. Ảnh chụp foldable cho store
6. Câu hỏi phải hỏi dev trước khi port

## 1. Thứ tự và điều kiện "xong"

Thứ tự theo hạn của Google: Tier 3 trước (Tier 3 "for foldables" là hạn Google Play 04/2027), rồi bố cục Tier 2, rồi input. Mỗi bước có tiêu chí "xong khi" gắn mã test; bước chưa đạt thì không sang bước sau. Mỗi màn làm trong một phiên riêng, chốt màn theo quy trình của app.

| Bước | Việc | Xong khi |
|---|---|---|
| P1 · Nền | Thêm token mới ở file nguồn sinh token rồi sinh lại (không sửa tay file sinh). Một hàm đọc lớp cửa sổ ở một chỗ dùng chung. Một annotation preview gộp nhiều cỡ. Chọn thư viện adaptive (mục 4). Nếu cần thử hành vi API 36 thì nâng `targetSdk` ở bản thử và báo người chịu trách nhiệm trước | Kiểm token qua; preview nhiều cỡ chạy |
| P2 · Tier 3: không vỡ, xoay được | Đo theo khung chứa; insets bốn cạnh; bề rộng tối đa cho cột, nút, sheet; trần và sàn cho thứ phóng theo chỗ trống (hero, hình minh hoạ); bố cục cửa sổ thấp của mọi màn; `configChanges` và `rememberSaveable` (mục 2 và 4) | `T-Config_Orientation`, `T-Config_State`, `T-Config_Combinations`, `T-Multi-Window_Functionality`, `T-Multi-Window_Focus`, `T-Keyboard_Input`, `T-Mouse_Trackpad_Basic`, `T-Stylus_Basic`, `T-Stylus_Text_Input` đạt. `T-Multi-Window_Resources` (micro) tính riêng, chờ câu trả lời ở `google-criteria.md` mục 13 điểm 1 |
| P3 · Tier 2: bố cục | Port bố cục theo window size class; nhiều pane khi phù hợp; điều hướng cấp cao thành rail ở cỡ lớn; sheet và menu không phủ cả cửa sổ | `T-Layout_Flow`, `T-Touch_Targets` đạt |
| P4 · Tier 2: input | Port focus và hover vào thư viện giao diện dùng chung trước, rồi bảng phím từng màn (xem `input-layer.md`) | `T-Drawable_Focus`, `T-Keyboard_Navigation`, `T-Keyboard_Shortcuts`, `T-Keyboard_Media_Playback`, `T-Keyboard_Exit`, `T-Context_Menus`, `T-Content_Zoom`, `T-Hover_States` đạt (và `T-Keyboard_Send` nếu áp dụng) |
| P5 · Nghiệm thu và store | **Tra lại tiêu chí Google** (có thể đã đổi). Chạy đủ bộ test, ghi kết quả từng dòng, dòng không áp dụng ghi lý do (`google-criteria.md` mục 4). Ảnh store. Cập nhật thiết kế ở chỗ bản port buộc phải lệch | Mọi dòng áp dụng đạt |

## 2. Danh sách sửa điển hình

| Việc | Cách làm (tên API, không mã dài) | Vì sao |
|---|---|---|
| Đọc lớp cửa sổ ở một chỗ | Một hàm dùng chung bọc `currentWindowAdaptiveInfoV2().windowSizeClass`. Chọn V2 là suy luận từ release notes 1.3.0-alpha10 (bản cũ bị deprecate); trang size class của Google còn ghi bản cũ; xem `google-criteria.md` mục 6 và 13. Hằng số: `WindowSizeClass.WIDTH_DP_MEDIUM_LOWER_BOUND`, `WIDTH_DP_EXPANDED_LOWER_BOUND`, `HEIGHT_DP_MEDIUM_LOWER_BOUND`; hàm `isWidthAtLeastBreakpoint`, `isHeightAtLeastBreakpoint` | Một nơi quyết định ngưỡng; ghi rõ hàm trả số nào, và lớp tính theo cửa sổ hay theo phần dùng được sau insets là điều Google không nói. Đừng đặt mốc bố cục sát ngưỡng |
| Thay đo theo màn hình bằng đo theo khung chứa | Tìm `LocalConfiguration.current.screenWidthDp` và `screenHeightDp` bằng `rg`; thay bằng `BoxWithConstraints` (hoặc bề rộng pane) | Màn nằm trong pane thì bề rộng của nó không còn bằng cửa sổ |
| Xét chiều cao trước khi bố trí theo bề rộng | Điều kiện bố cục dùng cả hai lớp; cửa sổ thấp (compact height) có nhánh riêng | Điện thoại nằm ngang rộng Expanded nhưng cao Compact; Google không nêu thứ tự ưu tiên (mặc định, designer chốt lại) |
| Insets bốn cạnh | `WindowInsets.safeDrawing` cho đệm của chữ và nút; nền, ảnh, shader vẫn tràn viền. Soát mọi chỗ tự đọc riêng cạnh đáy bằng `rg "navigationBars|statusBars"` | Tai thỏ và thanh 3 nút sang cạnh bên khi nằm ngang |
| Bề rộng tối đa cho cột, nút, sheet | `Modifier.widthIn(max = ...)` với trần lấy từ token; sheet đặt bề rộng tối đa riêng thay vì nhận mặc định; lớp mờ phủ cả cửa sổ chứ không theo bề rộng sheet | `UI_Secondary_Elements`. Con số trần: mặc định, designer chốt lại (không có số từ Google) |
| Trần và sàn cho thứ phóng theo chỗ trống | Hệ số phóng kẹp trong khoảng, hoặc đổi sang hai cột ở cửa sổ thấp | Phóng không trần thì nhỏ vệt hoặc mất hẳn ở cửa sổ thấp |
| Giữ state khi đổi cấu hình | `rememberSaveable` cho state người dùng nhập, vị trí cuộn, tab, mục đang chọn; `rememberLazyListState()` và họ hàng; kiểm mọi `remember`, không chỉ `mutableStateOf`; media lưu vị trí và cờ đang phát. Với `ListDetailPaneScaffold`: navigator tự lưu nếu kiểu dữ liệu là Parcelable | `T-Config_State` |
| `configChanges` | Xem mục 4 | Hai hướng |
| Preview nhiều cỡ | Một annotation gộp (mặc định, designer chốt lại: bộ khung P, F1, F4, T10, S, chỉ Light, tên khung theo `frames-and-insets.md`), dùng chung cho mọi màn. Skill của Google dùng tên `FormFactorPreviews` cho Phone, Foldable, Tablet, Desktop (`google-criteria.md` mục 15) | Soát nhiều cỡ bằng một lượt |
| Token qua file sinh | Mọi khoảng cách, bo góc, thời lượng, cỡ tối đa mới thêm ở file nguồn sinh token, rồi sinh lại; trong mã màn chỉ dùng token, không `dp` hay `sp` thô | Giữ bản thiết kế và mã khớp nhau |
| Vùng bấm 48 | Kiểm ở bố cục mới, đặc biệt hàng chip, tab co cho máy hẹp | `T-Touch_Targets` |

## 3. Manifest và `targetSdk`

- **Google (https://developer.android.com/about/versions/16/behavior-changes-16 và 17):** với app target 36, trên màn sw từ 600 dp các thuộc tính `screenOrientation`, `resizeableActivity`, `minAspectRatio`, `maxAspectRatio` và `setRequestedOrientation()` bị bỏ qua; app target 37 không còn opt-out. Màn nhỏ hơn sw600dp vẫn tôn trọng hạn chế.
- Việc cần kiểm trong manifest: có khoá hướng không; có `resizeableActivity="false"` không; có `minAspectRatio` hay `maxAspectRatio` không; có `configChanges` không và gồm những giá trị nào. Có khoá thì nó không còn tác dụng trên màn sw từ 600 dp với app target 36 trở lên, và vẫn còn tác dụng trên điện thoại. Chưa có dữ liệu Google về cách Play xử lý app target dưới 36 khi Tier 3 bắt buộc.
- Cắm hoặc rút bàn phím ngoài có thể dựng lại Activity nếu `configChanges` thiếu `keyboard` và `navigation`; đây là điều chưa kiểm trong nguồn, dev cần thử (`T-Keyboard_Input`).
- Mốc: target 36 từ 31/08/2026 (có thể xin gia hạn tới 01/11/2026; chưa kiểm lại ở lượt 21/12), target 37 từ 08/2027 (`google-criteria.md` mục 9). Opt-out `PROPERTY_COMPAT_ALLOW_RESTRICTED_RESIZABILITY` đưa app vào compatibility mode, trái `Config_Changes`.
- Ghi âm nền: app target 37 tương tác audio khi ở nền phải có foreground service có khả năng while-in-use; trang chi tiết (`bg-audio`) chưa đọc.

## 4. Hai hướng: `configChanges` và điều hướng

Hai chỗ dưới đây Google có hai tài liệu nói khác nhau. Skill không chọn hộ. Dev chọn theo app đang dùng Navigation Compose hay Navigation 3, và ghi lựa chọn kèm lý do vào báo cáo.

**Hướng A: tự xử lý `configChanges` (Activity không dựng lại).**
- Nguồn: trang multi-window của Google nêu `android:configChanges="screenSize|smallestScreenSize|screenLayout|orientation"`, khi đó app nhận `onConfigurationChanged()` thay vì bị huỷ và tạo lại.
- Lợi: giữ được state `remember` mà không phải chuyển hết sang `rememberSaveable`; chuyển động liền mạch lúc xoay làm được (`rotation-motion.md`).
- Rủi ro: thiếu `keyboard`, `navigation`, `density` thì vẫn có cấu hình khác dựng lại Activity; che lỗi mất state ở bản không xử lý (bản phát hành có thể khác bản thử). Phải thử xoay khi đang gõ, đang phát, đang mở sheet.

**Hướng B: không thêm `configChanges`, giữ state bằng cơ chế lưu.**
- Nguồn: skill adaptive của Google (`google-criteria.md` mục 15) nói không bao giờ thêm `android:configChanges` hay `android:screenOrientation` vào manifest, vì che lỗi mất state; kiểm mọi `remember`.
- Lợi: state đúng ngay cả khi hệ thống dựng lại Activity (ví dụ Android 16 mở xoay cho màn lớn, Google cảnh báo activity tạo lại nhiều hơn).
- Rủi ro: chuyển động liền mạch giữa hai bố cục khó hơn (chưa có dữ liệu trong nguồn).

**Điều hướng và multi-pane, hai hướng:**
- Navigation Compose: dùng `ListDetailPaneScaffold` hoặc `NavigableListDetailPaneScaffold` với `rememberListDetailPaneScaffoldNavigator<T>()`; `SupportingPaneScaffold` cho vùng phụ. Trang Tier 2 của Google lấy `ListDetailPaneScaffold` làm ví dụ. Tối đa 3 pane; kiểu `T` là Parcelable để navigator tự lưu và khôi phục.
- Navigation 3: dùng scene strategy: `rememberListDetailSceneStrategy`, `rememberSupportingPaneSceneStrategy` (artifact `adaptive-navigation3`, cùng bản 1.3.0 stable ngày 12/08/2026), metadata `listPane(detailPlaceholder)`, `detailPane()`, `mainPane()`, `supportingPane()`. Skill của Google cấm `ListDetailPaneScaffold` và `SupportingPaneScaffold` vì giả định app dùng Nav3 (điều kiện tiên quyết của skill đó: app Compose toàn bộ và dùng Navigation 3).
- Điều hướng cấp cao: `NavigationSuiteScaffold` (artifact `androidx.compose.material3:material3-adaptive-navigation-suite`; version chưa tra); mặc định navigation bar khi width hoặc height compact hoặc ở tabletop posture, rail ở các trường hợp còn lại; có thể ép `NavigationSuiteType.NavigationDrawer`.
- Component tự dựng không bắt buộc dùng scaffold của Google. `Responsive_adaptive_layouts` chỉ đòi bố cục quyết định theo window size class và có nhiều pane khi phù hợp; trang Tier 2 viết "Với Compose dùng adaptive layouts như `ListDetailPaneScaffold`" ở dạng ví dụ. Dùng scaffold hay tự dựng: dev chọn, ghi lý do.
- Phiên bản: stable hiện hành 1.3.0 (12/08/2026), alpha 1.4.0-alpha03 (07/10/2026). Phiên bản tối thiểu của `compileSdk` và Compose mà thư viện đòi: chưa kiểm. App chạy Compose BOM cũ phải kiểm trước khi nâng.

## 5. Ảnh chụp foldable cho store

Google (https://developer.android.com/blog/posts/google-play-adaptive-quality-standards, kiểm 21/12/2026): từ 04/2027 bắt buộc 3 ảnh chụp foldable cùng 2 ảnh điện thoại khi publish app mới hoặc cập nhật store listing.
- Điện thoại: portrait 9:16; landscape 16:9 tuỳ chọn.
- Foldable 1:1 inner: ít nhất 1 ảnh 1:1.
- Foldable 4:3: ít nhất 1 ảnh inner 4:3 và ít nhất 1 ảnh outer portrait 10:16 (16:10 landscape tuỳ chọn). Trang tổng quan viết thêm inner "1:1 và 4:3 landscape hoặc 3:4 portrait".
- Chụp bằng emulator foldable 1:1 và 4:3 là hợp lệ. Upload ở Play Console > Grow > Store presence > Store listings.
- Chụp ở bản đã port, với dữ liệu mẫu đẹp và cùng một bộ dữ liệu cho mọi ảnh; không dùng ảnh thiết kế. Ghi commit của bản chụp.

## 6. Câu hỏi phải hỏi dev trước khi port

Bản demo và bản phát hành thường khác nhau. Chưa có câu trả lời thì ghi "chưa có dữ liệu" vào báo cáo, không đoán.

1. Bản phát hành khoá hướng hay khoá tỉ lệ bằng gì (manifest, code)? `targetSdk` hiện tại là bao nhiêu và dự kiến nâng khi nào?
2. Bản phát hành giữ state khi đổi cấu hình bằng gì: `configChanges`, `rememberSaveable`, ViewModel, hay không giữ? Có ca nào (đang gõ, đang phát, sheet đang mở) đã biết là mất không?
3. App dùng Navigation Compose hay Navigation 3 (mục 4)? Có sẵn thư viện adaptive chưa, và Compose BOM là bản nào?
4. Mic hoặc camera: khi app mất focus trong multi-window, app đang làm gì với tài nguyên đó? (`T-Multi-Window_Resources`; điểm Google nói lệch ở `google-criteria.md` mục 13.)
5. Ghi âm hoặc phát nền: foreground service nào, kiểu gì; có kế hoạch cho app target 37 không?
6. Ai quyết định lớp cửa sổ tính theo cửa sổ hay theo phần dùng được sau insets (Google không nói), và hàm đọc lớp cửa sổ đặt ở module nào?
7. Có dùng `WebView`, `EditText` hay ô nhập tự dựng cho chỗ gõ chữ? (`T-Stylus_Text_Input`: `EditText` có sẵn, ô nhập tự dựng chưa kiểm.)
8. Bộ test: có screenshot test chưa; thiết bị nào dùng nghiệm thu (emulator foldable 1:1, 4:3, tablet; máy thật nào)?
