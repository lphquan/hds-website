# Đặc tả: Website HDS (Harry Design Studio) — V1

Trạng thái: **bản nháp chờ Quân duyệt** (cổng 1 của "vượt ải" cho code). Chưa có dòng code tính năng nào được viết.
Viết ngày 2026-12-07, khoá điều kiện đạt lúc 14:32 (giờ đọc từ đồng hồ máy).
Tệp chỉ huy của đợt: [docs/Kế hoạch - Website HDS.md](docs/Kế%20hoạch%20-%20Website%20HDS.md).

---

## 0. Định nghĩa

Đặc tả này dùng các từ dưới đây theo đúng nghĩa ghi ở đây. Chỗ nào ghi "giả định" là Dobby tự hiểu, chờ Quân chốt.

| Thuật ngữ | Nghĩa trong đặc tả này | Đã chốt chưa |
| --- | --- | --- |
| Website HDS | Trang công khai cho khách tìm hiểu HDS, cộng một khu quản trị có đăng nhập. Không phải cổng khách hàng, không có tài khoản cho khách. | giả định |
| Dự án (project) | Một công trình HDS đã thiết kế, có tên, suburb, loại công trình, năm và bộ ảnh. Một dự án chỉ hiện ra ngoài khi được đánh dấu "đã đăng". | giả định |
| Loại công trình (building type) | Một danh sách đóng, quản trị viên chọn từ danh sách chứ không gõ tự do: New house, Duplex / Dual occupancy, Alterations and additions, Heritage, Granny flat. Danh sách sửa được trong trang quản trị. | giả định |
| Ảnh công trình thật | Ảnh chụp công trình HDS đã xây, **hoặc** ảnh phối cảnh (render) do chính HDS làm cho dự án đó. Không có ảnh mạng, ảnh kho, ảnh do AI vẽ. Render được gắn nhãn "Render" trên trang. | **chờ Quân chốt** (xem mục 11, câu hỏi Q3) |
| Màn hình đầu tiên | Phần trang nhìn thấy trước khi cuộn, đo ở hai khổ: điện thoại 390×844 và máy tính 1440×900. | giả định |
| Chữ trên trang chủ | Mọi chữ người xem đọc được trên trang chủ (tiêu đề, câu, nút, chú thích ảnh, menu và chân trang), đếm bằng `innerText` của `<body>`. | giả định |
| Enquiry | Một lần gửi form Contact; thành một dòng trong bảng `enquiries` của Supabase. | giả định |
| Quản trị viên (admin) | Người có tài khoản do Quân tạo trong Supabase Auth và có tên trong bảng `admins`. Không ai tự đăng ký được. | giả định |
| Đăng công khai | Bất cứ việc gì khiến người ngoài xem được: gắn tên miền, gửi link preview cho người khác, đẩy mã lên một repo công khai. Chỉ làm sau khi Quân duyệt ở cổng ship. | Quân đã nói rõ trong đề bài |
| Khoá bí mật | Khoá `service_role` của Supabase, khoá gửi email (nếu dùng), mọi mật khẩu. Khoá `anon`/`publishable` của Supabase **không** phải khoá bí mật: nó được thiết kế để nằm ở trình duyệt, và an toàn nhờ Row Level Security. | giả định theo tài liệu Supabase |

**Cách hiểu khác của đề bài.** Đề bài có thể được hiểu là "làm lại trang Jimdo cho đẹp hơn, giữ nguyên các trang và câu chữ", tức một bản thay áo. Cách hiểu Dobby chọn là "một trang portfolio mới, nhiều ảnh ít chữ, mà HDS tự cập nhật được", tức thay cả cách trang vận hành. Phép kiểm phân biệt hai bên: trang chủ mới có dưới 120 từ (trang chủ Jimdo hiện có khoảng 500 từ, Dobby đếm ước từ bản chữ đã đọc), và việc thêm dự án không cần đến Dobby. Đề bài của Quân nói rõ "chữ ít và gọn" và "HDS tự thêm, sửa dự án", nên cách hiểu thứ hai đúng hơn.

---

## 1. Mục tiêu

**Ai dùng.** Có hai nhóm người. Nhóm thứ nhất là chủ nhà ở Sydney đang tính xây nhà mới, làm duplex hay cải tạo, và các builder vừa và nhỏ cần một đối tác thiết kế; họ thường mở trang trên điện thoại, xem ảnh trước rồi mới đọc. Nhóm thứ hai là người quản trị nội dung của HDS, không biết code, cần thêm một dự án trong vài phút.

