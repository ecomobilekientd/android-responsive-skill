# Tiêu chí adaptive của Google (tra 17/12/2026, kiểm lại và bổ sung 21/12/2026: mục 11, 14, 15)

File này là bản tra nguồn chính của Google (developer.android.com và Android Developers Blog) về chuẩn adaptive, dùng chung cho mọi app. Mọi dòng "Google" trong đây lấy từ lượt tra ngày 17/12/2026; lượt kiểm lại ngày 21/12/2026 không thấy số hay mã nào lệch (Tier 3, Tier 2, window size class, thiết bị tham chiếu, mốc Play 04/2027 và 08/2027, Android 16 và 17 đều khớp). Riêng mốc target API 36 (31/08/2026) chưa được kiểm lại ở lượt 21/12, vẫn là số của lượt 17/12. **Google đổi tiêu chí theo đợt (đã có bản lưu 01/2026 và 04/2026). Tra lại trang nguồn trước khi nghiệm thu**, và nếu thấy lệch thì sửa file này trước khi dựa vào nó.

Đọc mục 1 và 2 để biết bậc nào bắt buộc và mã nào cần test. Đọc mục 12 trước khi ghi một câu kiểu "Google nói rằng…" mà chưa tìm được nó ở đây: đó là chỗ agent dễ bịa nhất.

Ba lớp nội dung được tách bằng nhãn: **Google** (có URL), **Cách đọc của người viết** (suy luận, không phải câu của Google), **chưa có dữ liệu**.

## Mục lục

1. Ba bậc và tên hiện hành
2. Tier 3 · Adaptive ready
3. Tier 2 · Adaptive optimized (mục tiêu tối thiểu của skill)
4. Tiêu chí thường không áp dụng (cách đọc của người viết)
5. Tier 1 · Adaptive differentiated (chỉ tên experience)
6. Window size class
7. Canonical layout và API
8. Android 16 và 17: orientation, resizability, aspect ratio
9. Mốc Google Play
10. Thiết bị và emulator tham chiếu
11. Input, foldable, micro (nguồn hướng dẫn kỹ thuật)
12. Google không nói gì
13. Chưa rõ
14. Bảng ánh xạ ID cũ sang tên mới
15. Skill adaptive chính thức của Google

## 1. Ba bậc và tên hiện hành

Bộ tiêu chí đã đổi tên và đổi mã. URL cũ `https://developer.android.com/docs/quality-guidelines/large-screen-app-quality` nay hiển thị tiêu đề "Adaptive app quality guidelines". Trang tổng quan mới cùng nội dung: https://developer.android.com/docs/quality-guidelines/adaptive-app-quality . Blog Play 18/11/2026 (đọc 21/12/2026) còn link sang một đường dẫn mới https://developer.android.com/develop/adaptive-apps/quality-guidelines/adaptive-app-quality.md.txt (chưa mở); coi là URL phụ.

| Bậc | Tên hiện hành | Ý |
|---|---|---|
| Tier 3 | Adaptive ready | Mức cơ bản (basic) |
| Tier 2 | Adaptive optimized | Mức tốt hơn (better) |
| Tier 1 | Adaptive differentiated | Mức tốt nhất (best) |

- Mã tiêu chí không còn dạng `LS-xx` hay `T3-x`/`T2-x`. Nay là tên chữ (ví dụ `Responsive_adaptive_layouts`) và mã test dạng `T-Layout_Flow`. Nếu gặp mã cũ trong tài liệu khác, xem mục 14.
- Bản lưu: "2026-04-07 Tier 2" https://developer.android.com/docs/quality-guidelines/archive/adaptive/tier-2-2026-04-07.md.txt và "2026-01-21 Large screen app quality guidelines" (chưa đọc, chỉ thấy link ở trang tổng quan).
- Tier 3 đòi đạt trước "core app quality", nhất là mục User experience: https://developer.android.com/docs/quality-guidelines/core-app-quality.md.txt
- Tier 2 mô tả: "Optimized apps fully support all screen types and device states, including state transitions." Trang tổng quan: "Your app implements layout optimizations for all screen sizes and device configurations along with enhanced support for external input devices."
- Trang Tier 2 hiện hành không ghi bằng chữ rằng phải đạt Tier 3 trước. **Cách đọc của người viết:** cấu trúc "Tier 3 baseline, Tier 2 and Tier 1 enhanced" ở trang tổng quan cho thấy Tier 2 xây trên Tier 3, nên coi Tier 3 là điều kiện cần.

## 2. Tier 3 · Adaptive ready

Tier 3 có 10 mã. `Multi-Resume` là một mã nhưng có hai mã test (`T-Multi-Window_Focus`, `T-Multi-Window_Resources`); `Config_Changes` cũng có hai mã test.

Nguồn: https://developer.android.com/docs/quality-guidelines/adaptive-app-quality/tier-3.md.txt . URL từng dòng: cùng URL thêm `#<Mã>` (neo trùng tên mã; mã test dùng neo `#T-...`).

