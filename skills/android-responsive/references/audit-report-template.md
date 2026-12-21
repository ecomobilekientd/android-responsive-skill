# Khuôn báo cáo audit gộp

Khuôn này dùng cho bản gộp của nhiều lô audit Figma (quy trình ở `figma-audit.md`, mục 7). Chép phần dưới đường kẻ vào file báo cáo, xoá dòng ví dụ rồi điền. Mỗi phần có một dòng ví dụ đã ẩn danh; ví dụ chỉ để thấy dạng, không phải số liệu của app bạn.

Quy ước: mức A sai rõ, B xấp xỉ đã biết còn đó, C kế thừa từ nguồn, D cần designer quyết (câu hỏi có/không). "Sửa ở": `frame` là sửa trực tiếp ở frame responsive; `nguồn + frame` là nguồn cũng sai, sửa nguồn rồi nhân lại.

---

# Audit Figma bản responsive · <ngày>

- **Đối tượng:** file `<khoá file>`, page `<tên page>`, `<n>` frame (`<n>` frame màn ở `<k>` cỡ, `<m>` frame chỉ lint). Version đem audit: `<tên version>` (`<id version>`).
- **Chuẩn so:** ảnh chụp native 360×800 của bản debug ở commit `<commit>` (`<thư mục ảnh>`), chuỗi và mã của app, ảnh native đã đưa lên Figma. Chưa đối chiếu bản đang phát hành trên store.
- **Chế độ:** chỉ đọc. Chưa bàn UX. `<n lô>` lô gộp lại; lô `<tên lô>` chốt lại một số mục D của lô mẫu nên lấy theo lô đó.
- **Giới hạn:** ảnh native chỉ có ở cỡ điện thoại dọc; mọi cỡ rộng so bằng mã, spec, và so với frame ở cỡ điện thoại ngang. Không có ảnh native cho: `<liệt kê state>`.
- **Cỡ:** `<mã cỡ, rộng×cao, đại diện>` (một dòng một cỡ hoặc gộp một dòng).
- **Nguồn dòng:** `<quy ước viết tắt tên lô và số # trong bảng của lô>`.
- **Kết luận:** CHƯA khớp hoàn toàn so với bản debug `<commit>`; chưa đối chiếu bản đang phát hành. Chữ, icon, cấu trúc phần lớn khớp; còn `<a>` nhóm lỗi A, nặng nhất là `<ba điều>`.

*Ví dụ dòng kết luận:* CHƯA khớp hoàn toàn so với bản debug; còn 21 nhóm lỗi A, nặng nhất là chấm radio sai màu ở 22 frame paywall, tiêu đề của màn đang xử lý ở 7 frame, thiếu một dòng chữ ở một biến thể paywall.

## 1. Bảng tổng (sau khi khử trùng)

Quy ước đếm: mỗi nhóm lỗi đếm một lần ở màn chính của nó, kể cả khi lan sang màn khác. Ghi rõ ngoại lệ nếu có.

| Nhóm | Frame | A | B | C | D |
|---|---|---|---|---|---|
| `<nhóm màn>` | `<n>` | `<n>` | `<n>` | `<n>` | `<n>` |
| Tổng | `<tổng frame>` | `<tổng A>` | `<tổng B>` | `<tổng C>` | `<tổng D>` |

*Ví dụ dòng:* | Paywall chính | 15 | 4 | 1 | 0 | 3 |

Dòng kiểm: tổng frame theo nhóm, trừ frame nằm ở hai nhóm, cộng frame chỉ lint, bằng tổng frame trên page. Ghi phép tính ngay dưới bảng.

## 2. Lỗi mức A

Cột "Sửa ở" theo quy ước ở đầu file.

| # | Màn | App là gì → frame là gì | Frame (cỡ + id) | Node chính | Cách sửa gợi ý | Sửa ở |
|---|---|---|---|---|---|---|
| A1 (`<lô> <số>`) | Chi tiết, đang xử lý | App: tiêu đề là thanh shimmer → frame hiện chữ thật | S `<id>`, H `<id>` | `<id node>` | Thay chữ bằng thanh shimmer như frame nguồn của state này | frame |

Ghi chú dưới bảng nếu có mục "A, kế thừa" mà designer có thể muốn coi là C.

## 3. Mức C (kế thừa từ nguồn)

| # | Màn | App → frame (nguồn) | Frame | Node | Gợi ý | Sửa ở |
|---|---|---|---|---|---|---|
| C1 (`<lô> <số>`) | Danh sách, chip | App "Ideas 2" → frame "Ideas 5" (nguồn `<id>` cũng 5) | mọi frame danh sách ở các cỡ | `<id nếu có>` | Đổi 5 thành 2 | nguồn + frame |

Đầu mục này nhắc: sửa ở nguồn thì phải nhân lại sang page responsive hoặc sửa tay cả frame, trừ khi ghi khác.

## 4. Mức D (danh sách câu hỏi có/không)

Nhóm theo màn. Mỗi dòng là một câu hỏi designer trả lời được bằng có hoặc không, kèm node.

- D1 (`<lô> <số>`). Sidebar ở cỡ S thiếu wordmark; muốn thêm không? (`<id>`)
- D2 (`<lô> <số>`). Thanh tìm kiếm ở S bị ép thành nút tròn 48×48 và mất placeholder (không méo); giữ nút tròn hay dùng biến thể chuẩn? (`<id>`)

Câu hỏi kèm không đếm riêng: `<các câu phụ>`.

## 5. Mức B (xấp xỉ đã biết, còn đó)

Nhóm theo màn; mỗi nhóm một đoạn ngắn kèm số mục trong ngoặc. Mỗi mục trỏ về dòng trong bảng "lệch có chủ ý / dựng xấp xỉ" của spec dựng.

- Paywall (1): icon 5 hàng lợi ích là vòng tròn giữ chỗ, ở `<số>` frame (spec dựng, bảng xấp xỉ).

**Xấp xỉ đã biết nay không còn:** `<mục đã sửa, theo nhóm>`. *Ví dụ:* tab đang chọn của màn đang xử lý đúng app; Share và More đã ở dáng disabled.

## 6. Đã kiểm và đúng với app

Một dòng một nhóm; nêu cái gì đã so và so với chuẩn nào, để người đọc biết audit không chỉ đi tìm lỗi.

- Chữ: paywall chính, 8/8 frame khớp 100% file chuỗi (giá lấy từ ảnh native).
- Ảnh: hero FILL không méo (tỉ lệ khung bằng tỉ lệ ảnh gốc).

## 7. Độ phủ

| Nhóm | Frame | Qua script | Đã nhìn ảnh | Chỉ qua script (id) |
|---|---|---|---|---|
| `<nhóm>` | `<n>` | `<n>` | `<n>` | `<id, id…>` hoặc "không" |

Nhiễu của script ở đợt này: `<một đoạn ngắn; trỏ tới figma-audit.md mục 10>`. Script không thấy override trong instance và không đọc màu pixel, nên `<các mục phải nhờ ảnh>`.

## 8. Mâu thuẫn giữa các lô

Nêu hai phía, không tự phán. Nếu đã gỡ bằng mã ở lượt soát thì ghi bằng chứng.

1. Ảnh native cho màn chi tiết: lô `<A>` ghi "không có ở bất kỳ page nào" (chỉ xét trong Figma); lô `<B>` dùng ảnh trong thư mục baseline. Hai bên nói về hai nơi khác nhau; Figma đúng là không có.