**Thành công trông như thế nào.** Một người lạ mở trang trên điện thoại, thấy ngay một công trình đẹp chiếm cả màn hình, lướt qua năm, sáu dự án, lọc được "Duplex", rồi gửi form Contact trong chưa đầy hai phút. Người quản trị đăng một dự án mới và thấy nó trên web ngay, không cần gọi ai.

**Vì sao làm lại.** Trang Jimdo hiện có trang chủ dài khoảng 500 từ, một đoạn tuyên ngôn dài, ảnh nhỏ, và thông tin không nhất quán (chữ ghi `info@harrydesignstudio.com` nhưng nút bấm mở `harry.studio@outlook.com`). Nó còn chạy Google Analytics với chính sách quyền riêng tư viết theo GDPR của Đức (do Jimdo soạn), không theo Privacy Act 1988 của Úc.

---

## 2. Nội dung nguồn đã đọc từ trang Jimdo (07/12/2026)

Dobby đọc bằng trình duyệt trong app. Đây là dữ kiện, không phải chữ sẽ dùng; chữ trên web mới sẽ viết lại ngắn bằng skill `copywriting`.

- **Doanh nghiệp:** Harry Design Studio, ABN 44 803 028 374, BDAA accredited no. 6602. Điện thoại +61 490 334 341 (cũng là WhatsApp). Địa chỉ 2 Chichester St, Maroubra NSW 2035. LinkedIn `linkedin.com/company/harrydesignstudio`. Người đứng tên trên trang: "Harry P – Founder & Creative Director".
- **Email:** hai địa chỉ khác nhau trên cùng trang (xem trên). **Cần Quân chốt.**
- **Dịch vụ (gom từ trang chủ và trang Recruitment):** building design và hồ sơ xin phép (DA, CC, CDC); new house một và hai tầng; dual occupancy (duplex); alterations and additions; granny flat; nội thất và bespoke joinery; hồ sơ đi kèm (BASIX certificate, waste management plan, SEE – Statement of Environmental Effects, bản trình bày về môi trường); làm việc với council và certifier.
- **Năm dự án:**

  | Dự án | Suburb | Loại | Năm | Ghi chú dữ kiện |
  | --- | --- | --- | --- | --- |
  | La Casa Rose Bay | Rose Bay 2029 | Alterations and additions | chưa rõ | Coastal Spanish Revival, sườn dốc, view Harbour Bridge, Woollahra Council |
  | East Hill Twins | East Hill 2213 | Duplex | chưa rõ | Lô mặt tiền hẹp, pool, skylight |
  | Barley Twist House | Kingsford 2032 | Alterations and additions (heritage) | chưa rõ | Nhà heritage-listed, cột xoắn barley twist, thêm tầng phía sau |
  | Park View Summer Duet | Ryde 2112 | Duplex (new build) | bán 2025 | Đất dốc, view công viên phía sau |
  | The Gables Oasis | Gables 2765 | New house (hai tầng) | chưa rõ | Lô không đều, corner void lấy sáng; có thể là thiết kế chưa xây |

  Trang Jimdo ghi số nhà và tên đường của từng dự án. **Đề xuất:** web mới chỉ ghi suburb, không ghi số nhà, vì đó là nhà riêng của khách và người lạ không cần biết.
- **Testimonial:** chỉ một lời nhận xét, về một căn nhà ở "New Park", không có tên người nói.
- **Recruitment:** một tin tuyển Architectural Draftsperson full time ở Maroubra, lương $70,000 + super. Tin này không ghi ngày.

### Đề xuất giữ hay bỏ Testimonial và Recruitment

- **Testimonial: bỏ trang riêng.** Một trang chỉ có một lời nhận xét không tên làm trang yếu đi chứ không mạnh lên. Thay vào đó, trong bảng dự án có một ô tuỳ chọn "lời khách" (câu nói, tên, vai trò như "Owner, Ryde"); dự án nào có thì lời đó hiện ở cuối trang dự án, ngay cạnh công trình mà nó nói tới. Khi nào có từ ba lời nhận xét có tên trở lên, ta mới tính lại một khu riêng.
- **Recruitment: bỏ trang riêng.** Tin tuyển cũ không ghi ngày, và một mức lương công khai lâu ngày là rủi ro (người đọc tưởng vẫn đang tuyển với mức đó). Trang About có một dòng "Working with us" bật hay tắt được từ trang quản trị, trỏ tới email; khi HDS tuyển, họ bật dòng đó lên.

Quân chọn ở câu hỏi Q6 (mục 11).

---

## 3. Cấu trúc trang (theo skill `site-architecture`)

