# Danh sách việc: Website HDS — V1

Kế hoạch: [tasks/plan.md](plan.md). Đặc tả: [SPEC.md](../SPEC.md).
Mọi việc đều phải qua chuẩn chung trước khi được đánh dấu xong: `npm run typecheck`, `npm run lint`, `npm test` đều qua; commit và push; ghi trạng thái vào `docs/Kế hoạch - Website HDS.md`.

---

## Giai đoạn 1: Nền móng

### T1: Khung Next.js và công cụ kiểm

**Mô tả:** Tạo dự án Next.js 15 (App Router, TypeScript strict) với một trang Home tạm, cài sẵn ESLint, Vitest, Playwright, và GitHub Actions chạy kiểm mỗi lần push.

**Tiêu chí đạt:**
- [ ] `npm run dev` mở được `http://localhost:3000`.
- [ ] `npm run typecheck`, `npm run lint`, `npm test`, `npm run test:e2e` đều chạy và qua (mỗi loại có ít nhất một test mẫu).
- [ ] GitHub Actions chạy xanh trên lần push đầu.

**Kiểm:** chạy bốn lệnh trên; xem tab Actions trên GitHub.
**Phụ thuộc:** không. **Tệp:** `package.json`, `tsconfig.json`, `app/layout.tsx`, `app/page.tsx`, `.github/workflows/ci.yml`, `vitest.config.ts`, `playwright.config.ts`. **Cỡ:** S.

### T2: Supabase dev: lược đồ, RLS, test RLS

**Mô tả:** Kiểm số dự án Supabase Quân đang có (gói miễn phí cho tối đa hai dự án mỗi tổ chức), rồi tạo `hds-dev` ở vùng Sydney (`ap-southeast-2`) sau khi Quân đồng ý. Quân tắt "Allow new users to sign up" trong Authentication. Viết migration `0001` tạo sáu bảng ở SPEC mục 5 cộng bảng `rate_limits`, giới hạn độ dài bằng `CHECK`, hàm `is_admin()`, hàm `submit_enquiry()` (`SECURITY DEFINER`, chỉ vai server gọi được), hai bucket (`originals` riêng tư, `project-images` đọc công khai, cả hai giới hạn 25 MB và chỉ nhận JPEG, PNG, WebP, AVIF), và chính sách RLS cho bảng lẫn Storage. Viết test RLS chạy bằng ba vai: anon, người đăng nhập thường, admin.

**Tiêu chí đạt:**
- [ ] Anon đọc được dự án đã đăng; không thấy dự án chưa đăng; **không** đọc, chèn, sửa được `enquiries`, `rate_limits`, `admins`; không ghi được `projects`.
- [ ] Người đăng nhập không có tên trong `admins` không ghi được bảng nào và không tự thêm mình vào `admins`; anon không đọc được `originals`, không ghi được bucket nào, không liệt kê được `project-images`.
- [ ] Công cụ `get_advisors` (security) của Supabase không báo lỗi mức ERROR.

**Kiểm:** `npm run test:rls`; Supabase advisors.
**Phụ thuộc:** T1. **Tệp:** `supabase/migrations/0001_init.sql`, `supabase/seed.sql`, `lib/supabase/{browser,server,admin}.ts`, `tests/rls/rls.test.ts`, `.env.example`. **Cỡ:** M.

### T3: Đường deploy Vercel và quét khoá

**Mô tả:** Quân nối repo với Vercel, dán biến môi trường (Preview dùng khoá `hds-dev`, Production sau này dùng khoá `hds-prod`), bật "Protection Bypass for Automation" để công cụ kiểm vào được bản preview đang khoá, và bật GitHub secret scanning cùng push protection (miễn phí cho repo công khai). Vùng chạy hàm Vercel đặt `syd1`. Dobby viết `scripts/check-secrets.mjs` quét `.next/static`, `.next/server/app` (HTML dựng sẵn và dữ liệu gửi xuống trình duyệt) và toàn bộ lịch sử git, tìm: khoá `service_role` dạng JWT, khoá dạng `sb_secret_…`, khoá Resend, `CRON_SECRET`, mã bypass của Vercel; và trượt nếu có biến `NEXT_PUBLIC_*` mà tên chứa SECRET, SERVICE hay RESEND. GitHub Actions chạy `npm run build` rồi mới quét. Dobby cũng tạo lệnh `npm run lighthouse` (gửi kèm header bypass).

