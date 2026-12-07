# Kế hoạch dựng: Website HDS — V1

Đặc tả gốc: [SPEC.md](../SPEC.md) (Quân duyệt 2026-12-07 14:41).
Danh sách việc để đánh dấu: [tasks/todo.md](todo.md).
Trạng thái: **bản nháp chờ Quân duyệt** (cổng 2). Đã qua một lượt rà của agent riêng; các điểm nó tìm được đã đưa vào kế hoạch. Không viết code tính năng trước khi Quân duyệt kế hoạch này.

## Tổng quan

Website được dựng theo **lát dọc**: mỗi lát là một con đường hoàn chỉnh từ dữ liệu tới màn hình, chạy được và kiểm được, chứ không dựng hết cơ sở dữ liệu rồi mới dựng giao diện. Thứ tự đi từ việc rủi ro nhất (hạ tầng, khoá bí mật, đường deploy) tới việc an toàn nhất (chữ, SEO). Có bốn điểm dừng để Quân xem tận mắt: trang mẫu theo hướng B, khu quản trị chạy được, form Contact cùng bản privacy, và gói trình duyệt ở cổng ship.

## Các quyết định kỹ thuật

- **Không chạy Supabase trên máy.** Máy Quân không có Docker, mà Supabase local cần Docker. Thay vào đó dùng hai dự án Supabase trên mây trong tài khoản của Quân: `hds-dev` để dựng và chạy test, `hds-prod` cho web thật (gói miễn phí cho hai dự án). Lược đồ nằm trong `supabase/migrations/` và được áp cho cả hai, nên hai bên luôn giống nhau.
- **Ảnh tải thẳng từ trình duyệt lên Storage, server chỉ xử lý sau.** Vercel giới hạn mỗi yêu cầu gửi lên server khoảng 4,5 MB, trong khi ảnh chụp công trình thường 5–15 MB. Vì vậy trang quản trị xin một "đường tải có chữ ký" (signed upload URL) rồi tải ảnh gốc thẳng vào bucket riêng `originals`; sau đó server tải ảnh gốc về, dùng `sharp` tạo ba cỡ AVIF và WebP vào bucket công khai `project-images`. Ảnh gốc không bao giờ ra ngoài.
- **Font tự lưu.** Newsreader và Figtree được tải lúc build bằng `next/font` và phục vụ từ chính tên miền của web; trình duyệt người xem không gọi Google.
- **Trang công khai dựng sẵn, làm mới theo yêu cầu.** Trang dự án và danh sách được lưu đệm; khi admin lưu, server gọi `revalidatePath` cho Home, `/projects` và trang dự án đó. Đây là cách đạt ĐK3 (hiện ngay, không deploy lại).
- **Kiểm tra tự động trên GitHub.** Mỗi lần push, GitHub Actions chạy typecheck, lint, test hàm và quét khoá. Repo công khai nên GitHub Actions miễn phí.
- **Khoá bí mật do Quân tự dán.** Dobby không được nhập khoá vào ô nào. Quân dán khoá vào `.env.local` trên máy và vào Environment Variables của Vercel; Dobby chỉ viết tệp mẫu `.env.example` có tên biến, không có giá trị.

## Sơ đồ phụ thuộc

```
T1 khung Next.js + công cụ kiểm
 ├─ T2 Supabase dev: bảng + RLS + test RLS
 │    └─ T3 đường deploy Vercel + quét khoá
 │         └─ T4 trang mẫu hướng B (ảnh giữ chỗ)  ── Quân xem ──┐
 │              ├─ T5 trang dự án                               │
 │              │    └─ T6 trang Projects + lọc                  │
 │              │         └─ T7 Home thật + đếm chữ              │
 │              └─ T8 đăng nhập admin                            │
 │                   └─ T9 admin thêm/sửa dự án + publish        │
 │                        ├─ T10a tải ảnh + tạo cỡ → T10b alt, thứ tự
 │                        └─ T11 admin cài đặt                   │
 ├─ T12 bản nháp privacy (song song được)  ── Quân duyệt ──┐     │
 │                                         T13 form Contact      │
 │                                          └─ T14 email Resend + danh sách enquiry
 ├─ T15 chữ các trang (song song được)  ── Quân duyệt ──┐
 │                                     T15b Services, About (sau T11)
 │                                     T16 nhập 5 dự án thật (sau T10b)
 └───────────────────────────────────── T17 SEO + giữ Supabase thức
                                         T18a dựng hds-prod → T18b kiểm trước ra mắt → cổng ship
```

## Danh sách việc (chi tiết trong `todo.md`)

### Giai đoạn 1: Nền móng (rủi ro cao nhất trước)