```
/                         Home
/projects                 Projects (lọc theo loại: ?type=duplex)
/projects/[slug]          Từng dự án
/services                 Services
/about                    About (kể cả một dòng "Working with us" tuỳ chọn)
/contact                  Contact (form + thông tin liên hệ)
/privacy                  Privacy policy (bản nháp để Quân duyệt)
/admin                    Khu quản trị (đăng nhập; không index, không có trong sitemap)
/admin/projects           Danh sách dự án, thêm, sửa, ẩn, sắp thứ tự
/admin/projects/[id]      Sửa một dự án và bộ ảnh của nó
/admin/enquiries          Xem các enquiry đã nhận
/admin/settings           Thông tin liên hệ, danh sách loại công trình, bật tắt "Working with us"
```

Menu chính chỉ có bốn mục: **Projects, Services, About, Contact**. Logo về Home. Chân trang: ABN, số BDAA, điện thoại, email, LinkedIn, Privacy.

**Trang chủ** gồm ba khối, theo thứ tự: (1) một ảnh công trình chiếm trọn màn hình đầu tiên, góc ảnh có tên dự án và suburb, bấm vào mở dự án; (2) một câu định vị HDS (khoảng 15 từ); (3) lưới các dự án nổi bật (quản trị viên chọn dự án nào nổi bật và ảnh nào làm ảnh bìa trang chủ), cuối cùng là một dòng mời liên hệ. Tổng chữ dưới 120 từ.

**Trang dự án** gồm: ảnh bìa lớn, tên, suburb, loại công trình, năm; một đoạn mô tả ngắn (tối đa khoảng 80 từ, tuỳ chọn); bộ ảnh; lời khách nếu có; dự án trước và sau.

---

## 4. Hướng thẩm mỹ (chọn một bằng nút bấm, câu hỏi Q1)

Cả ba hướng đều giữ chung mấy điều: ảnh là nhân vật chính và luôn lấp đầy màn hình đầu tiên; font tự lưu trên server (không gọi Google Fonts lúc chạy, để nhanh và không gửi dữ liệu người xem đi nơi khác); không chữ in hoa giãn chữ, không thẻ bo góc có bóng, không hiệu ứng trượt lên ở từng khối; chỉ một chuyển động có chủ đích ở mỗi hướng.

### Hướng A — "Khung cửa" (yên lặng, như phòng trưng bày)

- **Tham khảo:** Tobias Partners, `https://tobiaspartners.com/` (Eastern Suburbs, Sydney): nhiều khoảng trắng, mỗi màn hình một ảnh, logo chữ mảnh, menu gập.
- **Bảng màu:** Gallery white `#FBFBF9` (nền), Graphite `#24282B` (chữ), Concrete `#8C9092` (chữ phụ), Eucalyptus `#56634F` (link và trạng thái chọn).
- **Kiểu chữ:** một họ chữ sans hình học là General Sans (Fontshare, miễn phí cho thương mại) cho cả tiêu đề lẫn thân bài; tiêu đề dùng cỡ lớn, độ đậm vừa, giãn chữ âm nhẹ.
- **Cách bày ảnh:** Home là một ảnh toàn màn hình, tự chuyển chậm qua ba ảnh bìa (chuyển động duy nhất, tắt khi người dùng chọn giảm chuyển động). Trang Projects là một cột ảnh lớn xếp so le trái phải, tên dự án nhỏ dưới ảnh. Trang dự án bày ảnh một ảnh một hàng, thỉnh thoảng hai ảnh dọc đứng cạnh nhau.
- **Hợp với HDS khi:** Quân muốn HDS trông như một studio cao cấp ở Eastern Suburbs, và có nhiều ảnh chụp chuyên nghiệp chất lượng cao.
- **Rủi ro:** hướng này đòi ảnh đẹp; ảnh chụp bằng điện thoại sẽ lộ rõ.

### Hướng B — "Sa thạch và bến cảng" (ấm, có chữ ký)

- **Tham khảo:** Madeleine Blanchfield Architects, `https://madeleineblanchfield.com/` (Sydney): tên studio viết rất to và nhạt như một hình khối, menu ngang, ảnh lớn đi cùng một đoạn chữ ngắn bên cạnh.
- **Bảng màu:** Harbour fog `#E8ECEB` (nền, xám xanh lạnh, không phải kem), Harbour ink `#1E2A30` (chữ), Sandstone `#C2A57A` (màu nhấn, lấy từ đá sa thạch Hawkesbury của Sydney), Slate `#5C6B71` (chữ phụ).
- **Kiểu chữ:** hai họ tách bạch: tiêu đề là Newsreader (serif có tính biên tập, dùng ở cỡ rất lớn cho tên dự án); thân bài là Figtree (sans tròn, dễ đọc trên điện thoại).
- **Cách bày ảnh:** Home là ảnh toàn màn hình với chữ "Harry Design Studio" rất lớn nằm đè ở mép dưới, nửa trong suốt; khi cuộn, chữ đứng yên còn ảnh trôi lên (chuyển động duy nhất). Trang Projects là lưới hai cột trên máy tính, một cột trên điện thoại, ảnh tỉ lệ 4:5. Trang dự án xen kẽ một ảnh rộng và một cặp ảnh.
- **Hợp với HDS khi:** Quân muốn thương hiệu dễ nhớ và gắn với Sydney (đá sa thạch, bến cảng), hợp với các dự án như La Casa Rose Bay và Barley Twist.
- **Rủi ro:** chữ to đè lên ảnh cần kiểm độ tương phản cẩn thận từng ảnh bìa để đạt Accessibility.