**Tiêu chí đạt:**
- [ ] Mỗi lần push có một bản preview; người lạ mở bị chặn, còn Playwright và Lighthouse vào được nhờ header bypass.
- [ ] `npm run check:secrets` qua trên bản build thật, và **trượt** khi Dobby cố ý đặt một khoá giả vào mã trình duyệt (test âm tính, sau đó gỡ ra).
- [ ] `npm run lighthouse` chạy được trên preview và in điểm.

**Kiểm:** mở link preview bằng cửa sổ ẩn danh; chạy lệnh quét hai lần (sạch và có khoá giả); chạy Lighthouse.
**Phụ thuộc:** T2. **Tệp:** `scripts/check-secrets.mjs`, `lighthouserc.json`, `package.json`, `.github/workflows/ci.yml`, `vercel.json`. **Cỡ:** S.

### Điểm kiểm A
- [ ] Build sạch, test RLS qua, preview mở được, quét khoá sạch.
- [ ] Ghi kết quả vào tệp kế hoạch.

---

## Giai đoạn 2: Phần công khai

### T4: Trang mẫu hướng B với ảnh giữ chỗ

**Mô tả:** Dựng hệ màu, kiểu chữ (Newsreader, Figtree qua `next/font`), khung trang (header bốn mục, footer ABN/BDAA/liên hệ đọc từ `site_settings`), và Home với ảnh giữ chỗ có ghi chú "Ảnh giữ chỗ – chờ ảnh Portfolio HDS". Dùng skill `frontend-design`: trước khi code, viết bảng token và tự soát xem có rơi vào lối mòn nào không.

**Tiêu chí đạt:**
- [ ] Home ở 390×844 và 1440×900 có khung ảnh phủ ≥ 90% màn hình đầu tiên, chữ "Harry Design Studio" đè ở mép dưới.
- [ ] Tương phản chữ đè ảnh ≥ 4,5:1 (đo trên ảnh giữ chỗ tối nhất và sáng nhất).
- [ ] Bàn phím đi được qua menu, có viền focus thấy rõ; chuyển động tắt khi bật "giảm chuyển động".

**Kiểm:** chụp hai khổ màn hình gửi Quân; test axe trong Playwright. **Quân duyệt giao diện trước khi sang T5.**
**Phụ thuộc:** T3. **Tệp:** `app/globals.css`, `app/(site)/layout.tsx`, `components/site-header.tsx`, `components/site-footer.tsx`, `app/(site)/page.tsx`. **Cỡ:** M.

### T5: Trang từng dự án

**Mô tả:** `/projects/[slug]` đọc dự án đã đăng và ảnh của nó, hiện ảnh bìa, tên, suburb, loại, năm, đoạn mô tả, bộ ảnh (xen ảnh rộng và cặp ảnh), lời khách nếu có, dự án trước và sau. Component ảnh dùng `srcset` ba cỡ AVIF/WebP. Ảnh render có nhãn "Render". Trang công khai đọc dữ liệu bằng một client anon **không dùng cookie** (`lib/supabase/public.ts`), để trang được lưu đệm và để phiên đăng nhập của admin không bao giờ làm lộ dự án chưa đăng ra trang công khai.

**Tiêu chí đạt:**
- [ ] Đủ năm trường (tên, suburb, loại, năm, bộ ảnh) với dữ liệu mẫu; năm trống thì không hiện chữ "null" hay ô rỗng.
- [ ] Slug không tồn tại hoặc dự án chưa đăng trả về trang 404.
- [ ] Mọi ảnh có `alt`, `width`, `height` (không xô lệch bố cục).

**Kiểm:** Playwright với dữ liệu mẫu.
**Phụ thuộc:** T4. **Tệp:** `app/(site)/projects/[slug]/page.tsx`, `components/project-image.tsx`, `components/project-gallery.tsx`, `lib/projects.ts`, `tests/e2e/project.spec.ts`. **Cỡ:** M.

### T6: Trang Projects và bộ lọc theo loại

**Mô tả:** `/projects` hiện lưới hai cột (một cột trên điện thoại), ảnh 4:5; hàng lọc theo loại công trình là các link `?type=…` (chạy được cả khi không có JavaScript). Truy vấn lọc dùng `building_types!inner(...)`; mẫu code ở SPEC mục 8 thiếu `!inner` nên sẽ trả về mọi dự án (xem "Sửa đặc tả" trong `plan.md`).

