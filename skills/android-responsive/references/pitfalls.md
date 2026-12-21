# Lỗi hay gặp và cách kiểm

Danh mục này gom từ một đợt làm thật: đo bản hiện tại của một app ở 9 khung, dựng 138 frame responsive trên Figma bằng cách nhân bản frame điện thoại, rồi audit lại toàn bộ so với app. Mỗi dòng là một lỗi đã xảy ra, không phải lỗi tưởng tượng.

Cách dùng: đọc nhóm 1 trước khi vẽ bố cục, nhóm 2 và 3 trước khi dựng frame, nhóm 4 trước khi giao việc cho agent con. Khi audit, dùng cột "Cách kiểm" làm danh sách soát.

## Mục lục

1. Bố cục và hành vi (lỗi thiết kế)
2. Nhân bản frame sang cỡ khác (lỗi dựng Figma)
3. Sai state, sai dữ liệu mẫu, sai token
4. Quy trình và giao việc cho agent

## 1. Bố cục và hành vi

| # | Lỗi | Vì sao xảy ra | Cách kiểm |
|---|---|---|---|
| 1.1 | Quyết bố cục theo loại máy ("là tablet thì…") | Quen nghĩ theo thiết bị. Cửa sổ app đổi cỡ được lúc đang chạy: chia đôi màn hình, cửa sổ desktop, gập mở | Mọi điều kiện bố cục phải viết bằng dp của cửa sổ hoặc của khung chứa. Tìm trong mã các hàm kiểu `isTablet`, `smallestScreenWidthDp` |
| 1.2 | Chỉ xét bề rộng | Điện thoại 412 dp nằm ngang là khoảng 914 × 411: rộng Expanded nhưng cao Compact. Áp bố cục hai pane vào đây thì pane chi tiết không chứa nổi top bar, tab và player | Luôn xét cả chiều cao. Mặc định (designer chốt lại): cao dưới 480 thì dùng bố cục "cửa sổ thấp" dù bề rộng là bao nhiêu |
| 1.3 | Màn con đo theo cả màn hình | Mã dùng `LocalConfiguration.screenWidthDp` hoặc `screenHeightDp`. Khi màn nằm trong pane, bề rộng của nó không còn bằng cửa sổ | `rg -n -e screenWidthDp -e screenHeightDp`. Thay bằng `BoxWithConstraints` hoặc bề rộng pane |
| 1.4 | Phần tử phụ kéo giãn hết cửa sổ | `fillMaxWidth()` không có trần. VD (app mẫu) ở tablet 1280: dòng chữ đọc 1232 dp (cây UI), player khoảng 1248 dp, CTA khoảng 1180 dp (ước từ ảnh) | Mọi nút, ô nhập, player, cột đọc, sheet đều có bề rộng tối đa. Chụp ở khung rộng nhất và đo |
| 1.5 | Lớp mờ của sheet hẹp theo sheet | Sheet tự vẽ lớp mờ bên trong nội dung thay vì dùng scrim của cửa sổ. Sheet bị giới hạn 640 dp thì hai bên cửa sổ vẫn sáng | Mở từng sheet ở khung rộng, nhìn hai mép cửa sổ |
| 1.6 | Hero phóng theo chỗ trống, không có trần và sàn | Hệ số kiểu `min(rộng/360, cao/440)`. Ở cửa sổ ngang chiều cao quyết định nên hero nhỏ lại; ở cửa sổ thấp hero mất hẳn | Chụp hero ở khung thấp nhất và cao nhất. Đặt trần, sàn, hoặc đổi sang hai cột |
| 1.7 | Đệm insets chỉ trên và dưới | Khi nằm ngang, tai thỏ sang cạnh trái (đo: 45–52 dp) và thanh 3 nút sang cạnh phải (48 dp). Chữ và nút chui dưới cả hai | Bật thanh 3 nút, xoay ngang, chụp. Đệm theo `WindowInsets.safeDrawing` cả bốn cạnh; nền và shader vẫn tràn viền |
| 1.8 | Quên bàn phím ở cửa sổ thấp | Đo với Gboard: bàn phím cao 235–261 dp, phần còn lại cho app chỉ 97–122 dp. Vừa một ô nhập 48 và một hàng công cụ 48 | Mỗi state có gõ chữ phải có frame "bàn phím mở" ở khung thấp. Giữ ô đang gõ và một hàng công cụ, phần khác ẩn hoặc cuộn |
| 1.9 | Sidebar kiểu đẩy cắt nội dung | Sidebar đẩy nội dung sang phải nhưng nội dung giữ nguyên bề rộng, nên phần bên phải rơi khỏi cửa sổ | Mở sidebar ở mọi khung rộng. Chọn rõ: nội dung bị đẩy và cắt, hay co lại bằng chỗ còn trống, hay sidebar thành cột cố định |
| 1.10 | Màn "không cuộn" mất nút chính | Paywall và onboarding thường thiết kế vừa khít một màn dọc. Ở cửa sổ thấp CTA và link pháp lý rơi khỏi màn | Mọi màn có CTA phải có lối thoát: hai cột hoặc cuộn. Kiểm CTA còn thấy ở khung 800 × 360 |
| 1.11 | Nút đóng chồng lên phần tử khác | Nút X neo góc phải trên, thẻ gói hoặc giá cũng dồn lên khi thiếu chiều cao. Bật thanh 3 nút thì X nằm dưới thanh | Kiểm vùng 48 × 48 quanh nút X không giao với phần tử bấm được nào, ở cả hai kiểu thanh điều hướng |
| 1.12 | Vùng bấm tụt dưới 48 dp khi co cho máy hẹp | Co hàng, chip, tab cho vừa 320 dp bằng cách giảm chiều cao | Quét mọi phần tử bấm được ở khung hẹp nhất, báo cái nào nhỏ hơn 48 × 48 |
| 1.13 | Lớp cửa sổ tính lệch vì insets | Cửa sổ cao 900 là Expanded, nhưng phần dùng được sau thanh hệ thống là 816, tức Medium | Ghi rõ hàm đọc lớp cửa sổ trả về số nào. Không đặt mốc bố cục sát ngưỡng |
| 1.14 | Tưởng `Esc` tự hoạt động như Back | Đo qua adb: `Esc` không rơi về Back, app không phản ứng gì. Phím `Tab` đưa focus ra taskbar hệ thống | Mỗi hành vi `Esc` trong bảng phím phải tự nối. Thử bằng bàn phím thật trước khi kết luận |
| 1.15 | Tin rằng state được giữ vì bản demo giữ | Bản demo tự xử lý `configChanges` nên Activity không dựng lại. Bản phát hành có thể khác | Hỏi dev bản phát hành giữ state bằng gì. Thử xoay khi đang gõ, đang phát, đang mở sheet |