- T1 Khung Next.js và công cụ kiểm (S)
- T2 Supabase dev: lược đồ, RLS, test RLS (M) — ĐK5
- T3 Đường deploy Vercel và quét khoá (S) — ĐK5

**Điểm kiểm A:** build sạch, test RLS qua, một bản preview trên Vercel mở được, quét khoá sạch.

### Giai đoạn 2: Phần công khai

- T4 Trang mẫu hướng B với ảnh giữ chỗ (M) — **Quân xem và duyệt giao diện**
- T5 Trang từng dự án (M) — ĐK7
- T6 Trang Projects và bộ lọc theo loại (S) — ĐK7
- T7 Home thật và lệnh đếm chữ (M) — ĐK1, ĐK2

**Điểm kiểm B:** Lighthouse điện thoại trên preview ≥ 90 cho ba trang (ĐK6 đo sớm, khi trang còn ít thứ, để sửa rẻ).

### Giai đoạn 3: Khu quản trị

- T8 Đăng nhập admin (M)
- T9 Admin thêm, sửa, đăng dự án (M) — ĐK3 phần chữ
- T10a Tải ảnh lên và tạo cỡ (M) — ĐK3 đầy đủ
- T10b Alt, thứ tự, ảnh bìa, xoá ảnh (S)
- T11 Admin cài đặt: liên hệ, loại công trình, dòng "Working with us" (S)

**Điểm kiểm C:** Playwright chạy ĐK3 trên preview; **Quân thử thêm một dự án** bằng tài khoản của mình, và nhìn danh sách Deployments trên Vercel để xác nhận không có lượt deploy mới (cách này không cần cấp thêm khoá Vercel cho Dobby).

### Giai đoạn 4: Contact và quyền riêng tư

- T12 Bản nháp privacy policy và collection notice (S, chữ) — ĐK9, **Quân duyệt**
- T13 Form Contact ghi vào `enquiries` (M) — ĐK4, ĐK5
- T14 Email báo qua Resend và trang xem enquiry (S)

**Điểm kiểm D:** gửi form thử trên preview, có đúng một dòng, có email báo; anon không đọc được bảng.

### Giai đoạn 5: Nội dung, SEO, ra mắt

- T15 Chữ cho Home, Services, About, Contact (S, chữ) — **Quân duyệt**
- T15b Trang Services và About (S)
- T16 Nhập năm dự án thật với ảnh từ Portfolio HDS (M)
- T17 SEO: metadata, sitemap, robots, LocalBusiness, và lệnh giữ Supabase thức (S) — ĐK8
- T18a Dựng môi trường thật `hds-prod` (S)
- T18b Kiểm trước ra mắt và gói trình duyệt (M) — ĐK1–ĐK9, đo lại ĐK1, ĐK2 với ảnh và chữ thật

**Cổng ship (Quân):** duyệt gói trình duyệt, chọn gói Vercel và Supabase (Q8), rồi mới gắn `harrydesignstudio.com`.

## Việc Quân phải làm bằng tay (mỗi việc một thao tác)

| Lúc | Việc | Vì sao Dobby không làm |
| --- | --- | --- |
| T2 | Cho phép Dobby tạo dự án `hds-dev` qua connector Supabase, hoặc tự tạo trên supabase.com | Tạo tài nguyên trong tài khoản của Quân cần Quân đồng ý |
| T2 | Dán `SUPABASE_SERVICE_ROLE_KEY` vào `.env.local`; tắt "Allow new users to sign up" trong Supabase Authentication | Dobby không nhập khoá bí mật, không đổi cài đặt bảo mật thay Quân |
| T3 | Trên vercel.com: Add New → Project → chọn repo `hds-website`; dán biến môi trường; bật Protection Bypass for Automation và dán mã bypass vào `.env.local` và GitHub Secrets. Trên GitHub: bật Secret scanning và Push protection | Đăng nhập, khoá và cài đặt bảo mật là của Quân |
| T8 | Tạo tài khoản admin trong Supabase Auth (Dobby đưa từng bước) | Mật khẩu là của Quân |
| T14 | Tạo tài khoản Resend, dán `RESEND_API_KEY` | Tạo tài khoản và khoá là của Quân |
| T18a | Đồng ý tạo `hds-prod`; tắt tự đăng ký; dán khoá prod vào biến Production của Vercel | Như T2, T3 |
| T16 | Xác nhận folder `Portfolio HDS` nào thuộc dự án nào nếu tên folder không rõ | Chỉ Quân biết |
| Ship | Trỏ DNS của `harrydesignstudio.com` sang Vercel; nâng gói nếu chọn | Đăng công khai và tiền |