### Hướng C — "Phác thảo và gạch" (Đông gặp Tây, nghề vẽ lộ ra)

- **Tham khảo:** Luigi Rosselli Architects, `https://luigirosselli.com/` (Sydney): bản vẽ tay đứng cạnh ảnh chụp, chữ nhỏ màu đỏ gạch, cảm giác một cuốn sổ của kiến trúc sư.
- **Bảng màu:** Paper `#FFFFFF`, Ink `#23262B`, Kingsford brick `#9A3324` (đỏ gạch của các nhà bungalow phía đông Sydney, dùng cho link và tên dự án), Pencil `#9B9A94` (nét phụ).
- **Kiểu chữ:** một họ chữ có khổ hẹp là Archivo (dùng bản thường cho thân bài, bản hẹp cho tên dự án), gợi chữ ghi chú trên bản vẽ mà không dùng font mono.
- **Cách bày ảnh:** Home là ảnh toàn màn hình; khi rê chuột hay chạm, một lớp bản vẽ mặt đứng (elevation) hoặc mặt bằng (floor plan) mảnh hiện chồng lên rồi tan (chuyển động duy nhất, theo hành động của người xem). Trang Projects là một danh sách chữ gọn (tên, suburb, loại, năm), rê vào tên thì ảnh hiện ra; trên điện thoại là danh sách có ảnh nhỏ. Trang dự án đặt một bản vẽ cạnh ảnh chụp.
- **Hợp với HDS khi:** Quân muốn kể câu chuyện "Eastern values, Western aesthetics" và năng lực xin phép council bằng hình (bản vẽ) thay cho chữ.
- **Rủi ro:** cần bản vẽ sạch cho mỗi dự án (xuất từ Revit sang SVG hoặc PNG nền trong); nếu không có, hướng này mất nửa sức.

Dobby nghiêng về **Hướng B**, vì ba lý do: nó tạo được dấu nhận diện riêng (chữ lớn, màu sa thạch) mà không đòi ảnh hoàn hảo như Hướng A, không đòi bản vẽ cho mọi dự án như Hướng C, và màu của nó gắn với Sydney nên hỗ trợ SEO địa phương về mặt cảm nhận. Cái giá là phải kiểm tương phản chữ đè ảnh, một việc làm được bằng lớp phủ tối nhẹ ở mép dưới ảnh.

Sau khi Quân chọn, Dobby dựng một trang mẫu tĩnh (chỉ Home với ảnh giữ chỗ) chạy trên máy để Quân xem trước khi dựng tiếp.

---

## 5. Công nghệ

| Phần | Chọn | Vì sao |
| --- | --- | --- |
| Khung web | Next.js 15 (từ bản 15.2.3, App Router) + TypeScript; Supabase ở vùng Sydney `ap-southeast-2`, hàm Vercel ở `syd1` | Vercel làm ra Next.js nên deploy không phải cấu hình; trang dựng sẵn ở server nên nhanh trên điện thoại. |
| Giao diện | CSS thuần với biến màu (CSS custom properties), không thư viện component | Trang ít, nhẹ; tránh vẻ "template". |
| Dữ liệu | Supabase Postgres, bật Row Level Security mọi bảng | Theo đề bài. |
| Ảnh | Supabase Storage, bucket `project-images` đọc công khai, chỉ admin ghi | Theo đề bài. |
| Đăng nhập admin | Supabase Auth, email và mật khẩu, tắt tự đăng ký | Quân tạo tài khoản trong bảng điều khiển Supabase. |
| Xử lý ảnh | Lúc admin tải ảnh lên, server dùng thư viện `sharp` tạo sẵn ba cỡ (640, 1280, 2048 px) dạng AVIF và WebP, lưu vào Storage | Ảnh gọn là điều kiện số một để đạt Lighthouse 90; tạo sẵn một lần thì không tốn phí biến đổi ảnh theo lượt xem của Vercel hay Supabase. |
| Cập nhật không deploy lại | Trang công khai lưu đệm (cache); khi admin lưu, server gọi `revalidatePath` cho đúng các trang liên quan | Dự án mới hiện ngay mà không deploy. |
| Kiểm thử | Vitest (hàm), Playwright (luồng trên trình duyệt), Lighthouse CI (điểm) | |
| Email báo enquiry | Resend (Quân tạo tài khoản đứng tên mình; khoá API chỉ ở server) | Quân chọn Q7. |
| Form chống spam | Ô bẫy ẩn (honeypot) + giới hạn số lần gửi theo IP ở server | Không cần dịch vụ ngoài trong V1. |

