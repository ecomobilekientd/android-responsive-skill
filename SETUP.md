# Cài đặt

## 1. Cần có

- Claude Code (CLI, desktop app hoặc extension IDE).
- Repo của app Android cần làm. Skill đọc manifest, mã Compose và file chuỗi.
- Tuỳ bước:
  - Bước đo: Android Studio có emulator (Medium Tablet, Foldable, một điện thoại), hoặc máy thật bật USB debugging; `adb` trong PATH.
  - Bước dựng và audit Figma: Figma MCP đã kết nối (`use_figma`, `get_screenshot`, `save_file_version`) và plugin Figma chính thức cho Claude Code (có skill `figma-use`).

Thiếu emulator hay Figma thì skill vẫn chạy được tới plan nháp và sẽ nói rõ phần nào còn thiếu.

## 2. Cài skill

Cho mọi dự án trên máy:

```bash
git clone https://github.com/ecomobilekientd/android-responsive-skill.git && mkdir -p ~/.claude/skills && cp -r android-responsive-skill/skills/* ~/.claude/skills/
```

Chỉ cho một dự án (chạy trong thư mục gốc của dự án, sau khi đã clone ở trên):

```bash
mkdir -p .claude/skills && cp -r /đường/dẫn/tới/android-responsive-skill/skills/* .claude/skills/
```

Skill được nạp khi mở phiên mới. Phiên đang mở không thấy skill vừa cài.

## 3. Chạy thử

Mở phiên Claude Code trong thư mục app rồi nói một trong các câu:

- "Lên plan responsive đa màn hình cho app này, tối thiểu Tier 2 của Google."
- "Đo xem app này lên tablet và xoay ngang vỡ ở đâu."
- "Audit bản responsive trên Figma so với app." (kèm link file Figma)

Hoặc gọi tay `/android-responsive`.

Kiểm skill đã nạp: hỏi "bạn có skill android-responsive không". Nếu chưa, xem lại thư mục `~/.claude/skills/android-responsive/SKILL.md` có tồn tại không rồi mở phiên mới.

## 4. Cập nhật

```bash
cd android-responsive-skill && git pull && cp -r skills/* ~/.claude/skills/
```

## 5. Trước khi dùng cho một app mới

- Tra lại `references/google-criteria.md`: file ghi ngày tra, tiêu chí của Google có thể đã đổi.
- Các số bố cục trong `references/layout-patterns.md` là mặc định của một app. Dò lại cho app của bạn.
- `scripts/figma-frame-lint.js` chỉ đọc, nhưng vẫn nên chạy trên một frame trước khi chạy cả page.