## 2. Nhân bản frame sang cỡ khác

Cách dựng nhanh nhất là nhân bản frame điện thoại rồi xếp lại. Cách này mang theo mọi thứ của frame nguồn, kể cả thứ không còn đúng.

| # | Lỗi | Vì sao xảy ra | Cách kiểm |
|---|---|---|---|
| 2.1 | Phần tử giữ toạ độ tuyệt đối của frame nguồn | Con có vị trí tuyệt đối hoặc constraint trái không đi theo khi thẻ đổi bề rộng. Ví dụ thật: tag khuyến mãi phải nằm góc phải trên thẻ, sau khi nhân bản thì trôi vào giữa thẻ ở 6 cỡ; radio nằm ngoài thẻ ở máy hẹp | Với mỗi con đặt tuyệt đối, so khoảng cách tới mép phải của cha với frame nguồn. Script báo mọi con nằm ngoài khung cha |
| 2.2 | Dùng lại `imageTransform` giữa các cỡ | Ảnh ở chế độ CROP mang ma trận của khung cũ. Khung mới khác tỉ lệ thì ảnh méo: kéo dọc 1,6 lần ở tablet dọc, nén 10% ở desktop (tính từ `imageTransform`, chưa xác nhận bằng mắt) | Tính tỉ lệ ảnh từ `imageTransform` và so với tỉ lệ khung. Ưu tiên FILL. Luôn nhìn ảnh chụp, không tin số |
| 2.3 | Crop mất chủ thể | FILL vào khung khác tỉ lệ thì cắt bớt. Ví dụ thật: hero ở máy hẹp chỉ còn dải trên; banner cắt 36% chiều cao, mất chip chính | Mỗi ảnh ghi "vùng chủ thể". Sau khi dựng, nhìn từng ảnh ở từng cỡ xem vùng đó còn đủ không |
| 2.4 | Dùng nhầm ảnh của màn khác | Nhân bản từ một màn gần giống rồi quên đổi ảnh | So hash ảnh: cùng một màn thì mọi cỡ phải cùng hash, hai màn khác nhau thì khác hash |
| 2.5 | Đệm kế thừa làm lệch tâm | Thẻ nhân bản mang đệm trái phải không đều của khung cũ. Ví dụ thật: tiêu đề và nút của một sheet lệch tâm 111 dp | Tính tâm ngang của tiêu đề so với tâm thẻ. Lệch quá 1 dp là lỗi |
| 2.6 | Instance bị ép cỡ hoặc kéo giãn | Kéo instance cho vừa chỗ thay vì đổi biến thể. Ví dụ thật: thanh tìm kiếm 288 × 64 ép thành nút tròn 48 × 48, mất chữ gợi ý; nút tròn 40 phóng lên 48 | So cỡ instance với cỡ component gốc. Khác thì phải là chủ ý có ghi lại |
| 2.7 | Fill trắng thô, không gắn biến | Khung bọc mới tạo nhận fill mặc định. Ví dụ thật: pane trắng tinh trong khi app là xám rất nhạt; một băng trắng che nội dung | Lint mọi fill SOLID không gắn variable. Tách riêng khung bố cục với hình vẽ để bớt nhiễu |
| 2.8 | Layer ẩn nằm ngoài khung | Status bar, gesture bar của frame nguồn bị ẩn rồi bỏ quên, toạ độ không còn nghĩa | Liệt kê mọi con ẩn có toạ độ ngoài khung. Dọn ở lượt soát cuối, có danh sách id |
| 2.9 | Ẩn nhầm cả một hàng chức năng | Ẩn top bar để lấy chỗ cho bàn phím, quên rằng app luôn hiện nó. Mất X, Undo, Redo, Save | Mỗi state có danh sách phần tử bắt buộc. Kiểm có mặt và đang hiện, không chỉ có trong cây layer |
| 2.10 | Bỏ bớt phần tử để vừa chỗ mà không ghi | Ví dụ thật: sheet đổi tên ở điện thoại ngang bỏ icon và tiêu đề; sidebar bỏ wordmark | Mọi thứ bỏ đi so với bản điện thoại phải vào bảng "lệch có chủ ý", có lý do |
| 2.11 | Khung hướng dẫn insets lọt vào bản bàn giao | Layer guide dùng lúc dựng vẫn đang hiện | Ẩn mọi layer guide trước khi bàn giao. Giữ layer, không xoá, để lượt sau bật lại được |