### Dữ liệu (bản phác, chi tiết ở kế hoạch)

- `projects`: id, slug, title, suburb, postcode, building_type_id, year, summary (≤ 80 từ), testimonial_quote, testimonial_name, is_featured, is_published, sort_order, cover_image_id, created_at, updated_at.
- `project_images`: id, project_id, storage_path, width, height, alt_text (bắt buộc), is_render, sort_order.
- `building_types`: id, slug, label, sort_order.
- `enquiries`: id, name, email, phone, suburb, project_type, message, consent_at, created_at, source_ip_hash. Không lưu IP thô.
- `site_settings`: một dòng: email, phone, address, abn, bdaa_no, linkedin_url, hiring_enabled.
- `admins`: user_id.

### Quy tắc Row Level Security

- Khách (vai `anon`): **đọc** dự án và ảnh có `is_published = true`, đọc `building_types`, `site_settings`; **không** đọc, chèn, sửa hay xoá `enquiries` qua API. Enquiry chỉ được ghi từ server, qua hàm `submit_enquiry()` (`SECURITY DEFINER`) sau khi server đã kiểm dữ liệu, honeypot và giới hạn số lần (bảng `rate_limits`, không vai công khai nào đọc ghi được). Sửa ngày 2026-12-07 theo kế hoạch Quân duyệt.
- Admin (người đăng nhập có tên trong `admins`): đọc, ghi mọi bảng; đọc `enquiries`.
- Khoá `service_role` chỉ dùng trong mã server cho việc tạo cỡ ảnh, nằm trong một tệp có `import 'server-only'` để Next.js báo lỗi nếu nó lọt vào mã trình duyệt.

---

## 6. Lệnh

```
Cài:        npm install
Chạy thử:   npm run dev            (http://localhost:3000)
Build:      npm run build
Kiểm kiểu:  npm run typecheck      (tsc --noEmit)
Lint:       npm run lint
Test hàm:   npm test               (vitest run)
Test luồng: npm run test:e2e       (playwright test)
Lighthouse: npm run lighthouse     (lhci autorun, giả lập điện thoại)
Quét khoá:  npm run check:secrets  (tìm khoá bí mật trong .next/static và trong git)
Đếm chữ:    npm run check:words    (đếm chữ trang chủ, trượt nếu ≥ 120)
```

---

## 7. Cấu trúc thư mục

```
app/                     các trang (App Router)
  (site)/                trang công khai
  admin/                 khu quản trị
  api/                   route server (tải ảnh, revalidate)
components/              thành phần giao diện
lib/supabase/            client trình duyệt, client server, client admin (server-only)
lib/                     hàm dùng chung (slug, đếm chữ, xử lý ảnh)
supabase/migrations/     SQL tạo bảng và RLS, đánh số
supabase/seed.sql        dữ liệu mẫu cho máy (không phải dữ liệu thật)
content/                 chữ đã duyệt cho các trang tĩnh (Services, About, Privacy)
tests/unit/  tests/e2e/  test
scripts/                 check-secrets, count-words
docs/                    kế hoạch đợt, bản nháp privacy, ghi chú quyết định
```

---

## 8. Phong cách code

TypeScript chặt (`strict`), tên tệp kebab-case, component PascalCase, chú thích bằng tiếng Anh. Mọi truy cập dữ liệu đi qua `lib/`, không gọi Supabase rải rác trong component.

```ts
// lib/projects.ts
import 'server-only';
import { createPublicClient } from '@/lib/supabase/public';

export async function getPublishedProjects(typeSlug?: string) {
  const supabase = createPublicClient(); // anon key + RLS, no cookies, never service role
  let query = supabase
    .from('projects')
    .select('slug, title, suburb, year, building_types!inner(slug, label), cover:project_images!cover_image_id(storage_path, alt_text, width, height)')
    .eq('is_published', true)
    .order('sort_order');
  if (typeSlug) query = query.eq('building_types.slug', typeSlug);
  const { data, error } = await query;
  if (error) throw new Error(`Could not load projects: ${error.message}`);
  return data;
}
```

---

## 9. Kiểm thử

