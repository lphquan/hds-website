---
created: 2026-12-07
---
# Kế hoạch – Website HDS

Đây là **tệp chỉ huy** của đợt dựng website HDS. Không phiên nào giữ toàn bộ đợt trong đầu: mọi phiên đọc tệp này trước (rồi `SPEC.md`), làm đúng chặng của mình, rồi ghi kết quả và trạng thái trở lại đây trước khi dừng.

**Ai ghi gì vào tệp này.** Phiên làm việc chỉ ghi vào mục "Trạng thái", "Giả định" và "Nhật ký". Các mục khác là lộ trình Quân đã duyệt: chỉ sửa khi Quân duyệt, và ghi vào "Nhật ký" ngày giờ, đổi gì, Quân nói câu nào.

Tệp này lập từ mẫu `E:\Fawkes\x\Templates\Kế hoạch đợt Template.md`, đặt trong repo theo lời Quân ("tạo một tệp kế hoạch trong repo"). Các cơ chế của vault (mã băm, `Cảnh báo gom.md`) không chạy trên repo này.

# Đề bài

> "Dựng website mới cho HDS (Harry Design Studio), một studio thiết kế nhà ở tại Sydney, theo kiểu portfolio: hình ảnh công trình là nhân vật chính, chữ ít và gọn." (Quân, 2026-12-07, phiên mở đầu; toàn văn đề bài gồm các mục "Việc cần làm", "Vì sao làm lại", "Yêu cầu", "Skill nên dùng", "Ràng buộc", "Điều kiện đạt" của tin nhắn đầu phiên, được tóm vào `SPEC.md` mục 1, 10, 11)

# Định nghĩa

Xem `SPEC.md` mục 0. Cách hiểu khác của đề bài cũng ở đó.

# Phạm vi

