# Android responsive skill

Skill cho Claude Code để làm **bản responsive đa màn hình cho app Android** (Jetpack Compose) theo "Adaptive app quality guidelines" của Google, đạt tối thiểu **Tier 2 · Adaptive optimized**: từ đo bản hiện tại, viết plan, thiết kế theo cỡ cửa sổ, dựng lên Figma, audit lại so với app, tới ghi chú port cho dev.

Skill không gắn với app nào. Nó gom lại một đợt làm thật trên một app (đo ở 9 khung, dựng 138 frame trên Figma, audit ra 21 nhóm lỗi vẽ sai rõ) rồi rút thành quy trình, khuôn và danh mục lỗi dùng lại được. Mọi ví dụ đã ẩn danh.

## Cài

```bash
git clone https://github.com/ecomobilekientd/android-responsive-skill.git && mkdir -p ~/.claude/skills && cp -r android-responsive-skill/skills/* ~/.claude/skills/
```

Mở phiên Claude Code mới trong thư mục app và nói "lên plan responsive đa màn hình cho app này, tối thiểu Tier 2 của Google", hoặc gọi tay `/android-responsive`. Chi tiết: [SETUP.md](SETUP.md).

## Có gì trong đây

```
skills/android-responsive/
  SKILL.md                         điểm vào: quy trình 8 bước (0–7), 3 cổng duyệt, 10 luật vàng
  references/
    google-criteria.md             tiêu chí Tier 3, Tier 2, mã test, window size class, thiết bị tham chiếu,
                                   Android 16/17, mốc Google Play (có URL và ngày tra)
    frames-and-insets.md           bộ 9 khung cần vẽ và soát, phần dùng được sau insets, bàn phím
    baseline-audit.md              đo bản hiện tại: quét repo, đo trên emulator, khuôn bảng kết quả
    plan-template.md               khuôn plan, câu hỏi cho designer và cho dev
    layout-patterns.md             bố cục theo loại màn × lớp cửa sổ, cửa sổ thấp, ca hành vi hai pane
    input-layer.md                 focus, hover, bàn phím, chuột, Esc, zoom, vùng bấm 48
    rotation-motion.md             chuyển động khi xoay và đổi cỡ cửa sổ
    figma-build.md                 cấu trúc page theo cỡ màn, cách dựng, chia lô, soát sau khi dựng
    figma-audit.md                 audit frame so với app: chuẩn so, hai chặng, bốn mức, gộp và soát
    audit-report-template.md       khuôn báo cáo audit
    compose-port.md                ghi chú port sang Compose, gắn với mã test của Google
    pitfalls.md                    48 lỗi đã gặp: lỗi là gì, vì sao, cách kiểm
    worked-example.md              một ca trọn vẹn, đã ẩn danh
  scripts/
    figma-frame-lint.js            so frame với frame nguồn qua Figma MCP, chỉ đọc
```

## Quy trình tóm tắt

| Bước | Việc | Cổng |
|---|---|---|
| 0 | Hỏi đầu vào: mục tiêu, repo nào là bản thật, bàn giao ở đâu | |
| 1 | Tra lại chuẩn Google, ghi ngày | |
| 2 | Đo bản hiện tại ở 9 khung, không sửa mã | |
| 3 | Viết plan: khoảng cách theo tiêu chí, bố cục theo màn, điểm cần chốt | Cổng 1: designer chốt hướng |
| 4 | Thiết kế: số chung, cửa sổ thấp, cửa sổ rộng, chuyển động, input | Designer duyệt mẫu từng nhóm (không phải cổng) |
| 5 | Dựng Figma theo cỡ màn, soát độc lập sau mỗi đợt | Cổng 2: designer xác nhận bản Figma ổn định (mỗi lượt ghi vẫn cần duyệt) |
| 6 | Audit frame so với app, báo cáo bốn mức | Cổng 3: designer quyết sửa gì |
| 7 | Ghi chú dev, port Compose, nghiệm thu bằng test của Google | |

## Ba điều skill giữ chặt

1. **Tách ba lớp.** Yêu cầu của Google (có nguồn và ngày), số đã đo (có điều kiện đo), mặc định làm việc (chưa duyệt). Không trộn.
2. **Đo trước, vẽ sau.** Số đo quyết định thứ tự ưu tiên: ở app mẫu, chỗ vỡ nặng nhất là điện thoại nằm ngang, còn cửa sổ rộng phần lớn chỉ giãn và trống.
3. **Người dựng không tự chấm.** Mọi đợt ghi Figma có một lượt soát bằng script và một lượt bằng mắt, do agent khác làm.

## Lưu ý

- Tiêu chí của Google đổi theo đợt. `google-criteria.md` ghi ngày tra; skill yêu cầu tra lại ở bước 1 và trước nghiệm thu.
- Các số bố cục trong `layout-patterns.md` và `figma-build.md` là mặc định của một app. App khác phải dò lại.
- Google có skill adaptive chính thức cho phần viết mã Compose ([android/skills](https://github.com/android/skills/tree/main/jetpack-compose/adaptive), Apache 2.0). Skill này bổ sung phần thiết kế, điện thoại nằm ngang, Figma, audit và mốc Google Play; không chép nội dung của skill đó.