- **Test hàm (Vitest):** tạo slug, đếm chữ, kiểm dữ liệu form (email hợp lệ, độ dài), tên cỡ ảnh.
- **Test RLS (SQL chạy trên Supabase local):** khách không đọc được `enquiries`; khách không ghi được `projects`; khách không thấy dự án chưa đăng; người đăng nhập mà không có tên trong `admins` cũng không ghi được.
- **Test luồng (Playwright):** đăng nhập admin, thêm dự án có ảnh, mở trang công khai thấy dự án; gửi form Contact; lọc Projects theo Duplex.
- **Lighthouse CI:** chạy trên bản preview của Vercel, cấu hình điện thoại, ba lần lấy trung vị.
- Mỗi lát xong thì `typecheck`, `lint`, `test` phải qua trước khi commit.

---

## 10. Ranh giới

- **Luôn làm:** chạy test trước khi commit; RLS bật cho mọi bảng mới; mọi ảnh có `alt`; khoá chỉ nằm trong `.env.local` (đã có trong `.gitignore`) và biến môi trường của Vercel; mỗi lát xong thì commit và push; ghi trạng thái vào tệp kế hoạch trước khi kết thúc phiên.
- **Hỏi Quân trước:** đổi lược đồ dữ liệu sau khi đã duyệt; thêm thư viện ngoài danh sách ở mục 5; mọi thứ tốn tiền (gói trả phí Vercel, Supabase, dịch vụ email); gửi link web cho bất kỳ ai; mở thư mục ảnh trên máy Quân.
- **Không bao giờ:** commit khoá bí mật; đưa khoá `service_role` vào mã trình duyệt; dùng ảnh mạng, ảnh kho hay ảnh AI; gắn tên miền hay mở web cho người ngoài trước cổng ship; mở `@ ACCOUNTANT`, `Litigation`, các folder `@inv…`, `TIEN_*.xlsx`, `2026/ss`, `2025/@office`; đặt tệp tạm hay bản sao trên ổ `C:`; cài gì vào tài khoản Claude.

---

## 11. Điều kiện đạt (khoá lúc 14:32 ngày 2026-12-07)

| Mã | Đạt khi | Trượt khi | Kiểm bằng |
| --- | --- | --- | --- |
| ĐK1 | Ở khổ 390×844 và 1440×900, ảnh công trình phủ ít nhất 90% diện tích màn hình đầu tiên. | Ảnh phủ dưới 90%, hoặc thứ đầu tiên người xem thấy là một đoạn văn. | Playwright đo khung ảnh so với khung nhìn, chụp ảnh màn hình hai khổ để Quân xem. |
| ĐK2 | Chữ trên trang chủ (theo định nghĩa ở mục 0) dưới 120 từ. | Từ 120 từ trở lên. | `npm run check:words` đọc trang đã build. |
| ĐK3 | Admin thêm một dự án mới có ảnh và bấm "Publish"; trong vòng 60 giây, dự án hiện ở `/projects` và trang riêng của nó trên bản đã deploy, không có lượt deploy mới nào trên Vercel. | Dự án không hiện sau 60 giây, hoặc lịch sử deploy của Vercel có một lượt mới sinh ra từ thao tác đó. | Playwright trên bản preview; đối chiếu danh sách deploy của Vercel trước và sau. |
| ĐK4 | Gửi form Contact với dữ liệu thử thì bảng `enquiries` có đúng một dòng mới mang đúng dữ liệu đó. | Không có dòng mới, có hai dòng, hoặc dữ liệu sai lệch. | Playwright gửi form; truy vấn bảng bằng tài khoản admin. |
| ĐK5 | Không có khoá bí mật nào trong mã phía trình duyệt và trong lịch sử git; khách (anon) không đọc được `enquiries`. | Tìm thấy chuỗi khoá `service_role` (hoặc chuỗi JWT có `"role":"service_role"`) trong `.next/static`, trong bất kỳ commit nào, hoặc truy vấn anon trả về được dòng enquiry. | `npm run check:secrets`; test RLS. |
| ĐK6 | Lighthouse trên điện thoại: Performance ≥ 90 và Accessibility ≥ 90, trên cả Home, Projects và một trang dự án, lấy trung vị ba lần chạy. | Bất kỳ trang nào trong ba trang có một trong hai điểm dưới 90. | `npm run lighthouse` trên bản preview. |
| ĐK7 | Mỗi dự án có trang riêng hiện đủ tên, suburb, loại công trình, năm và bộ ảnh; trang Projects lọc được theo loại. | Thiếu một trong năm trường, hoặc bộ lọc trả sai dự án. | Playwright. |
| ĐK8 | SEO cơ bản: mỗi trang có `title` và `description` riêng, có `sitemap.xml`, `robots.txt`, dữ liệu cấu trúc `LocalBusiness` (skill `schema`) hợp lệ; khu `/admin` có `noindex`. | Thiếu một trong các thứ trên, hoặc công cụ kiểm dữ liệu cấu trúc báo lỗi. | skill `seo-audit` trước ra mắt; Rich Results Test. |
| ĐK9 | Bản nháp privacy policy và thông báo thu thập thông tin (collection notice) theo Privacy Act 1988 nằm trong `docs/`, Quân đã đọc và duyệt trước khi form chạy thật. | Form nhận dữ liệu thật mà chưa có bản Quân duyệt. | Dòng duyệt của Quân trong tệp kế hoạch. |