**Tiêu chí đạt:**
- [ ] Lọc "Duplex" chỉ trả dự án loại Duplex; "All" trả tất cả dự án đã đăng.
- [ ] Loại không có dự án nào thì không hiện trong hàng lọc.

**Kiểm:** Playwright.
**Phụ thuộc:** T5. **Tệp:** `app/(site)/projects/page.tsx`, `components/type-filter.tsx`, `tests/e2e/projects.spec.ts`. **Cỡ:** S.

### T7: Home thật và lệnh đếm chữ

**Mô tả:** Home đọc ảnh bìa và dự án nổi bật từ dữ liệu; viết `scripts/count-words.mjs` đếm `innerText` của `<body>` trang chủ đã build.

**Tiêu chí đạt:**
- [ ] ĐK1 đạt ở hai khổ màn hình (đo bằng Playwright).
- [ ] ĐK2: `npm run check:words` báo dưới 120 từ, và **trượt** khi thêm một đoạn giả 130 từ (test âm tính).
- [ ] Bấm ảnh bìa mở đúng trang dự án.

**Kiểm:** Playwright; lệnh đếm chữ.
**Phụ thuộc:** T6. **Tệp:** `app/(site)/page.tsx`, `components/hero.tsx`, `components/featured-grid.tsx`, `scripts/count-words.mjs`, `tests/e2e/home.spec.ts`. **Cỡ:** M.

### Điểm kiểm B
- [ ] `npm run lighthouse` trên preview: Performance và Accessibility ≥ 90 cho Home, Projects, một trang dự án (trung vị ba lần).
- [ ] Nếu dưới 90: sửa ngay, trước khi sang giai đoạn 3.

---

## Giai đoạn 3: Khu quản trị

### T8: Đăng nhập admin

**Mô tả:** Trang `/admin/login` (email và mật khẩu qua Supabase Auth, tắt tự đăng ký); middleware chặn mọi trang `/admin/*` với người chưa đăng nhập hoặc không có trong `admins`; mọi trang admin có `noindex`. Next.js ghim từ bản 15.2.3 trở lên (bản cũ hơn có lỗ hổng cho phép đi vòng qua middleware), và **mọi server action, route admin đều tự kiểm lại `is_admin()`**, không tin riêng middleware.

**Tiêu chí đạt:**
- [ ] Chưa đăng nhập mà mở `/admin/projects` thì bị chuyển về trang đăng nhập.
- [ ] Đăng nhập bằng tài khoản không có trong `admins` thì thấy thông báo "This account can't manage the site" và không vào được.
- [ ] Đăng xuất xoá phiên.

**Kiểm:** Playwright với hai tài khoản thử trên `hds-dev`.
**Phụ thuộc:** T2 (và T4 cho khung trang). **Tệp:** `app/admin/login/page.tsx`, `middleware.ts`, `app/admin/layout.tsx`, `lib/auth.ts`, `tests/e2e/admin-auth.spec.ts`. **Cỡ:** M.

### T9: Admin thêm, sửa, đăng dự án

**Mô tả:** Danh sách dự án (kéo thả hoặc nút lên xuống để sắp thứ tự), form thêm và sửa (tên, suburb, postcode, loại, năm, mô tả ≤ 80 từ, lời khách, nổi bật, đã đăng). Lưu xong thì gọi `revalidatePath` cho Home, `/projects`, trang dự án.

**Tiêu chí đạt:**
- [ ] Tạo dự án và bấm Publish: trong 60 giây dự án hiện trên preview mà Vercel không có lượt deploy mới.
- [ ] Bỏ Publish: dự án biến mất khỏi trang công khai trong 60 giây.
- [ ] Mô tả quá 80 từ thì form báo lỗi rõ và không lưu.

**Kiểm:** Playwright trên preview; đối chiếu danh sách deploy Vercel trước và sau.
**Phụ thuộc:** T8. **Tệp:** `app/admin/projects/page.tsx`, `app/admin/projects/[id]/page.tsx`, `app/admin/projects/actions.ts`, `lib/validation.ts`, `tests/e2e/admin-projects.spec.ts`. **Cỡ:** M.

### T10a: Tải ảnh lên và tạo cỡ

