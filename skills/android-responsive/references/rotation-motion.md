# Chuyển động khi cửa sổ đổi cỡ

File này dùng khi designer muốn app chuyển động liền mạch lúc xoay máy, gập mở, kéo cửa sổ hay khi bố cục đổi từ một pane sang hai pane. **Google không có tiêu chí nào về việc này.** `Config_Changes` chỉ đòi giữ state, không đòi chuyển động. Mọi thứ trong file là phần làm thêm tuỳ app; không đưa nó vào báo cáo nghiệm thu Tier 3 hay Tier 2 như một mục bắt buộc.

Đọc mục 1 và 2 trước (hai lớp chuyển động và điều kiện làm được), rồi mục 3 (thử máy thật trước khi vẽ). Mục 5 là bảng điểm xuất phát, mục 6 là quy ước.

## Mục lục

1. Hai lớp chuyển động
2. Điều kiện để app làm được
3. Rủi ro hai lớp chồng nhau, và thử máy thật trước
4. Ví dụ một app đã chọn
5. Bảng "thứ nên đi liền mạch" theo loại màn
6. Quy ước chuyển động
7. Bàn giao trên Figma
8. Điều chưa biết

## 1. Hai lớp chuyển động

Lớp **Google** và lớp **mặc định** được tách bằng nhãn. Tên kiểu `rotationAnimation` và điều kiện để từng kiểu có hiệu lực dưới đây **ghi theo trí nhớ về API, chưa tra lại nguồn Google** (không có trong bản tra ngày 17/12/2026); agent phải tra lại trước khi dựa vào.

| Lớp | Ai điều khiển | App làm được gì |
|---|---|---|
| Hoạt ảnh xoay của hệ thống | Android: chụp ảnh màn hình cũ rồi xoay hoặc mờ dần sang màn mới | Chỉ chọn kiểu qua `WindowManager.LayoutParams.rotationAnimation` (xoay, mờ chéo, cắt thẳng, liền mạch; theo trí nhớ, chưa tra). Không đổi được thời lượng |
| Chuyển động bố cục trong app | App | Phần tử đi từ chỗ cũ sang chỗ mới thay vì nhảy. Làm được khi Activity không bị dựng lại lúc xoay (mục 2) |

Cùng một cơ chế dùng lại cho gập, mở, kéo cỡ cửa sổ và một pane sang hai pane, vì với app tất cả đều là "cửa sổ đổi cỡ". Điều này là cách đọc của người viết: Google không phân biệt.

## 2. Điều kiện để app làm được