| Mã (Guideline ID) | Nhóm | Yêu cầu (dịch sát) | Mã test |
|---|---|---|---|
| `Config_Changes` | Configuration and continuity | App lấp đầy vùng hiển thị khả dụng (toàn màn hình, hoặc cửa sổ app khi multi-window). Nội dung không tràn. App không bị letterbox, không chạy compatibility mode. App xử lý đổi cấu hình và giữ/khôi phục state khi xoay, gập/mở, đổi cỡ cửa sổ (split-screen, desktop windowing). Ví dụ: giữ vị trí cuộn của vùng cuộn; chữ đã gõ trong text field được giữ và trạng thái bàn phím được khôi phục; media phát tiếp từ chỗ dừng lúc đổi cấu hình. | `T-Config_Orientation`, `T-Config_State` |
| `Config_Combinations` | Configuration and continuity | App xử lý tổ hợp đổi cấu hình, ví dụ đổi cỡ cửa sổ rồi xoay, hoặc xoay rồi gập/mở. | `T-Config_Combinations` |
| `Multi-Window_Functionality` | Multi-window and multi-resume | App chạy đầy đủ chức năng ở multi-window. | `T-Multi-Window_Functionality` |
| `Multi-Resume` | Multi-window and multi-resume | App hỗ trợ đầy đủ multi-resume. UI vẫn cập nhật (tiếp tục phát media, nhận tin mới, cập nhật tiến độ tải…) khi app không phải app focus trên cùng. App xử lý việc mất tài nguyên độc quyền như camera và microphone trong multi-window. | `T-Multi-Window_Focus`, `T-Multi-Window_Resources` |
| `Camera_Preview` | Camera preview and media projection | App cung cấp camera preview ở hướng landscape và portrait, trạng thái gập và mở, và multi-window. Preview đúng tỉ lệ và đúng hướng. | `T-Camera_Preview` |
| `Media_Projection` | Camera preview and media projection | App hỗ trợ media projection ở hướng landscape và portrait, trạng thái gập và mở, và multi-window. Projection đúng tỉ lệ và đúng hướng. | `T-Media_Projection` |
| `Keyboard_Input` | Keyboard, mouse, trackpad | Nhập chữ bằng bàn phím ngoài; chuyển giữa bàn phím vật lý và ảo không cần khởi chạy lại app khi cắm/rút bàn phím. | `T-Keyboard_Input` |
| `Mouse_Trackpad_Basic` | Keyboard, mouse, trackpad | Hỗ trợ chuột/trackpad cơ bản: Click (mọi phần tử bấm được, gồm nút, drop-down, text field, icon điều hướng); Select (radio, checkbox, chọn chữ bằng kéo hoặc nhấp đúp); Scroll (mọi phần tử cuộn được, dọc và ngang). | `T-Mouse_Trackpad_Basic` |
| `Stylus_Basic` | Stylus | Hỗ trợ stylus cơ bản (chọn/thao tác UI, cuộn danh sách…). Ghi chú trên trang: stylus cơ bản giống touch, tự bật cho mọi app. | `T-Stylus_Basic` |
| `Stylus_Text_Input` | Stylus | Trên Android 14 (API 34) trở lên, người dùng viết và sửa chữ trong text input field bằng stylus. Trên Googlebook và ChromeOS M114 trở lên, stylus viết/sửa chữ được trong các `WebView`. Ghi chú trang: `EditText` từ Android 14 hỗ trợ stylus mặc định, không cần phát triển thêm; `WebView` trên Googlebook/ChromeOS M114+ cũng mặc định hỗ trợ. | `T-Stylus_Text_Input` |

Chi tiết test đáng chú ý (Google):
- `T-Config_Orientation`: test trên thiết bị smallest width từ 600 dp, gồm emulator Foldable 1:1 và 4:3, Android 12 (API 31) trở lên. Trang ghi thiết bị phải hỗ trợ mọi hướng bất kể `android:screenOrientation`, và multi-window kể cả khi `resizeableActivity="false"`. Cũng thử minimize/restore, maximize/restore trên desktop.
- `T-Multi-Window_Resources`: mở camera hoặc dùng micro, mở app khác lên trên, xác nhận app nền đã nhả camera/mic; đưa app về trên cùng, xác nhận lấy lại được.
- `T-Config_State`: cuộn, phát, nhập chữ, rồi xoay/gập/resize, xác nhận scroll giữ nguyên, playback tiếp, chữ còn.

## 3. Tier 2 · Adaptive optimized

Tier 2 có 12 mã, 11 mã test riêng: `T-Layout_Flow` dùng chung cho `Responsive_adaptive_layouts` và `UI_Secondary_Elements`.

Nguồn: https://developer.android.com/docs/quality-guidelines/adaptive-app-quality/tier-2.md.txt . URL từng dòng: cùng URL thêm `#<Mã>` (mã test: neo `#T-...`).

| Mã (Guideline ID) | Nhóm | Yêu cầu (dịch sát) | Mã test |
|---|---|---|---|
| `Responsive_adaptive_layouts` | User interface | App có layout responsive và adaptive cho mọi cỡ màn hình. Mọi layout phải responsive. Layout adaptive quyết định theo window size class. UI có thể gồm: navigation rail ở cạnh dẫn đầu, mở rộng thành navigation panel đầy đủ ở cỡ lớn; lưới tự đổi số cột theo cỡ cửa sổ; chữ chia thành cột trên màn lớn; panel cạnh cuối mở sẵn trên desktop, đóng trên màn nhỏ. Tạo layout nhiều pane (khi phù hợp) để tận dụng chỗ. Với Compose dùng adaptive layouts như `ListDetailPaneScaffold`. | `T-Layout_Flow` |
| `UI_Secondary_Elements` | User interface | Modal, context menu và phần tử phụ định dạng đúng trên mọi loại màn và trạng thái. Ví dụ: bottom sheet không full width trên màn lớn (đặt độ rộng tối đa); nút không full width; text field/hộp không kéo giãn full width; menu/modal nhỏ không phủ cả màn, giữ ngữ cảnh; context menu hiện cạnh phần tử đã chọn; navigation rail thay navigation bar; navigation drawer thành expanded navigation rail; dialog dùng component Material mới nhất; ảnh hiển thị đúng độ phân giải, không bị kéo giãn hay cắt. | `T-Layout_Flow` |
| `Touch_Targets` | User interface | Touch target tối thiểu 48dp. | `T-Touch_Targets` |
| `Drawable_Focus` | User interface | Drawable tuỳ biến mà tương tác được phải focus được khi thiết bị không ở Touch Mode, và có chỉ báo trực quan rõ ràng khi focus. (Drawable tuỳ biến = mọi phần tử UI không do framework Android cung cấp.) | `T-Drawable_Focus` |
| `Keyboard_Navigation` | Keyboard, mouse, trackpad | Các luồng tác vụ chính hỗ trợ điều hướng bàn phím, gồm phím Tab và phím mũi tên. | `T-Keyboard_Navigation` |
| `Keyboard_Shortcuts` | Keyboard, mouse, trackpad | Hỗ trợ phím tắt cho thao tác thông dụng như select, cut, copy, paste, undo, redo. | `T-Keyboard_Shortcuts` |
| `Keyboard_Media_Playback` | Keyboard, mouse, trackpad | Điều khiển phát media bằng bàn phím; ví dụ Spacebar play/pause. Test: bắt đầu, dừng, tạm dừng, tua lùi, tua tới. | `T-Keyboard_Media_Playback` |
| `Keyboard_Send` | Keyboard, mouse, trackpad | Phím Enter thực hiện chức năng "send" trong app giao tiếp. | `T-Keyboard_Send` |
| `Keyboard_Exit` | Keyboard, mouse, trackpad | Phím Esc thực hiện chức năng thoát/hoàn tác: đóng modal, dialog, pop-up, menu; xoá chữ tìm kiếm hoặc bỏ focus tìm kiếm; huỷ focus bàn phím; thoát video toàn màn hình/PiP/chế độ toàn màn hình/slideshow; ẩn điều khiển trên màn; huỷ timer Up Next/autoplay; bỏ chọn tất cả; huỷ đổi tên/sửa không lưu; thoát công cụ crop/transform và bỏ thay đổi. | `T-Keyboard_Exit` |
| `Context_Menus` | Keyboard, mouse, trackpad | Context menu mở được bằng chuột phải/trackpad (nút phụ hoặc chạm phụ). | `T-Context_Menus` |
| `Content_Zoom` | Keyboard, mouse, trackpad | Nội dung app zoom được bằng con lăn chuột kèm Ctrl và cử chỉ pinch trên trackpad. | `T-Content_Zoom` |
| `Hover_States` | Keyboard, mouse, trackpad | Phần tử UI bấm được có trạng thái hover (khi phù hợp) cho người dùng chuột/trackpad. | `T-Hover_States` |