**Mô tả:** Admin chọn nhiều ảnh; trình duyệt tải ảnh gốc thẳng lên `originals/<project_id>/…` bằng signed upload URL; route `app/api/images/process` (runtime Node, `maxDuration` đặt rõ) kiểm người gọi là admin, chỉ nhận đường dẫn bắt đầu bằng `originals/<project_id>/`, rồi tạo ba cỡ AVIF/WebP vào `project-images` và ghi `width`, `height`.

**Tiêu chí đạt:**
- [ ] Ảnh 12 MB tải lên thành công và có đủ sáu tệp cỡ.
- [ ] Người không phải admin gọi route xử lý ảnh thì nhận mã 403; đường dẫn ngoài `originals/<project_id>/` bị từ chối.

**Kiểm:** Playwright với ảnh thử (ảnh tự tạo bằng `sharp`, không phải ảnh mạng); test route.
**Phụ thuộc:** T9. **Tệp:** `app/admin/projects/[id]/image-upload.tsx`, `app/api/images/process/route.ts`, `lib/images.ts`, `tests/unit/images.test.ts`, `tests/e2e/admin-images.spec.ts`. **Cỡ:** M.

### T10b: Alt, thứ tự, ảnh bìa, xoá ảnh

**Mô tả:** Admin nhập `alt` (bắt buộc), đánh dấu render, sắp thứ tự, chọn ảnh bìa, xoá ảnh.

**Tiêu chí đạt:**
- [ ] Không có `alt` thì không đăng được dự án.
- [ ] Xoá ảnh thì xoá cả bảy tệp trong Storage (gốc và sáu cỡ); xoá ảnh đang làm bìa thì dự án báo phải chọn bìa mới.

**Kiểm:** Playwright.
**Phụ thuộc:** T10a. **Tệp:** `app/admin/projects/[id]/image-list.tsx`, `app/admin/projects/[id]/image-actions.ts`, `tests/e2e/admin-images.spec.ts`. **Cỡ:** S.

### T11: Admin cài đặt

**Mô tả:** `/admin/settings` sửa email, điện thoại, địa chỉ, ABN, số BDAA, LinkedIn; thêm, sửa, sắp danh sách loại công trình; bật tắt dòng "Working with us". Lưu xong gọi `revalidatePath('/', 'layout')` vì footer nằm trên mọi trang.

**Tiêu chí đạt:**
- [ ] Đổi số điện thoại thì footer mọi trang đổi trong 60 giây.
- [ ] Không xoá được một loại công trình đang có dự án dùng (báo lỗi rõ).

**Kiểm:** Playwright.
**Phụ thuộc:** T9. **Tệp:** `app/admin/settings/page.tsx`, `app/admin/settings/actions.ts`, `tests/e2e/admin-settings.spec.ts`. **Cỡ:** S.

### Điểm kiểm C
- [ ] ĐK3 qua bằng Playwright trên preview.
- [ ] Quân thử thêm một dự án bằng tài khoản của mình và nói được hay không.

---

## Giai đoạn 4: Contact và quyền riêng tư

### T12: Bản nháp privacy policy và collection notice

**Mô tả:** Dùng skill `privacy-compliance` soạn privacy policy theo Privacy Act 1988 và Australian Privacy Principles (APP 1, APP 5), cùng một thông báo thu thập ngắn đặt ngay trên nút gửi form. Ghi rõ: thu gì, để làm gì, lưu ở đâu (Supabase, có thể ngoài nước Úc tuỳ vùng máy chủ), Resend gửi email, ai được xem, giữ bao lâu, cách xin xem hay xoá, cách khiếu nại (OAIC).

**Tiêu chí đạt:**
- [ ] Bản nháp nằm ở `docs/privacy-draft.md` và `docs/collection-notice-draft.md`.
- [ ] Mỗi mục trong danh sách trên có trong bản nháp.
- [ ] **Quân duyệt** (ghi lời duyệt vào tệp kế hoạch) trước khi T13 nhận dữ liệu thật.

**Kiểm:** đối chiếu danh sách; Quân đọc.
**Phụ thuộc:** không (song song được). **Tệp:** `docs/privacy-draft.md`, `docs/collection-notice-draft.md`. **Cỡ:** S.

### T13: Form Contact ghi vào `enquiries`