- **Trong đợt:** trang công khai (Home, Projects, Project, Services, About, Contact, Privacy), khu quản trị, Supabase (bảng, Storage, Auth, RLS), deploy trên Vercel ở chế độ preview, bản nháp privacy.
- **Ngoài đợt:** xem `SPEC.md` mục 14.
- **Không được mở hay không được ghi:** trong `C:\Users\User\OneDrive\HDS\`: `@ ACCOUNTANT`, `Litigation`, các folder `@inv…`, `TIEN_*.xlsx`, `2026/ss`, `2025/@office`. Không tệp tạm hay bản sao trên ổ `C:`. Không sửa vault `E:\Fawkes` nếu Quân không yêu cầu.

# Điều kiện đạt (khoá lúc 14:32 ngày 2026-12-07)

Xem `SPEC.md` mục 11 (ĐK1 đến ĐK9).

# Giả định

| Giả định | Dùng ở đâu | Quân xác nhận chưa |
| --- | --- | --- |
| Hướng thẩm mỹ B | Chặng 3 | Quân chọn B, 07/12/2026 |
| Chỉ ghi suburb, không ghi số nhà của dự án | Lược đồ, trang dự án | chưa |
| Render do HDS làm được tính là ảnh thật, có nhãn "Render" | Ảnh | Quân chọn "Portfolio HDS + render", 07/12/2026 |
| Bỏ Google Analytics | Privacy, Performance | chưa |
| Testimonial và Recruitment bỏ trang riêng | Cấu trúc trang | Quân chọn "Bỏ cả hai trang", 07/12/2026 |
| Quản trị viên: Quân + một người HDS chỉ định | Auth, bảng `admins` | tạm, Quân: "cứ ghi mặc định default trước" |
| Giữ Supabase thức bằng Vercel Cron thay vì gói Pro | Hạ tầng | chưa |

# Lộ trình

## Chặng 1 – Đặc tả (cổng 1 của vượt ải cho code)

- **Việc:** viết `SPEC.md`; trả lời Q1–Q8.
- **Sản phẩm:** `SPEC.md`.
- **Người gác cổng:** Quân duyệt đặc tả.

## Chặng 2 – Kế hoạch (cổng 2)

- **Việc:** viết `tasks/plan.md` và `tasks/todo.md` bằng `/agent-skills:plan`, chia lát dọc nhỏ, mỗi lát gắn với điều kiện đạt.
- **Người gác cổng:** Quân duyệt kế hoạch. Không viết code tính năng trước mốc này.

## Chặng 3 trở đi – Dựng, kiểm, rà

Sẽ điền khi kế hoạch được duyệt. Mỗi lát xong thì push lên GitHub (repo công khai theo lựa chọn của Quân).

## Chặng cuối – Trình Quân duyệt (cổng ship)

- **Gói trình duyệt:** bảng đối chiếu ĐK1–ĐK9 với bằng chứng, kết quả rà của agent riêng.
- **Đường lui:** trang Jimdo cũ vẫn chạy cho đến khi tên miền được trỏ sang; trỏ lại DNS là quay về.
- **Người liên quan cần báo:** Harry và người quản trị nội dung HDS (Quân chỉ định).
- **Người gác cổng:** Quân.

# Chủ tệp

| Chặng | Phiên | Được ghi | Sản phẩm đặt ở |
| --- | --- | --- | --- |
| 1–2 | Dobby, một phiên một lúc | toàn repo | repo |

Hai phiên không sửa cùng một tệp trong cùng một lượt.

# Trạng thái

| Chặng | Tình trạng | Cổng | Ghi chú |
| --- | --- | --- | --- |
| 1 – Đặc tả | xong | Quân duyệt 14:41 | `SPEC.md` |
| 2 – Kế hoạch | xong | Quân duyệt 14:49 | `tasks/plan.md`, `tasks/todo.md` |
| 3a – Bản nháp hai trang | xong, chờ Quân xem | Dobby tự soát |
| 3b – Trang /wix (dựng lại trang chủ Wix) | xong; đã thành trang chủ ở 3c | Dobby tự soát |
| 3c – Giao diện Wix cho toàn site, ảnh và logo gốc | xong, chờ Quân xem | Dobby tự soát | `app/page.tsx`, `app/projects/[slug]/page.tsx`, `app/site.module.css`, `components/`, `lib/portfolio.ts`, `public/projects/` |

- **Việc kế tiếp:** Quân xem trang chủ và bốn trang dự án (chạy `npm run build` rồi `npm run start`, mở http://localhost:3000), cùng các trang `/projects`, `/services`, `/about`, `/contact`. Thư mục `public/demo/` không còn được trang nào dùng; xoá khi Quân đồng ý. Sau đó quay lại `tasks/todo.md` từ T1 (phần còn thiếu: Vitest, Playwright, GitHub Actions) và T2. Ghi chú cho T1: TypeScript 6 cần `noUncheckedSideEffectImports: false`; `.npmrc` (bộ nhớ đệm npm trên ổ E) không đưa lên git.

# Nhật ký

- 2026-12-07 14:32: Dobby đọc trang Jimdo (từ chối cookie không cần thiết), xem ba website tham khảo, viết `SPEC.md`, lập tệp này. Phát hiện repo GitHub đang công khai nên chưa push.
- 2026-12-07 14:38: Quân trả lời bằng nút bấm: Q1 "B – Sa thạch, bến cảng"; Q2 "harrydesignstudio.com"; Q3 "Portfolio HDS + render"; Q4 "info@… , còn lại giữ"; Q5 "cứ ghi mặc định default trước"; Q6 "Bỏ cả hai trang"; Q7 "Có, qua Resend"; repo "Để công khai, cho push". Q8 chưa trả lời. Đặc tả vẫn chờ Quân duyệt.
- 2026-12-07 14:41: Quân duyệt đặc tả: "Duyệt đặc tả". Dobby bắt đầu chặng 2 (kế hoạch).
- 2026-12-07 14:47: Dobby viết `tasks/plan.md`, `tasks/todo.md`; một agent riêng rà kế hoạch so với đặc tả, tìm ra lỗ hổng chèn thẳng vào `enquiries`, công cụ kiểm bị Deployment Protection chặn, mẫu lọc sai, thiếu trang Services và About; Dobby đã sửa kế hoạch theo các điểm đó.
- 2026-12-07 14:49: Quân duyệt kế hoạch: "Duyệt kế hoạch". Dobby sửa `SPEC.md` theo ba chỗ trong `tasks/plan.md` (anon không chèn thẳng `enquiries`; mẫu lọc dùng `!inner` và client không cookie; vùng Sydney, Next.js từ 15.2.3). Bắt đầu chặng 3, việc T1.
- 2026-12-07 15:10: Quân: "chỉ cần cho tôi 1 bản nháp 1-2 trang key để tôi show up trước. Còn lại có thể để sau". Dobby dựng trước Home và La Casa Rose Bay bằng dữ liệu tĩnh, theo hướng B. Folder `Portfolio HDS` không có trong TMF-Shared/Marketing; Quân chọn "Tải ảnh từ trang Jimdo". Dobby tải 21 ảnh vào `public/demo/` (bỏ qua trong git), không dùng hai tờ bản vẽ có dấu certifier. Đo: Home 83 từ; ảnh phủ 99% (1440×900) và 100% (375×812).
- 2026-12-07 15:21: Quân hỏi dùng Wix (connector MCP) để sửa thẳng; Dobby trình ba cách (sửa thẳng Wix, Wix làm kho, giữ hướng cũ). Quân chốt: "thôi vẫn xài cách cũ nhưng bạn dựng lại 1 trang giống như có trên wix được không? làm nhanh nhé". Dobby đọc site Wix (chỉ đọc; site đã đăng ở moshuong.wixsite.com/harry-design-studio, gói Free, Editor thường) và dựng lại trang chủ ở `/wix`: giữ bố cục, chữ, màu, font Cormorant Garamond; Futura thay bằng Jost; mọi ảnh kho của Wix thay bằng ảnh thật HDS; form chưa gửi đi đâu. Hướng B ở `/` giữ nguyên.
- 2026-12-07 15:24: Quân hỏi link localhost người khác mở được không; Dobby trình ba cách (cùng Wi-Fi, link tạm, Vercel có khoá). Mạng Wi-Fi đang ở loại Public, chưa có luật tường lửa cho cổng 3000. Quân: "thôi đưa lên repo đi". Dobby đưa 19 ảnh demo lên repo công khai; giữ ngoài git `east-hill-3.jpg`, `park-view-3.jpg` (bản vẽ có dấu certifier và tên người) và `la-casa-1.jpg` (bản chưa cắt).
- 2026-12-07 15:36: Quân yêu cầu ảnh nền hero trang `/wix` rõ, không làm mờ. Dobby bỏ `filter: blur` và `scale` trong `app/wix/wix.module.css`, build lại và xem trên trình duyệt: ảnh nền đã rõ.
- 2026-12-07 16:17: Quân: "hãy dùng logo và hình ảnh gốc trong folder này J:\Shared drives\TMF-Developer\HDS" và "làm tiếp trang web HDS như bình thường. Dùng bản đã làm giao diện giống theo Wix". Dobby (chỉ đọc folder đó) chọn 33 ảnh của bốn dự án, chép qua `scripts/import-portfolio.mjs` vào `public/projects/` (thu nhỏ, cắt viền đen ở 19 ảnh, bỏ dữ liệu ẩn); logo lấy từ `HDS logo-final-02.svg`. Giao diện Wix thành trang chủ `/`, trang dự án dựng theo cùng kiểu cho cả bốn dự án; `/wix` chuyển hướng về `/`. Bỏ bản vẽ có dấu hoặc địa chỉ, ảnh từ trên cao, ảnh của công ty bất động sản; The Gables Oasis chưa có ảnh nên chưa lên. Kiểm: typecheck, lint, build qua; xem trên trình duyệt ở khổ máy tính và 375×812. Trang chủ hiện 268 từ, vượt ĐK2; đã ghi câu hỏi ở `SPEC.md` mục 16.
- 2026-12-07 16:27: Quân chọn "Chuyển bớt chữ sang trang khác" cho ĐK2. Dobby chuyển nguyên văn đoạn About Us sang `/about`, Quick Links sang `/services`, form sang `/contact`, thêm `/projects`; menu đổi thành Projects, Services, About, Contact. Trang chủ còn 95 từ (đo bằng `innerText` của `<body>`). Kiểm: typecheck, lint, build qua; xem từng trang trên trình duyệt.