## 3. Sai state, sai dữ liệu mẫu, sai token

| # | Lỗi | Vì sao xảy ra | Cách kiểm |
|---|---|---|---|
| 3.1 | Dùng chữ của state khác | Hai state trông giống nhau. Ví dụ thật: màn trống dùng chữ của state "đang ghi note đầu tiên" | So từng chuỗi với file chuỗi của app, theo đúng state |
| 3.2 | State đang xử lý hiện nội dung thật | Nhân bản từ state chính rồi chỉ thêm khối tiến trình. Ví dụ thật: tiêu đề thật thay vì thanh shimmer; khối tiến trình xếp ngang trong khi mã chỉ có dạng cột; hình minh hoạ 51 dp thay vì 128 dp | Đọc mã hoặc preview của đúng state đó. Không suy state phụ từ state chính |
| 3.3 | Thiếu phần tử có điều kiện | Phần tử chỉ hiện ở một nhánh. Ví dụ thật: dòng "No commitment" chỉ hiện khi chọn gói tuần, thiếu ở cả 7 cỡ | Đọc các nhánh `if` trong mã cho state đang vẽ |
| 3.4 | Dữ liệu mẫu tự mâu thuẫn | Mỗi frame sửa tay một ít. Ví dụ thật: chip ghi 5 note, sidebar cùng frame ghi 2; hai ô đã tick cạnh nhãn "0 of 2 complete"; snackbar nhắc tới thư mục không có trong danh sách | Dùng một bộ dữ liệu mẫu cho mọi frame, lấy từ fixture của app. Đếm chéo các con số trong cùng frame |
| 3.5 | Gắn biến trông giống nhưng sai nghĩa | Chọn biến theo màu nhìn thấy. Ví dụ thật: chấm radio gắn biến "chữ trên nền brand" (gần đen) thay vì "chữ trên nút chính" (trắng); sai ở 22 frame | So tên biến đang gắn với tên token trong mã, không so bằng mắt |
| 3.6 | Font hoặc style lệch token | Frame nguồn dùng font cũ. Ví dụ thật: mốc thời gian dùng một font mono khác token của app | Liệt kê mọi họ font trong frame, so với token |
| 3.7 | Kế thừa lỗi của frame nguồn | Nguồn sai thì mọi cỡ sai. Trong đợt audit, 15 nhóm lỗi là loại này | Audit frame nguồn trước khi nhân bản. Lỗi ở nguồn thì sửa ở nguồn rồi nhân lại |
| 3.8 | Lấy khung giữa của hoạt ảnh làm bản tĩnh | Ví dụ thật: logo splash dừng ở 3600 ms, đang giữa chuyển động | Bản tĩnh lấy trạng thái cuối. Nếu cần khung giữa thì ghi rõ mốc thời gian trong tên frame |
| 3.9 | Ảnh raster cũ thay cho phần app vẽ bằng mã | Hero lấy từ board cũ, khác hero app đang vẽ | Thay bằng ảnh chụp native mới nhất, ghi commit của bản chụp |
| 3.10 | Ảnh chuẩn chụp sai lúc hoặc đặt sai tên | Ví dụ thật: ảnh chụp giữa hoạt ảnh; ảnh tên "onboarding 4" thực ra là paywall; ảnh "rename" là đổi tên thư mục chứ không phải đổi tên note | Mở từng ảnh chuẩn và đối chiếu nội dung với tên trước khi dùng làm chuẩn |