Ghi chú (Google): các mã input Tier 2 cũ (`Input:Keyboard_Navigation`, `Input:Zoom`, `Input:Hover`, `Input:Keyboard_Playback`) còn trong trang hướng dẫn input cũ https://developer.android.com/guide/topics/large-screens/keyboard-mouse-and-trackpad-tier-2.md.txt : tên mã cũ, cùng nội dung.

Đối chiếu bản tóm tắt thứ cấp (blog Play 18/11/2026) về Tier 2: "Evaluates responsive multi-pane layouts, avoiding stretched UI elements, as well as basic support for external keyboard, mouse, trackpad, and stylus input", nguồn https://developer.android.com/blog/posts/google-play-adaptive-quality-standards . Blog nói gọn: stylus nằm ở Tier 3 trên trang Tier 3, không phải Tier 2. Khi hai nguồn lệch thì tin trang tier-2 và tier-3.

## 4. Tiêu chí thường không áp dụng (cách đọc của người viết)

Đây không phải câu của Google. Google không có danh sách "không áp dụng". Đây là cách đọc để agent không dựng việc thừa, và mỗi dòng "không áp dụng" vẫn phải được ghi kèm lý do trong báo cáo nghiệm thu để designer và người soát biết.

| Tiêu chí | Khi nào coi là không áp dụng | Phải ghi gì |
|---|---|---|
| `Camera_Preview` | App không mở camera | "App không dùng camera", kèm cách đã kiểm (không có quyền `CAMERA`, không có luồng chụp) |
| `Media_Projection` | App không chiếu hay ghi màn hình | Như trên |
| `Keyboard_Send` | App không phải app giao tiếp (trang Google chỉ nói "communication apps") | "App không phải app giao tiếp". Chưa có dữ liệu Google về việc ô nhập hay ô đổi tên có tính là "send" không, nên ghi đây là cách đọc và để người soát xác nhận |

Các tiêu chí khác (layout, input, multi-window) không có lý do chung để bỏ. Muốn bỏ thì phải có lý do riêng của app và có người duyệt.

## 5. Tier 1 · Adaptive differentiated (chỉ tên experience)

Nguồn: https://developer.android.com/docs/quality-guidelines/adaptive-app-quality/tier-1.md.txt . Tier 1 không còn là danh sách phẳng mà chia theo experience: Desktop, Foldables, Camera • Audio, Stylus, Cars, TV, XR, Games, Widgets. Skill này không làm Tier 1; danh sách dưới đây để biết tên khi gặp.