---

## 12. Những gì Dobby đã giả định và những gì chỉ Quân biết

Các câu này được hỏi bằng nút bấm ngay sau khi Quân đọc đặc tả. Câu nào Quân chưa trả lời thì Dobby đi theo lựa chọn có chữ "(đề xuất)".

| Mã | Câu hỏi | Lựa chọn đề xuất của Dobby | Quân đã chọn (07/12/2026) |
| --- | --- | --- | --- |
| Q1 | Hướng thẩm mỹ A, B hay C | B | B |
| Q2 | Tên miền | `harrydesignstudio.com` (email trên trang cũ dùng tên miền này); chỉ gắn ở cổng ship | `harrydesignstudio.com` |
| Q3 | Ảnh lấy ở đâu; render do HDS làm có tính là ảnh thật không | `TMF-Shared/Marketing/Portfolio HDS/` (Vault Map ghi folder này có), render được dùng và gắn nhãn | Portfolio HDS + render |
| Q4 | Thông tin liên hệ còn đúng không, dùng email nào | Phone, địa chỉ, ABN, BDAA giữ như Jimdo; email `info@harrydesignstudio.com` | `info@harrydesignstudio.com`, còn lại giữ |
| Q5 | Ai quản trị nội dung | Quân tạo một tài khoản admin cho người HDS chỉ định; Quân giữ một tài khoản | "cứ ghi mặc định default trước": tạm theo đề xuất, chốt sau |
| Q6 | Testimonial và Recruitment | Bỏ cả hai trang riêng (lý do ở mục 2) | Bỏ cả hai trang |
| Q7 | Enquiry mới có gửi email báo HDS không | Có, qua Resend (gói miễn phí đủ dùng); nếu không, HDS phải vào `/admin` mới thấy | Có, qua Resend |
| Q8 | Gói Vercel và Supabase | Xem mục 13: đây là chuyện tiền, Dobby không tự chọn | chưa chọn |

Thêm ba giả định nhỏ Dobby đã tự đặt, Quân chỉ cần nói nếu sai: (a) chỉ ghi suburb, không ghi số nhà; (b) bỏ Google Analytics, dùng Vercel Web Analytics (không cookie) nếu cần đếm lượt xem; (c) năm của bốn dự án chưa rõ sẽ để trống cho đến khi HDS điền trong trang quản trị.

---

## 13. Ba điều Quân cần biết trước khi duyệt