**Mô tả:** Trang `/contact` với form (tên, email, điện thoại, suburb, loại công trình, lời nhắn, ô đồng ý); server action kiểm dữ liệu, kiểm honeypot, giới hạn 5 lần mỗi giờ mỗi IP băm (đếm trong bảng `rate_limits`), rồi gọi `submit_enquiry()` từ server. Khách **không** chèn thẳng được vào bảng, nên bot không đi vòng qua form bằng cách gọi thẳng API của Supabase. Thông báo thành công và thất bại rõ ràng. Trang `/privacy` hiện bản đã duyệt.

**Tiêu chí đạt:**
- [ ] ĐK4: gửi một lần thì có đúng một dòng mang đúng dữ liệu; bấm gửi hai lần liền vẫn chỉ một dòng.
- [ ] Ô honeypot có chữ thì không có dòng nào được ghi, nhưng người gửi vẫn thấy "Thanks" (không lộ bẫy).
- [ ] ĐK5: truy vấn hay chèn bằng khoá anon vào `enquiries` qua API của Supabase đều bị từ chối.

**Kiểm:** Playwright; test RLS.
**Phụ thuộc:** T2, T4, T12. **Tệp:** `app/(site)/contact/page.tsx`, `app/(site)/contact/actions.ts`, `app/(site)/privacy/page.tsx`, `lib/rate-limit.ts`, `tests/e2e/contact.spec.ts`. **Cỡ:** M.

### T14: Email báo qua Resend và trang xem enquiry

**Mô tả:** Khi có dòng mới, server gửi email tới `info@harrydesignstudio.com` qua Resend (khoá chỉ ở server). Lỗi gửi email không làm mất enquiry. `/admin/enquiries` liệt kê enquiry mới nhất trước.

**Tiêu chí đạt:**
- [ ] Gửi form thử thì email đến trong 2 phút.
- [ ] Tắt khoá Resend (giả lập lỗi) thì dòng vẫn được ghi và lỗi được ghi log.
- [ ] Admin thấy enquiry; anon mở `/admin/enquiries` thì bị chuyển đi.

**Kiểm:** gửi thử trên preview; Playwright.
**Phụ thuộc:** T13, T8. **Tệp:** `lib/notify.ts`, `app/admin/enquiries/page.tsx`, `tests/unit/notify.test.ts`. **Cỡ:** S.

### Điểm kiểm D
- [ ] Form thử trên preview: một dòng, một email; anon không đọc được bảng; quét khoá sạch.

---

## Giai đoạn 5: Nội dung, SEO, ra mắt

### T15: Chữ cho Home, Services, About, Contact

**Mô tả:** Dùng skill `copywriting` viết lại từ dữ kiện ở SPEC mục 2, tiếng Anh, ngắn, không chép đoạn Jimdo. Home dưới 120 từ kể cả menu và footer. Services là danh sách dịch vụ, mỗi dịch vụ một câu.

**Tiêu chí đạt:**
- [ ] Bản chữ ở `content/*.md`, có bảng so số từ với trang Jimdo.
- [ ] Không câu nào khẳng định điều không có bằng chứng (ví dụ "award-winning").
- [ ] **Quân duyệt** chữ.

**Kiểm:** Quân đọc; lệnh đếm chữ.
**Phụ thuộc:** không (song song được). **Tệp:** `content/home.md`, `content/services.md`, `content/about.md`, `content/contact.md`. **Cỡ:** S.

### T15b: Trang Services và About

**Mô tả:** Dựng `/services` và `/about` từ chữ đã duyệt ở T15, theo hướng B; About có dòng "Working with us" hiện hay ẩn theo cài đặt ở T11.

**Tiêu chí đạt:**
- [ ] Hai trang hiện đúng chữ đã duyệt, có `title` và `description` riêng.
- [ ] Bật tắt "Working with us" trong admin thì dòng đó hiện hay ẩn trong 60 giây.

**Kiểm:** Playwright; Lighthouse cho hai trang.
**Phụ thuộc:** T11, T15. **Tệp:** `app/(site)/services/page.tsx`, `app/(site)/about/page.tsx`, `tests/e2e/static-pages.spec.ts`. **Cỡ:** S.

### T16: Nhập năm dự án thật