## 4. Quy trình và giao việc cho agent

| # | Lỗi | Vì sao xảy ra | Cách tránh |
|---|---|---|---|
| 4.1 | Agent dựng tự chấm bài của mình | Nó nhìn ảnh với kỳ vọng của chính nó. Trong đợt làm thật, lượt soát độc lập tìm ra lỗi màu CTA, lệch tâm và crop mà lô dựng báo "xong" | Hai lượt soát độc lập sau mỗi đợt dựng: một lượt cấu trúc bằng script, một lượt bằng mắt, đều do agent khác làm |
| 4.2 | Chỉ soát bằng script | Script bỏ qua node ẩn (kể cả node bị override ẩn đi), không lint màu bên trong instance và không đọc màu pixel | Mọi nhóm màn phải có lượt nhìn ảnh. Ghi rõ frame nào chỉ qua script |
| 4.3 | Viết luật từ tiền đề chưa kiểm | Ví dụ thật: spec ghi "khoá tab khi đang xử lý", mã cho thấy app không khoá tab | Trước khi ghi một hành vi vào spec, tìm dòng mã hoặc preview chứng minh |
| 4.4 | Xoá node khi sửa | Agent thay cụm cũ bằng cụm mới rồi xoá cụm cũ | Luật: ẩn, không xoá. Chỉ xoá đúng id nêu trong spec, và ghi lại đã xoá gì |
| 4.5 | Không có mốc quay lại | Ghi hàng trăm node mà không lưu version | Lưu version có tên trước và sau mỗi lượt ghi. Giữ bảng hoàn tác (id, cha cũ, x, y, cỡ) khi dời hàng loạt |
| 4.6 | Lẫn số ước từ ảnh với số đo | Số đọc trên ảnh thu nhỏ sai thang | Mỗi số ghi nguồn: cây UI, `dumpsys`, hay "ước từ ảnh". Số ước không dùng để chốt |
| 4.7 | Coi "chọn hướng" là "chốt UI" | Designer nói làm hai pane, agent ghi luôn số bề rộng pane thành quyết định | Tách ba lớp: yêu cầu của Google, quyết định của designer, mặc định làm việc chưa duyệt. Lớp thứ ba luôn mang nhãn |
| 4.8 | Gọi bản debug là "bản live" | Chuẩn so là ảnh chụp bản debug ở một commit, chưa chắc trùng bản đang phát hành | Báo cáo ghi rõ commit của chuẩn so và câu "chưa đối chiếu bản trên store" nếu đúng vậy |
| 4.9 | Giao một agent chạy quá dài | Một lô 100 lượt ghi thì cuối lô agent quên luật đầu lô | Chia theo section, mỗi lô có điểm dừng và báo cáo. Một lô ghi, một lô khác soát |
| 4.10 | Chạy song song khi khuôn chưa chốt | Nhiều agent cùng dò một kiểu bố cục, mỗi bên ra một kiểu | Dựng một frame mẫu, duyệt, rồi mới chạy song song. Brief của các lô sau chỉ ghi phần khác bản mẫu |
| 4.11 | Dời section khi lô khác đang ghi | Toạ độ tuyệt đối của lô đang chạy thành sai | Mỗi lô sở hữu một section. Việc xếp lại cả page chạy riêng, khi không lô nào đang ghi |
| 4.12 | Gộp báo cáo mà không soát lại | Bản gộp đổi mức lỗi, trỏ nhầm số mục, rơi dòng | Bản gộp phải qua một lượt soát đối chiếu từng dòng với file gốc trước khi tới tay designer |