- **Activity không bị dựng lại khi đổi cấu hình.** Nếu Activity dựng lại, mọi `remember` mất, cây Compose dựng lại từ đầu, và không còn phần tử nào "đi từ chỗ cũ" vì chỗ cũ không còn. Hai cách giữ Activity (xem thêm `compose-port.md`): tự xử lý bằng `android:configChanges="screenSize|smallestScreenSize|screenLayout|orientation"` (trang multi-window của Google nêu cách này, https://developer.android.com/develop/ui/compose/layouts/adaptive/support-multi-window-mode), hoặc cho Activity dựng lại và khôi phục state; khi đó chuyển động liền mạch giữa hai bố cục cần cách khác, và chưa có dữ liệu trong nguồn về cách đó.
- Skill adaptive của Google cấm thêm `android:configChanges` vào manifest vì nó che lỗi mất state (xem `google-criteria.md` mục 15). Nếu app theo hướng đó thì phần chuyển động của file này khó làm. Dev và designer cùng quyết hướng nào, skill không chọn hộ.
- Cần một cơ chế trượt phần tử giữa hai bố cục trong Compose. Ví dụ một app đã dùng: `SharedTransitionLayout` bọc `NavHost` (ở dạng experimental). Các API mới hơn có thể cần Compose cao hơn bản app đang dùng: chưa kiểm.
- Hệ thống Android 16 trở đi: với app target 36 trở lên, xoay được phép trên màn sw từ 600 dp (`google-criteria.md` mục 8); Google cảnh báo cho phép xoay thì activity bị tạo lại nhiều hơn.

## 3. Rủi ro hai lớp chồng nhau, và thử máy thật trước

Trong lúc hệ thống còn phủ ảnh chụp màn hình cũ, chuyển động của app có thể không thấy, hoặc thấy thành giật. App không điều khiển được lớp hệ thống ngoài việc chọn kiểu. Vì vậy:

1. **Thử máy thật trước, vẽ sau.** Giai đoạn đầu: quay video chậm cảnh xoay ở từng kiểu `rotationAnimation` trên máy thật, xem còn bao nhiêu thời gian nhìn thấy để app chuyển động. Chỉ khi biết còn thời gian mới đáng vẽ storyboard.
2. Số đo emulator chỉ để tham khảo. **Đã đo** ở một app mẫu: video emulator ở kiểu mặc định cho đoạn hình đổi lúc xoay dài 0,05 đến 0,32 giây; `screenrecord` tự cấu hình lại khi xoay nên số này không đủ để chọn kiểu hay mức dàn dựng. App khác đo lại trên máy thật.
3. Duyệt cuối bằng video quay trên máy thật, không bằng bản mô phỏng.

## 4. Ví dụ một app đã chọn

Đây là lựa chọn của một app (app mẫu, ghi âm và ghi chú), không phải yêu cầu. Lý do: người dùng hay xoay máy khi đang ghi âm, nên một cú nhảy hay chớp lúc đó nhìn thấy ngay. Đánh đổi: thêm công việc dàn dựng cho mọi màn, và phụ thuộc vào việc Activity không dựng lại. App không có tình huống xoay giữa chừng thì phần việc này có thể bỏ.

## 5. Bảng "thứ nên đi liền mạch" theo loại màn

Điểm xuất phát, **mặc định, designer chốt lại**. Cột 3 lấy từ app mẫu làm ví dụ.

| Loại màn | Thứ nên đi liền mạch khi xoay | Ví dụ |
|---|---|---|
| Màn toàn màn hình đang chạy việc (ghi âm, phát) | Quan trọng nhất. Hiệu ứng nền (shader, canvas) không chớp, không khởi động lại; bộ đếm và nhãn trạng thái trượt sang chỗ mới, bộ đếm không nhảy số | Timer và pill trượt sang trái, ba nút tròn điều khiển trượt sang phải. Có shader AGSL nên dựng luôn state dự phòng cho Android dưới 13 kèm toggle |
| Danh sách chính | Thanh công cụ nổi, ô tìm kiếm, nút chính trượt tới chỗ mới; danh sách giữ mục đang ở đầu màn | Thanh dưới gồm tìm kiếm, nút trạng thái nổi, nút ghi |
| Màn chi tiết, đọc dài | Giữ dòng đang đọc ở cùng vị trí mắt; player và tab đổi cỡ, không dựng lại. Đang sửa thì giữ con trỏ và bàn phím | |
| Giới thiệu, paywall | Một cột sang hai cột: hero trượt sang trái, khối chữ và nút trượt sang phải. Số hay hiệu ứng chạy một lần không chạy lại | Số phần trăm của một paywall đứng yên |
| Sheet, thẻ nổi | Giữ nguyên trạng thái mở, chỉ đổi bề rộng và vị trí | |
| Một pane sang hai pane | Pane chi tiết trượt vào từ phải khi cửa sổ đủ rộng, trượt ra khi thu hẹp | |

Mỗi hàng phải có "xoay xong là bấm được ngay": nếu hoạt ảnh chặn thao tác thì sai (mục 6).

## 6. Quy ước chuyển động

Mặc định, designer chốt lại, trừ khi ghi khác.

- **Token chuyển động.** Đặt tên theo hành động trước (ví dụ `motion/reflow`), rồi biến (thời lượng, lò xo), tên theo chỗ dùng chỉ là mapping. Thêm vào chỗ sinh token của app (file nguồn, không sửa tay file sinh ra). Không số thô thời lượng hay độ cong trong mã màn.
- **Tôn trọng cài đặt tắt hoạt ảnh của máy.** Đọc hệ số hoạt ảnh của hệ thống (app mẫu đọc `ANIMATOR_DURATION_SCALE`); khi tắt thì bố cục nhảy thẳng. Trong nguồn Google đã đọc không có câu về điều này; đây là thực hành chung, ghi vào lớp mặc định.
- **Không chặn thao tác.** Xoay xong là bấm được ngay, không chờ hoạt ảnh. Dùng hoạt ảnh có thể ngắt.
- **Không làm lại hiệu ứng một lần.** Số, dòng chữ chạy từng ký tự, hay hoạt ảnh vào màn không chạy lại chỉ vì cửa sổ đổi cỡ.
- **Shader hay canvas nền** không khởi động lại khi đổi cỡ; giữ cùng một thể hiện, chỉ đổi kích thước vùng vẽ.

## 7. Bàn giao trên Figma

- Một frame storyboard cho mỗi loại màn cần dàn dựng: các khung chính (trước, giữa, sau) xếp ngang, mỗi khung ghi mốc thời gian, kèm mũi tên chuyển động cho phần tử chính.
- Ghi chú kèm: thứ đi liền mạch (bảng mục 5), token chuyển động dùng, hành vi khi tắt hoạt ảnh, và câu "lớp hệ thống không mô phỏng được ở đây".
- **Không giả lập lớp hệ thống** (ảnh chụp, xoay, mờ chéo) trên Figma hay board. Chỉ mô phỏng lớp của app. Duyệt cuối bằng video quay trên máy thật.
- Bản tĩnh của một màn lấy trạng thái cuối chuyển động, không lấy khung giữa; nếu cần khung giữa thì ghi mốc thời gian trong tên frame.

## 8. Điều chưa biết

- Các kiểu `rotationAnimation`, điều kiện để từng kiểu có hiệu lực, và lớp hệ thống che app bao lâu trên từng bản Android: ghi theo trí nhớ về API, chưa tra nguồn, chưa thử trên máy (trong app mẫu).
- API Compose mới để trượt phần tử giữa hai bố cục và phiên bản Compose tối thiểu: chưa kiểm.
- Cách giữ chuyển động liền mạch khi Activity bị dựng lại: chưa có dữ liệu trong nguồn.