**Mô tả:** Đọc `TMF-Shared/Marketing/Portfolio HDS/` (chỉ đọc), chọn 8–15 ảnh tốt nhất mỗi dự án, nhập qua trang quản trị (hoặc một lệnh nhập dùng cùng hàm xử lý ảnh), viết `alt` cho từng ảnh, đánh dấu render. Lệnh nhập báo mọi tệp nó bỏ qua và vì sao, rồi so số ảnh trong folder với số ảnh đã nhập.

**Tiêu chí đạt:**
- [ ] Năm dự án có trên `hds-dev`, mỗi dự án ít nhất 5 ảnh, ảnh bìa đã chọn.
- [ ] Báo cáo nhập không còn tệp nào bị bỏ qua mà không có lý do.
- [ ] Không mở folder nào ngoài `Portfolio HDS`.

**Kiểm:** báo cáo nhập; xem trên preview.
**Phụ thuộc:** T10. **Tệp:** `scripts/import-portfolio.mjs`, `docs/import-report.md`. **Cỡ:** M.

### T17: SEO và giữ Supabase thức

**Mô tả:** `metadata` riêng mỗi trang, ảnh Open Graph từ ảnh bìa, `sitemap.xml` (gồm mọi dự án đã đăng), `robots.txt` (chặn `/admin`), dữ liệu cấu trúc `LocalBusiness` (skill `schema`) với tên, địa chỉ, điện thoại, vùng phục vụ Sydney; Vercel Cron gọi một truy vấn nhẹ mỗi ngày, route cron từ chối mọi yêu cầu không mang đúng `CRON_SECRET`. Rich Results Test dùng chế độ dán mã, vì bản preview đang khoá.

**Tiêu chí đạt:**
- [ ] ĐK8: Rich Results Test không báo lỗi cho `LocalBusiness`; mỗi trang có `title` và `description` khác nhau.
- [ ] `/admin` có `noindex` và không có trong sitemap.
- [ ] Cron chạy được một lần thử (xem log Vercel).

**Kiểm:** Rich Results Test; đọc sitemap; log cron.
**Phụ thuộc:** T7, T13. **Tệp:** `app/sitemap.ts`, `app/robots.ts`, `components/local-business-schema.tsx`, `app/api/keepalive/route.ts`, `vercel.json`. **Cỡ:** S.

### T18a: Dựng môi trường thật `hds-prod`

**Mô tả:** Tạo `hds-prod` ở vùng Sydney (Quân đồng ý), tắt tự đăng ký, áp mọi migration, tạo tài khoản admin, nhập lại năm dự án bằng lệnh nhập của T16, Quân dán khoá prod vào biến Production của Vercel. Chưa gắn tên miền.

**Tiêu chí đạt:**
- [ ] Test RLS qua trên `hds-prod`.
- [ ] Bản Production trên địa chỉ `*.vercel.app` (vẫn khoá) hiện đủ năm dự án.

**Kiểm:** `npm run test:rls` trỏ vào prod; mở bản Production.
**Phụ thuộc:** T1–T17. **Tệp:** `docs/prod-setup.md`. **Cỡ:** S.

### T18b: Kiểm trước ra mắt và gói trình duyệt

**Mô tả:** Trên bản Production: chạy `seo-audit`, Lighthouse các trang, axe, quét khoá, **đếm lại chữ trang chủ với dữ liệu thật** (ĐK2), đo lại ĐK1 với ảnh thật; một agent riêng (chưa thấy quá trình làm) rà bảo mật và rà đối chiếu ĐK1–ĐK9. Lập bảng đối chiếu từng điều kiện với bằng chứng.

**Tiêu chí đạt:**
- [ ] ĐK1–ĐK9 đều có bằng chứng (ảnh chụp, số đo, log) trong `docs/ship-pack.md`.
- [ ] Agent rà riêng không còn lỗi mức nghiêm trọng chưa sửa.
- [ ] Đường lui ghi rõ: trang Jimdo vẫn chạy; trỏ DNS lại là quay về.

**Kiểm:** đọc `docs/ship-pack.md`.
**Phụ thuộc:** T18a. **Tệp:** `docs/ship-pack.md`. **Cỡ:** M.

### Cổng ship (Quân)
- [ ] Quân duyệt gói trình duyệt.
- [ ] Quân chọn gói Vercel và Supabase (Q8).
- [ ] Quân trỏ DNS `harrydesignstudio.com`; Dobby kiểm trang thật sau khi trỏ.
- [ ] Báo cho người HDS liên quan (bản nháp lời báo trong `docs/ship-pack.md`).