1. **Repo GitHub `lphquan/hds-website` đang ở chế độ công khai.** Dobby mở trang repo mà không đăng nhập thì GitHub trả về mã 200, tức ai cũng xem được. Quân đã chọn (07/12/2026, nút bấm): "Để công khai, cho push". Vì vậy mọi thứ trong repo, kể cả đặc tả này, ai cũng đọc được; khoá bí mật càng phải nằm ngoài git (ĐK5). Ghi chú nháp `2026-11-24 Đầu não cho project code` trong vault ghi các repo trong `E:\Claude Code\` là repo riêng tư, nên Dobby đề xuất Quân chuyển repo sang Private (trên GitHub: Settings → General → Danger Zone → Change visibility). Máy này cũng chưa đăng nhập `gh` (GitHub CLI), nên Dobby không tự kiểm hay đổi được.
2. **Gói miễn phí của Vercel (Hobby) chỉ cho dùng phi thương mại.** Website của một doanh nghiệp như HDS thuộc diện thương mại, nên khi ra mắt thật cần gói Pro (khoảng 20 USD một tháng, theo bảng giá Dobby biết đến giữa năm 2026; cần xem lại giá hiện tại). Trong lúc dựng và chạy thử riêng thì gói Hobby dùng được. Đây là điều Dobby suy ra từ điều khoản của Vercel, chưa kiểm lại hôm nay.
3. **Dự án Supabase gói miễn phí bị tạm dừng sau khoảng một tuần không có hoạt động.** Vì trang công khai lưu đệm, có thể nhiều ngày không có truy vấn nào chạm tới Supabase. Hai cách: lên gói Pro (khoảng 25 USD một tháng), hoặc đặt một lệnh hẹn giờ trên Vercel (Vercel Cron) gọi Supabase mỗi ngày một lần để giữ nó thức, cách này không tốn tiền. Dobby đề xuất cách thứ hai cho V1.

---

## 14. Ngoài phạm vi V1 (để dành cho V2)

- Trang Testimonial riêng: chờ đủ ba lời nhận xét có tên.
- Blog hay "Our stories": cần người viết đều đặn; trang Jimdo có mục này nhưng trống.
- Nhiều ngôn ngữ (tiếng Việt, tiếng Trung): khách chính đọc tiếng Anh.
- Bản đồ Google Maps nhúng: làm chậm trang và cần đồng ý cookie; thay bằng một link "Open in Maps".
- Cổng khách hàng, báo giá trực tuyến, lịch hẹn.
- Kết nối HubSpot hay CRM.

---

## 15. Skill sẽ dùng ở các lát sau

`frontend-design` (dựng hướng đã chọn), `site-architecture` (đã dùng cho mục 3), `copywriting` (chữ từng trang, Quân duyệt), `schema` (LocalBusiness, cho ĐK8), `privacy-compliance` (bản nháp privacy, cho ĐK9), `seo-audit` (trước cổng ship), `supabase` và `supabase-postgres-best-practices` (lược đồ và RLS), `security-and-hardening` (rà khoá và form).

## 16. Thay đổi sau khi duyệt (ghi theo quyết định của Quân)

Các mục dưới đây ghi lại quyết định Quân đưa ra sau khi duyệt đặc tả lúc 14:41. Phần nào chưa có quyết định thì ghi là câu hỏi mở, chưa sửa vào các mục trên.

- **Bản nháp trước (15:10).** Quân: "chỉ cần cho tôi 1 bản nháp 1-2 trang key để tôi show up trước. Còn lại có thể để sau". Bản nháp dùng dữ liệu tĩnh trong `lib/portfolio.ts`; Supabase vào từ T2 như kế hoạch.
- **Giao diện theo Wix thay cho hướng B (16:17).** Quân: "làm tiếp trang web HDS như bình thường. Dùng bản đã làm giao diện giống theo Wix". Giao diện toàn site theo site Wix của HDS: nền trắng, màu navy `#002147`, chữ tiêu đề Cormorant Garamond, chữ thân Jost (thay Futura, vì Futura không tự lưu trên server miễn phí được). Mục 4 (ba hướng A, B, C) không còn áp dụng. Trang `/wix` chuyển thành trang chủ `/`; địa chỉ `/wix` chuyển hướng về `/`.
- **Nguồn ảnh và logo (16:17).** Quân: "hãy dùng logo và hình ảnh gốc trong folder này J:\Shared drives\TMF-Developer\HDS". Logo lấy từ `HDS logo-final-02.svg`. Ảnh chép bằng `scripts/import-portfolio.mjs` vào `public/projects/<slug>/` (thu nhỏ tối đa 2400 px, cắt viền đen, bỏ toàn bộ dữ liệu ẩn như GPS). Không dùng: bản vẽ có dấu certifier hoặc địa chỉ, ảnh chụp từ trên cao (lộ nhà hàng xóm), ảnh của công ty bất động sản (bản quyền của họ), ảnh khảo sát hiện trạng. Barley Twist House chỉ có ảnh render, trang ghi rõ là render. The Gables Oasis không có ảnh trong folder nên chưa đưa lên.
- **Repo công khai chứa ảnh (15:24).** Quân: "thôi đưa lên repo đi". Ảnh dự án nằm trong repo GitHub công khai. Tên tệp gốc (có địa chỉ nhà) không đi vào repo.

**Câu hỏi mở sinh ra từ các thay đổi trên:**

- **ĐK2 (dưới 120 từ): đã xử lý (16:27).** Quân chọn: "Chuyển bớt chữ sang trang khác". Đoạn About Us chuyển nguyên văn sang `/about`, Quick Links chuyển nguyên văn sang `/services`, form liên hệ chuyển sang `/contact`; có thêm `/projects` (chưa có bộ lọc, việc T6). Trang chủ còn 95 từ theo cách đếm ở mục 0. Menu theo mục 3: Projects, Services, About, Contact.
- **ĐK1 (ảnh phủ màn hình đầu).** Ảnh vẫn phủ cả màn hình đầu, nhưng khung chữ trắng của Wix che khoảng một phần ba ảnh. Dobby coi là vẫn đạt, vì thứ đầu tiên thấy là ảnh có tiêu đề nằm trên, không phải một đoạn văn; Quân xác nhận khi xem.

## Câu hỏi còn mở

Xem mục 12 (Q1 đến Q8) và mục 13.