## Có thể làm song song

T12 (privacy) và T15 (chữ) là việc viết, không đụng code, nên có thể chạy trong một phiên riêng cùng lúc với giai đoạn 2–3, miễn là phiên đó chỉ ghi vào `docs/` và `content/`. Mọi việc khác phải tuần tự vì cùng đụng lược đồ dữ liệu.

## Ba chỗ kế hoạch xin sửa đặc tả (duyệt kế hoạch là duyệt luôn ba chỗ này)

Agent rà riêng tìm ra ba chỗ đặc tả đã duyệt cần sửa. Dobby chưa sửa `SPEC.md`; khi Quân duyệt kế hoạch, Dobby sửa đặc tả theo đúng ba dòng dưới và ghi vào Nhật ký.

1. **Khách không được chèn thẳng vào `enquiries`** (SPEC mục 5, quy tắc RLS). Đặc tả cho vai anon "chỉ chèn" vào bảng. Nhưng khoá anon là công khai, nên một bot có thể gửi thẳng vào API của Supabase, đi vòng qua honeypot, giới hạn số lần và email báo, lại tự điền được các cột như `consent_at`. Sửa: bỏ quyền chèn của anon; server chèn qua hàm `submit_enquiry()` sau khi đã kiểm. Thêm bảng `rate_limits` (không vai công khai nào đọc ghi được).
2. **Mẫu code lọc ở SPEC mục 8 sai:** `.eq('building_types.slug', …)` không lọc gì cả, phải dùng `building_types!inner(...)`. Thêm: trang công khai đọc bằng client anon không dùng cookie.
3. **Thêm vào SPEC mục 5:** Supabase và hàm Vercel đặt ở Sydney (`ap-southeast-2`, `syd1`), vừa nhanh hơn cho khách Sydney vừa giúp bản privacy nói được "dữ liệu lưu ở Úc" (APP 8 về gửi dữ liệu ra nước ngoài); Next.js từ bản 15.2.3.

## Thư viện sẽ cài (SPEC mục 10 bắt hỏi trước)

`next`, `react`, `@supabase/supabase-js`, `@supabase/ssr`, `sharp`, `server-only`, `zod` (kiểm dữ liệu form), `resend`; công cụ dựng và kiểm: `typescript`, `eslint`, `vitest`, `@playwright/test`, `@axe-core/playwright`, `@lhci/cli`. Duyệt kế hoạch là duyệt danh sách này; thư viện ngoài danh sách vẫn phải hỏi.

## Rủi ro và cách giảm

| Rủi ro | Mức | Cách giảm |
| --- | --- | --- |
| Ảnh lớn làm Lighthouse dưới 90 | Cao | Tạo sẵn AVIF ba cỡ; ảnh bìa Home dùng `fetchpriority="high"` và `srcset`; đo ở điểm kiểm B, trước khi có nhiều thứ trên trang |
| Chữ lớn đè ảnh không đủ tương phản (Accessibility) | Trung bình | Lớp phủ tối dần ở mép dưới ảnh; test axe trong Playwright |
| `sharp` chạy quá thời gian cho phép của hàm Vercel với ảnh rất lớn | Trung bình | Giới hạn ảnh gốc 25 MB; xử lý từng ảnh một; nếu vẫn quá giờ thì tạo cỡ bằng một lệnh chạy trên máy cho đợt nhập đầu |
| Supabase gói miễn phí tạm dừng | Trung bình | Vercel Cron gọi một truy vấn nhẹ mỗi ngày (T17) |
| Repo công khai làm lộ khoá | Cao | `.gitignore` chặn `.env*`; GitHub push protection chặn khoá ngay lúc push; quét khoá trong GitHub Actions sau mỗi lần build (ĐK5) |
| Spam qua form Contact | Trung bình | Không cho anon chèn thẳng; honeypot; giới hạn 5 lần mỗi giờ mỗi IP băm trong bảng `rate_limits` |
| Khoá bypass của Vercel làm công cụ kiểm vào được bản preview đang khoá | Thấp | Mã bypass chỉ ở `.env.local` và GitHub Secrets; có trong danh sách quét khoá |
| Ảnh Portfolio HDS thiếu hoặc mờ cho vài dự án | Trung bình | Dự án thiếu ảnh để ẩn (`is_published = false`) thay vì đăng với ảnh xấu |

## Câu hỏi còn mở

- Q8 (gói Vercel và Supabase) chỉ cần trả lời ở cổng ship; lúc dựng dùng gói miễn phí.
- Q5 (ai quản trị) cần chốt trước T8, khi tạo tài khoản.