- Desktop (https://developer.android.com/docs/quality-guidelines/adaptive-app-quality/experiences/desktop.md.txt): `Scrollbar_Display`, `Hover_Parity`, `Desktop_Menus`, `UI_Config`, `Request_Fullscreen_Mode`, `Keyboard_Navigation` (bản nâng cao), `Keyboard_Parity`, `Input_Combinations`, `Triple_Click`, `Multitasking_Scenarios`, `Multitasking_PiP`, `Multi-Instance`, `Drag_Drop_Support` (kèm `T-Drag_Drop_Batch`), `Printing_Support`, `File_Management_Basics`, `File_Picker`, `File_Handlers`, `Custom_Cursors`, `Cursor_Target_Size`, `Cross_Device_Handoff`, `Offline_Support`, `Web_Transition`.
- Foldables (https://developer.android.com/docs/quality-guidelines/adaptive-app-quality/experiences/foldables.md.txt): `Foldables_Postures` (tabletop, book), `Foldables_Camera`, `Foldables_Multitasking_Scenarios`, `Foldables_PiP`, `Foldables_Multi-Instance`.
- Camera • Audio (https://developer.android.com/docs/quality-guidelines/adaptive-app-quality/experiences/camera-audio.md.txt): `Camera_Switcher`, `Audio_Switcher`, `Audio_Background_Playback`.
- Stylus, Cars, TV, XR, Games, Widgets: chưa đọc nội dung (ngoài phạm vi).

## 6. Window size class

Nguồn: https://developer.android.com/develop/ui/compose/layouts/adaptive/use-window-size-classes

| Lớp | Ngưỡng | Ghi chú của Google |
|---|---|---|
| Compact width | width < 600dp | 99,96% điện thoại dọc |
| Medium width | 600dp <= width < 840dp | 93,73% tablet dọc |
| Expanded width | 840dp <= width < 1200dp | 97,22% tablet ngang |
| Large width | 1200dp <= width < 1600dp | màn tablet lớn |
| Extra-large width | width >= 1600dp | màn desktop |
| Compact height | height < 480dp | 99,78% điện thoại ngang |
| Medium height | 480dp <= height < 900dp | 96,56% tablet ngang; 97,59% điện thoại dọc |
| Expanded height | height >= 900dp | 94,25% tablet dọc |

- Expanded width không còn "mở tới vô cực": nay là 840 đến 1200, có thêm Large và Extra-large.
- Quy tắc Google: lấy theo cửa sổ, không theo thiết bị (không dùng logic `isTablet`); lớp có thể đổi trong lúc chạy. Phần lớn app chỉ cần xét width; xét thêm height cho điện thoại ngang và foldable mở ngang (width Medium, height Compact thì hai pane không thực tế). Nên tối ưu cho Expanded trước rồi mới tới Medium.
- API: trang use-window-size-classes viết `currentWindowAdaptiveInfo(supportLargeAndXLargeWidth = true).windowSizeClass`; trang fold-aware viết `currentWindowAdaptiveInfoV2()` "with support for large and extra-large breakpoints by default" (https://developer.android.com/develop/ui/compose/layouts/adaptive/foldables/make-your-app-fold-aware). Release notes (https://developer.android.com/jetpack/androidx/releases/compose-material3-adaptive): 1.2.0 (22/10/2025) cho `currentWindowAdaptiveInfo()` hỗ trợ large/xlarge; 1.3.0-alpha10 (08/04/2026) "Deprecate currentWindowAdaptiveInfo and introduce V2 of it". Release notes không nêu tham số `supportLargeAndXLargeWidth`. Với 1.3.0 stable, V2 tồn tại và bản cũ deprecated; trang use-window-size-classes chưa cập nhật (xem mục 13).
- Hằng số: `WindowSizeClass.WIDTH_DP_MEDIUM_LOWER_BOUND`, `WIDTH_DP_EXPANDED_LOWER_BOUND`, `HEIGHT_DP_MEDIUM_LOWER_BOUND`; hàm `isWidthAtLeastBreakpoint`, `isHeightAtLeastBreakpoint`.

## 7. Canonical layout và API

Nguồn: https://developer.android.com/develop/ui/compose/layouts/adaptive/canonical-layouts ; điều hướng: https://developer.android.com/develop/ui/compose/layouts/adaptive/build-adaptive-navigation

| Layout | Khi dùng (Google, tóm) | API Compose |
|---|---|---|
| List-detail | Danh sách mục + chi tiết bổ sung. Expanded: hiện cả hai. Medium/compact: hiện một trong hai, Back quay về list. Đổi cấu hình giữ state: thu hẹp từ expanded thì giữ detail, ẩn list; nới từ compact (chỉ detail) lên expanded thì hiện cả hai và list đánh dấu mục đang chọn; nới từ chỉ list thì hiện list + detail placeholder. Hợp app nhắn tin, danh bạ, duyệt media. | `ListDetailPaneScaffold` (adaptive-layout) hoặc `NavigableListDetailPaneScaffold` (adaptive-navigation; bọc `ListDetailPaneScaffold`, thêm điều hướng và predictive back) + `rememberListDetailPaneScaffoldNavigator<T>()`; tối đa 3 pane (list, detail, extra tuỳ chọn); T là Parcelable để navigator tự lưu/khôi phục khi đổi cấu hình; `defaultBackBehavior` mặc định `PopUntilScaffoldValueChange` (https://developer.android.com/develop/ui/compose/layouts/adaptive/list-detail.md.txt) |
| Feed | Lưới phần tử tương đương, tự đổi số cột; hợp tin tức, mạng xã hội. | `LazyVerticalGrid(columns = GridCells.Adaptive(minSize = 180.dp))` (ví dụ của Google); `maxLineSpan` cho header full width |
| Supporting pane | Vùng chính (khoảng 2/3) + vùng phụ chỉ có nghĩa khi đi kèm vùng chính (khác list-detail). Hợp expanded + landscape. Compact: đặt phụ dưới chính hoặc trong bottom sheet. Medium: chia đôi. Expanded: 70% chính / 30% phụ. | `SupportingPaneScaffold` + `rememberSupportingPaneScaffoldNavigator()` |
| Điều hướng cấp cao | Mặc định: navigation bar khi width hoặc height compact, hoặc thiết bị ở tabletop posture; navigation rail cho các trường hợp còn lại. Có thể ép `NavigationSuiteType.NavigationDrawer` (ví dụ drawer cố định cho expanded). | `NavigationSuiteScaffold` (artifact `androidx.compose.material3:material3-adaptive-navigation-suite`), `NavigationSuiteScaffoldDefaults.calculateFromAdaptiveInfo`, tham số `layoutType` |
| Navigation 3 | Tích hợp scene strategy cho list-detail và supporting pane. | `ListDetailSceneStrategy`/`rememberListDetailSceneStrategy`, `SupportingPaneSceneStrategy`/`rememberSupportingPaneSceneStrategy` (artifact adaptive-navigation3) |

Thư viện Compose Material 3 Adaptive (https://developer.android.com/jetpack/androidx/releases/compose-material3-adaptive):
- Stable hiện hành: 1.3.0, ngày 12/08/2026. Alpha: 1.4.0-alpha03, ngày 07/10/2026. Không có RC/beta.
- Artifact (group `androidx.compose.material3.adaptive`): `adaptive`, `adaptive-layout`, `adaptive-navigation`, `adaptive-navigation3`.
- 1.3.0 thêm: adaptive-navigation3; `ListDetailPaneScaffold` và `SupportingPaneScaffold` hỗ trợ margin và edge-to-edge.
- 1.4.0-alpha01 (26/08/2026): bỏ Component Override API của `NavigationSuiteScaffold` và `ThreePaneScaffold`; hỗ trợ shape trong `AnimatedPane`.
- `NavigationSuiteScaffold` nằm ở artifact riêng, version theo Compose Material 3, chưa tra.

## 8. Android 16 và 17: orientation, resizability, aspect ratio

- **Android 16 (API 36):** với app target API 36 trở lên, hạn chế orientation, resizability, aspect ratio không còn áp dụng trên màn có smallest width từ 600 dp; app lấp đầy cửa sổ, không pillarbox. Nguồn: https://developer.android.com/about/versions/16/behavior-changes-16
  - Bị bỏ qua: `screenOrientation`, `resizeableActivity`, `minAspectRatio`, `maxAspectRatio`, `setRequestedOrientation()`, `getRequestedOrientation()`; các giá trị portrait/reversePortrait/sensorPortrait/userPortrait/landscape/reverseLandscape/sensorLandscape/userLandscape bị bỏ qua.
  - Ngoại lệ: game (theo cờ `android:appCategory`); người dùng chủ động chọn hành vi mặc định trong cài đặt tỉ lệ khung hình của thiết bị; màn nhỏ hơn sw600dp.
  - Opt-out tạm thời: `PROPERTY_COMPAT_ALLOW_RESTRICTED_RESIZABILITY` (cấp activity hoặc application). Khi opt-out, app về compatibility mode như trước.
  - Cảnh báo của Google: cho phép xoay thì activity bị tạo lại nhiều hơn, mất state nếu không lưu đúng.
  - Cờ test: compat flag `UNIVERSAL_RESIZABLE_BY_DEFAULT`.
- **Android 17 (API 37):** opt-out bị gỡ cho app target 37 trở lên. Nguồn: https://developer.android.com/about/versions/17/changes/ff-restrictions-ignored và https://developer.android.com/about/versions/17/behavior-changes-17 . Ngoại lệ vẫn giữ: game, người dùng chọn trong cài đặt tỉ lệ, màn nhỏ hơn sw600dp. Trang Android 17 ghi "smallest width is greater than 600dp", trang Android 16 ghi "sw >= 600dp". Coi 600 dp là mốc chuẩn; sai khác ghi ở mục 13.

Tóm theo `targetSdk` (tóm của bản tra; không phải câu nguyên văn của Google):

| `targetSdk` | Hệ quả trên màn sw từ 600 dp | Hệ quả trên màn sw dưới 600 dp |
|---|---|---|
| 36 | Khoá hướng và tỉ lệ bị bỏ qua. Có opt-out `PROPERTY_COMPAT_ALLOW_RESTRICTED_RESIZABILITY`, nhưng dùng thì app vào compatibility mode, trái `Config_Changes` của Tier 3 | Hạn chế vẫn được tôn trọng |
| 37 | Không còn opt-out | Hạn chế vẫn được tôn trọng |
| dưới 36 | Hạn chế vẫn áp dụng như trước; chưa có dữ liệu trong bản tra về cách Play xử lý khi Tier 3 bắt buộc (xem mục 9) | Như trên |

## 9. Mốc Google Play

Nguồn: blog https://developer.android.com/blog/posts/google-play-adaptive-quality-standards (18/11/2026), trang tổng quan mục 1, và https://developer.android.com/google/play/requirements/target-sdk

| Mốc | Nội dung (Google) | Hệ quả |
|---|---|---|
| 31/08/2026 (có thể xin gia hạn tới 01/11/2026) | App mới và bản cập nhật phải target API 36 | Từ đó khoá hướng và tỉ lệ bị bỏ qua trên màn sw từ 600 dp, trừ khi opt-out và chấp nhận compatibility mode (trượt Tier 3). Đây là suy luận từ mục 8, không phải câu của Google |
| 11/2026 | App đạt Tier 2 và Tier 1 (foldables) có thể "apply for badging" và enhanced merchandising (form ở trang tổng quan). Tên huy hiệu ở trang tổng quan: "Google Play Large Screen Badge" | Chưa rõ đạt riêng Tier 2 có đủ không (mục 13) |
| 04/2027 | App trên Play phải đạt ít nhất Tier 3 "for foldables". App không đạt "will no longer be able to publish or update on Google Play, and may have reduced visibility on the store". App cũ chưa cập nhật vẫn tải được. Google ghi baseline Tier 3 áp cho "standard applications" (game có trang riêng, chưa đọc) | **Tier 3 là hạn cứng, làm trước** |
| 04/2027 | Bắt buộc 3 ảnh chụp foldable cùng 2 ảnh điện thoại khi publish app mới hoặc cập nhật store listing | Xem định dạng ảnh bên dưới |
| 08/2027 | App mới và bản cập nhật phải target API 37 | Không còn opt-out: không thể né bằng cách khoá dọc trên màn sw từ 600 dp. Đây là suy luận từ các mốc trên, không phải câu của Google |

- Blog: "Google Play's quality framework will progressively expand to incorporate Tier 2 and Tier 1 standards across foldables, tablets, Googlebooks, and Android XR."
- Định dạng ảnh store: điện thoại landscape 16:9 (tuỳ chọn) bên cạnh portrait 9:16; foldable 1:1 inner: ít nhất 1 ảnh 1:1; foldable 4:3: ít nhất 1 ảnh inner 4:3 và ít nhất 1 ảnh outer portrait 10:16 (16:10 landscape tuỳ chọn). Chụp bằng emulator foldable 1:1/4:3 là hợp lệ; upload ở Play Console > Grow > Store presence > Store listings.
- Đừng nhầm: blog ngày 18/11/2026 áp bắt buộc Tier 3 cho "foldables"; báo chí viết rộng hơn Google. Dùng wording của Google.

## 10. Thiết bị và emulator tham chiếu

Nguồn: https://developer.android.com/docs/quality-guidelines/large-screen-app-quality (trang tổng quan). Test layout và UX ít nhất trên các loại sau:

- Googlebook (160 ppi)
- Foldable inner 1:1 (802 x 802 dp)
- Foldable inner 4:3 (1024 x 768 dp)
- Tablet 8 inch (1024 x 640 dp)
- Tablet 10,5 inch (1280 x 800 dp)
- Chromebook 13 inch (1600 x 900 dp)

Emulator Android Studio: Phone > Foldable (1:1 inner display); Phone > Foldable (4:3 inner display); Phone > Pixel Fold; Tablet > Medium Tablet; Desktop > Desktop (Preview) (cần Android Studio Canary). Ngoài ra "resizable emulator": https://developer.android.com/about/versions/12/12L/get.md.txt#resizable-emulator . Trang này không liệt kê Pixel Tablet (chưa có dữ liệu).

## 11. Input, foldable, micro (nguồn hướng dẫn kỹ thuật)

**Input** (https://developer.android.com/develop/ui/compose/touch-input/input-compatibility-on-large-screens):
- Tier 3 ở nền: bàn phím ngoài nhập chữ, chuột/trackpad click-select-scroll, stylus cơ bản và stylus text input.
- Tier 2: Tab và phím mũi tên, phím tắt (select/cut/copy/paste/undo/redo), Space play/pause, Enter = send (app giao tiếp), Esc = thoát/huỷ, chuột phải = context menu, Ctrl+cuộn và pinch = zoom, hover state, focus state cho drawable tuỳ biến, touch target 48dp.
- Tier 1 (không bắt buộc cho Tier 2): `Keyboard_Parity`, `Input_Combinations`, `Triple_Click`, `Hover_Parity`, `Custom_Cursors`, `Cursor_Target_Size`, `Scrollbar_Display`, `Drag_Drop_Support` (cộng Batch, và `Stylus_Drag_Drop` ở trang stylus), `Request_Fullscreen_Mode`.
- API Compose Google nêu: `focusable()`, `focusGroup()`, `onFocusChanged`, `onKeyEvent` (`KeyEventType.KeyUp`, `isCtrlPressed`…), `pointerInput` với `PointerEvent`/`PointerType`. Keyboard Shortcuts Helper: https://developer.android.com/develop/ui/compose/touch-input/keyboard-input/keyboard-shortcuts-helper.md.txt (chưa đọc). Trang input hướng dẫn right-click bằng `View.OnContextClickListener` (qua `AndroidView`); không thấy modifier Compose riêng cho right-click (kiểm 21/12/2026).
- Hover: Google nêu hai ví dụ: đổi icon con trỏ khi hover phần tử tương tác; hiển thị phản hồi trực quan khi hover item trong list/grid. API (kiểm 21/12/2026, https://developer.android.com/develop/ui/compose/touch-input/user-interactions/handling-interactions.md.txt): `Modifier.hoverable(interactionSource)` phát `HoverInteraction.Enter/Exit`, `collectIsHoveredAsState()`, và `Modifier.clickable` đã "implicitly hoverable". Đổi con trỏ: `Modifier.pointerHoverIcon` (và `stylusHoverIcon`), kiểu `PointerIcon` (https://developer.android.com/reference/kotlin/androidx/compose/ui/input/pointer/package-summary.md.txt).
- Keyboard Shortcuts Helper (kiểm 21/12/2026): trang không có API thuần Compose. Dùng `Activity.onProvideKeyboardShortcuts(data, menu, deviceId)` với `KeyboardShortcutGroup` và `KeyboardShortcutInfo` (framework, API 24 trở lên, mở bằng Meta+/); mở từ code bằng `requestShowKeyboardShortcuts()` trên Activity.
- Android 17: nếu target 37 và dùng thiết bị nhập vật lý, ký tự mật khẩu bị ẩn theo `show_passwords_physical`. Chỉ liên quan app có ô mật khẩu.

**Foldable** (https://developer.android.com/develop/ui/compose/layouts/adaptive/foldables/make-your-app-fold-aware):
- Tier 3 chỉ yêu cầu giữ state khi gập/mở và test trên emulator Foldable 1:1 và 4:3. Không có yêu cầu tabletop/book/hinge ở Tier 3 hay Tier 2. Tabletop và book là Tier 1 (`Foldables_Postures`).
- API: `collectFoldingFeaturesAsState()` (từ `WindowInfoTracker`); thuộc tính `FoldingFeature`: `state` (FLAT/HALF_OPENED), `orientation` (HORIZONTAL/VERTICAL), `occlusionType` (NONE/FULL), `isSeparating`, `bounds`; `windowPosture` từ `currentWindowAdaptiveInfoV2()`. Không nên đặt điều khiển sát nếp gập khi `isSeparating` là true. Tabletop = HALF_OPENED + HORIZONTAL; book = HALF_OPENED + VERTICAL.
- `NavigationSuiteScaffold` mặc định dùng navigation bar ở tabletop posture (mục 7).

**Multi-window, micro, đổi cấu hình** (Tier 3 và https://developer.android.com/develop/ui/compose/layouts/adaptive/support-multi-window-mode):
- Từ Android 10 (API 29): multi-resume, mọi activity ở RESUMED khi multi-window; callback `onTopResumedActivityChanged(topResumed)` báo lên/xuống vị trí top resumed (dùng cho micro/camera). Trang nói app không bắt buộc nhả camera khi mất focus, nhưng phải xử lý đúng khi bị ngắt (ví dụ `CameraDevice.StateCallback#onDisconnected()`). Với micro trang không nêu callback riêng: chưa có dữ liệu về hành vi `AudioRecord` khi app khác chiếm micro.
- Có thể tự xử lý đổi cấu hình bằng `android:configChanges="screenSize|smallestScreenSize|screenLayout|orientation"`; khi đó nhận `onConfigurationChanged()` thay vì bị huỷ và tạo lại. Lưu state: https://developer.android.com/topic/libraries/architecture/saving-states.md.txt
- `Audio_Background_Playback` (Tier 1): "Always use a foreground service with your audio app"; app không hiển thị phải có thông báo thường trực không tắt được. Đó là yêu cầu cho phát lại; trang không nói riêng về ghi âm. Chưa có dữ liệu Google về yêu cầu cho ghi âm nền.
- Android 17 "Background audio hardening": app target 37 tương tác audio khi ở nền phải có foreground service có khả năng while-in-use (https://developer.android.com/about/versions/17/behavior-changes-17; chi tiết ở https://developer.android.com/about/versions/17/changes/bg-audio, chưa đọc). App ghi âm khi ở nền cần đọc trang bg-audio.
- Multi-instance: trang multi-window nêu khi gập thiết bị đang chạy 2 instance, một instance có thể bị kết thúc.

## 12. Google không nói gì

Những chỗ dưới đây agent hay điền bằng trí nhớ. Nếu cần một con số hay quy tắc ở đây, ghi "chưa có dữ liệu" hoặc đưa vào lớp "mặc định, designer chốt lại".

- **Margin, gutter, số cột, độ rộng dòng của Material 3**: chưa lấy được từ nguồn chính (các URL m3.material.io window-size-classes và compact trả 404; layout-overview chỉ trả tiêu đề). Chỉ có: codelab https://developer.android.com/codelabs/adaptive-material-guidance (lưới 12 cột cho khung 1440dp; pane padding 16dp; khoảng cách card 24dp; dòng mô tả tối đa 60 ký tự; margin "can be fixed or scale between sizes", không có số), là ví dụ của bài tập, không phải bảng quy chuẩn. Tier 2 `UI_Secondary_Elements` nhắc "maximum width" cho bottom sheet, nút, text field nhưng không nêu số dp. Các trang m3.material.io đã thử (window-size-classes, expanded, canonical-layouts, bottom-sheets specs) trả 404 hoặc chỉ trả tiêu đề do render phía client, nên **không có con số nào về margin hay bề rộng tối đa của sheet từ nguồn chính**; đừng ghi số từ trí nhớ. Câu của Google không kèm số: "Set a max width on content and components to prevent stretching full width"; "a bottom sheet can become a side sheet at larger sizes"; compact một pane, medium 1 đến 2 pane, large và extra-large nhiều pane (https://developer.android.com/design/ui/mobile/guides/layout-and-content/adapt-layout.md.txt). Muốn có bảng thật thì mở m3.material.io bằng trình duyệt thật hoặc dùng Figma Android UI Kit https://www.figma.com/community/file/1478523627015571873/android-ui-kit và https://www.figma.com/community/file/1504631597454929506/design-an-adaptive-android-layout . Mọi số margin, bề rộng tối đa trong skill này là lớp "mặc định, designer chốt lại".
- **Thứ tự ưu tiên giữa lớp bề rộng và lớp chiều cao** ở tổ hợp rộng Expanded, cao Compact (ví dụ điện thoại 412 dp nằm ngang): không có câu nào. Google chỉ nói xét thêm height cho điện thoại ngang và nêu ví dụ Medium × Compact.
- **Lớp cửa sổ tính theo cả cửa sổ hay theo phần dùng được sau insets**: không có câu nào.
- **Mức tăng xếp hạng hay lượt cài** cho app đạt chuẩn: Google không nêu số trong các trang đã đọc. Nguồn thứ cấp (báo, qua kết quả tìm kiếm, chưa mở) nói app đạt chuẩn rank cao hơn; chưa xác minh.
- **Ngày phát hành Android 17**: trang hành vi Android 17 không nêu (chưa có dữ liệu).
- **Dialog tự dựng có đạt ý "dialog dùng component Material mới nhất" không**: Google không định nghĩa "mới nhất" ngoài câu đó.
- **Giữ micro khi mất focus trong multi-window**: hai trang nói lệch nhau (mục 13, điểm 1).
- **Tier 2 có bao gồm Tier 3 không**: trang không nói bằng chữ (mục 1).

## 13. Chưa rõ

1. Micro: `T-Multi-Window_Resources` (Tier 3) nói app nền phải "relinquished the camera or mic" khi app khác lên top; trang multi-window nói app không bắt buộc nhả camera khi mất focus, chỉ phải xử lý bị ngắt. Hai câu lệch nhau. Với app ghi âm liên tục, chưa rõ Google coi giữ micro khi mất focus là đạt hay không. Chưa có dữ liệu về `AudioRecord`. Câu hỏi chuẩn cho dev: "khi app khác chiếm micro trong multi-window, bản phát hành giữ hay nhả mic, và UI nhận tín hiệu bị ngắt từ đâu?" App có ghi âm nền thì trang `bg-audio` của Android 17 (mục 11) thuộc danh sách phải đọc ở bước tra lại trước khi nghiệm thu.
2. "Tier 2 bao gồm Tier 3" là suy luận (mục 1).
3. Ngưỡng 600 dp: Android 16 viết "smallest width >= 600dp"; Android 17 viết "greater than 600dp".
4. API đọc window size class: trang use-window-size-classes (`supportLargeAndXLargeWidth`) so với trang fold-aware (`currentWindowAdaptiveInfoV2()`); release notes xác nhận V2 thay bản cũ từ 1.3.0-alpha10, không nhắc tham số. Phiên bản tối thiểu của `compileSdk` và Compose mà thư viện đòi: chưa kiểm.
5. Chưa xác minh từ nguồn chính: version artifact `material3-adaptive-navigation-suite`; tên huy hiệu "Optimized for large screens" (chỉ qua tìm kiếm; trang tổng quan ghi "Google Play Large Screen Badge"); đạt riêng Tier 2 có đủ để xin huy hiệu không (blog ghi "Tier 2 và Tier 1 (foldables)").
6. Đã thấy link nhưng chưa đọc: archive Tier 2 2026-04-07, https://developer.android.com/about/versions/17/changes/bg-audio, experience Stylus, "support different display sizes", Keyboard Shortcuts Helper (đã nắm tên API ở mục 11, chưa đọc kỹ trang), URL phụ của trang tổng quan ở mục 1.
7. Material 3 margin, gutter, cột, độ rộng dòng: xem mục 12. Chưa có dữ liệu.
8. Pixel Tablet và Pixel Fold đời sau: trang tổng quan liệt kê emulator Pixel Fold và Medium Tablet, không nêu Pixel Tablet.
9. Skill chính thức của Google (mục 15) lệch trang Tier 2 ở `ListDetailPaneScaffold`; skill ghi điều kiện tiên quyết riêng (Navigation 3). Google không nói app nào nên theo hướng nào.

Tham khảo thêm: gallery layout mẫu https://developer.android.com/large-screens/gallery . Google nêu hơn 580 triệu thiết bị màn lớn (blog Play 18/11/2026).

## 14. Bảng ánh xạ ID cũ sang tên mới

Nguồn: https://developer.android.com/docs/quality-guidelines/archive/adaptive/id-map-ls-adaptive.md.txt (đọc 21/12/2026; bảng tạo 26/02/2026). Dùng khi gặp mã `LS-xx` hay `T3-x`/`T2-x` trong tài liệu cũ. Dưới đây là các ví dụ lấy từ trang, không phải toàn bảng.

| Mã cũ | Tên mới |
|---|---|
| LS-C1, LS-C2 | `Config_Changes`, `Config_Combinations` |
| LS-M2 | `Multi-Resume` |
| LS-I2 | `Mouse_Trackpad_Basic` |
| LS-U1, LS-U2, LS-U3, LS-U4 | `Responsive_adaptive_layouts`, `UI_Secondary_Elements`, `Touch_Targets`, `Drawable_Focus` |
| LS-I3, LS-I4, LS-I5, LS-I6 | `Keyboard_Navigation`, `Keyboard_Shortcuts`, `Keyboard_Media_Playback`, `Keyboard_Send` |
| LS-I7, LS-I8, LS-I9 | `Context_Menus`, `Content_Zoom`, `Hover_States` |
| T3-1, T3-2, T3-6 | `T-Config_Orientation`, `T-Config_State`, `T-Multi-Window_Resources` |
| T2-1, T2-10 | `T-Layout_Flow`, `T-Hover_States` |
| LS-F1, LS-D1, LS-P1 (Tier 1) | `Foldables_Postures`, `Drag_Drop_Support`, `Custom_Cursors` |

`Keyboard_Exit` là mã mới, không có dòng ánh xạ (Tier 2 cũ chỉ có LS-U1 đến U4 và LS-I3 đến I9). Cũng không có mã cũ cho `Audio_Switcher`, `Audio_Background_Playback`, `Camera_Switcher`.

## 15. Skill adaptive chính thức của Google

Google có một skill cho agent: https://github.com/android/skills/blob/main/jetpack-compose/adaptive/SKILL.md (đọc 21/12/2026). Thư mục gồm `SKILL.md` và `references/` (`custom_cursors.md`, `foldable-tabletop.md`, `keyboard_shortcuts.md`, `letterboxing.md`, `tooltips.md`, thư mục con `android`; trang nói danh sách có thể bị cắt): https://github.com/android/skills/tree/main/jetpack-compose/adaptive/references . Repo ghi giấy phép Apache License 2.0 (https://github.com/android/skills, file `LICENSE.txt`); repo không ghi riêng giấy phép cho nội dung dịch từ developer.android.com. Front matter: name `adaptive`, tác giả Google LLC, `last-updated` 2026-12-05.

**Điều kiện tiên quyết (câu của Google):** app Compose toàn bộ và dùng Navigation 3.

**Nó dạy gì**, theo quy trình 9 bước:
1. Thêm screenshot test (Compose Preview Screenshot Testing) với annotation `FormFactorPreviews` cho Phone, Foldable, Tablet, Desktop.
2. Sửa letterboxing: bỏ `resizeableActivity=false`, `minAspectRatio`, `maxAspectRatio`, mọi `screenOrientation` cố định và `setRequestedOrientation`/`SCREEN_ORIENTATION_*` trong code.
3. Điều hướng thích ứng: `NavigationSuiteScaffold`, `NavigationSuiteItem`, `rememberNavigationSuiteScaffoldState()` với `show()`/`hide()`.
4. Multi-pane bằng scene của Navigation 3: `rememberListDetailSceneStrategy`, `rememberSupportingPaneSceneStrategy` (artifact `adaptive-navigation3`), metadata `listPane(detailPlaceholder)`, `detailPane()`, `mainPane()`, `supportingPane()`.
5. Danh sách thích ứng: `LazyVerticalGrid(GridCells.Adaptive(w.dp))`, `StaggeredGridCells.Adaptive`; danh sách không lazy dùng `Grid` (thử nghiệm, Compose 1.11.0-beta01, `@OptIn(ExperimentalGridApi::class)`).
6. Ẩn app bar khi cuộn: `exitUntilCollapsedScrollBehavior`, `enterAlwaysScrollBehavior`.
7. Giữ state khi đổi cấu hình: `rememberSaveable`, `rememberSerializable`, `rememberLazyListState()` và họ hàng; Media3 lưu `savedPositionMs`, `savedPlayWhenReady`.
8. Desktop: phím tắt, tooltip, con trỏ tuỳ chỉnh (mỗi cái một file reference).
9. Foldable tabletop: nội dung chính nửa trên, điều khiển nửa dưới.
Cuối quy trình: chạy test, không tự cập nhật ảnh tham chiếu screenshot, nhắc người dùng duyệt diff.

**Luật cứng của nó (câu của Google):** không dùng `ListDetailPaneScaffold` và `SupportingPaneScaffold` (dùng `SceneStrategy`); không bao giờ thêm `android:configChanges` hay `android:screenOrientation` vào manifest (vì che lỗi mất state); kiểm mọi `remember`, không chỉ `mutableStateOf`; không ép list-detail khi detail cần nhiều chỗ (ảnh, media) trừ khi được yêu cầu; detail trong list-detail không có mũi tên Back.

**Quy tắc phím trong `keyboard_shortcuts.md`:** dùng `onPreviewKeyEvent` cho phím phải chạy khi text field đang focus (vì `onKeyEvent` không thấy phím text field đã ăn); chỉ xử lý `KeyEventType.KeyDown` và bỏ qua lặp (`repeatCount`); Ctrl là modifier chính; không đè phím soạn chữ chuẩn; Escape chỉ để đóng UI tạm, không phải Back; gắn handler đúng tầm (toàn app ở scaffold gốc, modal trong dialog hay sheet); mỗi mục Keyboard Shortcuts Helper phải có handler khớp.

**Nó không phủ** (đọc từ `SKILL.md` và hai reference; các reference còn lại chưa đọc):
- Quy trình thiết kế trên Figma, spec, token.
- Window size class và ngưỡng breakpoint (trang tự ghi là không định nghĩa).
- Mã tiêu chí và mã test `T-...`, mốc Play, ảnh chụp foldable.
- Điện thoại nằm ngang (compact height): không có bước riêng.
- Audit hay checklist nghiệm thu theo tiêu chí (chỉ có screenshot test).
- Multi-window, multi-resume, mất micro hay camera.
- Context menu chuột phải, hover state, Ctrl+cuộn zoom, focus state cho drawable tuỳ biến, touch target 48dp (không có trong `SKILL.md`).
- TV, Auto, XR: có trong mô tả nhưng không có bước.
- Phiên bản tối thiểu của Navigation 3 và Material 3 adaptive: không ghi.

**Chỗ lệch cần biết:**
- Trang Tier 2 lấy `ListDetailPaneScaffold` làm ví dụ, skill của Google cấm nó vì giả định Navigation 3. Hai điều này không mâu thuẫn nếu hiểu skill là hướng dẫn cho app đã dùng Nav3, nhưng Google không nói vậy. Skill này không chọn hộ: dev chọn theo app đang dùng Navigation Compose hay Nav3 (xem `compose-port.md`).
- Skill của Google cấm thêm `configChanges`; một số app tự xử lý `configChanges` để Activity không dựng lại và dùng điều đó để giữ state. Trang multi-window của Google (mục 11) vẫn nêu `configChanges` là một cách hợp lệ. Hai hướng đều có nguồn Google; hướng nào đạt `T-Config_State` thì phải thử bằng máy.
