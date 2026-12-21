# 💬🎄 VibeChat | AnhBaTalk

**中文 / Tiếng Việt**

> 一款轻量级网页聊天应用,可添加到手机主屏幕当作 App 使用。后端使用 Google Apps Script + Google 表格,无需自己的服务器。
>
> Ứng dụng nhắn tin web gọn nhẹ, có thể thêm vào màn hình chính điện thoại như một app. Backend dùng Google Apps Script + Google Sheets, không cần máy chủ riêng.

---

## 目录 / Mục lục

1. [产品简介 / Giới thiệu](#1-产品简介--giới-thiệu)
2. [功能 / Tính năng](#2-功能--tính-năng)
3. [文件结构 / Cấu trúc tệp](#3-文件结构--cấu-trúc-tệp)
4. [部署步骤 / Hướng dẫn triển khai](#4-部署步骤--hướng-dẫn-triển-khai)
5. [安装到手机 / Cài lên điện thoại](#5-安装到手机--cài-lên-điện-thoại)
6. [使用说明 / Cách sử dụng](#6-使用说明--cách-sử-dụng)
7. [已知限制 / Giới hạn đã biết](#7-已知限制--giới-hạn-đã-biết)
8. [常见问题 / Câu hỏi thường gặp](#8-常见问题--câu-hỏi-thường-gặp)

---

## 1. 产品简介 / Giới thiệu

**中文**
VibeChat 是一个单页网页聊天应用(纯 HTML / CSS / JavaScript),界面为圣诞节主题。用户无需注册邮箱,输入用户名和密码即可自动创建账号并开始聊天。消息存储在 Google 表格中,图片存储在 Google 云端硬盘中。

**Tiếng Việt**
VibeChat là ứng dụng nhắn tin một trang (thuần HTML / CSS / JavaScript) với giao diện chủ đề Giáng sinh. Người dùng không cần đăng ký email: nhập tên đăng nhập và mật khẩu là tài khoản được tạo tự động và có thể nhắn tin ngay. Tin nhắn lưu trong Google Sheets, ảnh lưu trong Google Drive.

---

## 2. 功能 / Tính năng

| 功能 | Tính năng | 说明 / Mô tả |
|---|---|---|
| 💬 即时聊天 | Nhắn tin gần thời gian thực | 通过轮询获取新消息,聊天活跃时约 1.5 秒、空闲时约 4 秒 / Lấy tin mới bằng cách hỏi server định kỳ: ~1,5 giây khi sôi nổi, ~4 giây khi yên |
| 🖼️ 发送图片 | Gửi ảnh | 自动压缩后保存到云端硬盘 / Ảnh được nén rồi lưu vào Google Drive |
| 😍 消息表情回应 | Thả cảm xúc | ❤️ 😂 😮 😢 👍 🔥,每人每条消息一个 / Mỗi người một cảm xúc trên mỗi tin |
| 🕓 发送时间 | Hiện giờ gửi | 今天显示时间,昨天显示"Hôm qua" / Hôm nay hiện giờ, hôm qua hiện "Hôm qua" |
| ✓✓ 已读回执 | Trạng thái "Đã xem" | 显示"Đã gửi / Đã xem" / Hiện "Đã gửi" hoặc "Đã xem" |
| 🟢 在线状态 | Trạng thái online | 页面打开且可见才算在线 / Chỉ tính online khi tab đang mở và hiển thị |
| 🔥 连续聊天火花 | Chuỗi lửa | 双方每天都聊天即可累积 / Cả hai nhắn mỗi ngày để tích lũy |
| 🔔 通知 | Thông báo | 标签页标题与图标显示未读数、应用内弹窗、系统通知 / Số tin chưa đọc trên tiêu đề + icon tab, thông báo trong app, thông báo hệ thống |
| 🙈 隐私通知 | Thông báo riêng tư | 可隐藏通知内容,锁屏更安全 / Có thể ẩn nội dung thông báo cho an toàn khi khóa màn hình |
| 🌐 快速翻译 | Dịch nhanh | 非越南语消息一键翻译成越南语 / Tin không phải tiếng Việt có nút dịch sang tiếng Việt |
| ⌨️ 输入法兼容 | Gõ tiếng Việt an toàn | 兼容 Vietkey / Unikey,回车发送不丢字 / Enter gửi tin không bị lỗi với Vietkey / Unikey |
| ↩️ 回复消息 | Trả lời tin nhắn | 引用某条消息回复,点击引用可跳到原消息 / Trích dẫn một tin để trả lời, bấm vào trích dẫn để nhảy tới tin gốc |
| 🔒 PIN 锁 | Khóa PIN | 4 位数字,离开应用超过 30 秒自动上锁 / Mã 4 số, tự khóa khi rời app quá 30 giây |
| 🔐 安全登录 | Đăng nhập an toàn | 密码哈希存储 + 登录令牌 / Mật khẩu được băm + token đăng nhập |
| 📱 PWA | Cài như app | 可添加到主屏幕全屏运行 / Thêm vào màn hình chính, chạy toàn màn hình |
| 🎨 低调主题(默认) | Giao diện kín đáo (mặc định) | 类似 Zalo 的蓝白浅色界面,无动画特效,不显眼 / Giao diện sáng xanh trắng kiểu Zalo, không hiệu ứng, ít gây chú ý |
| 🎄 圣诞主题(可选) | Giao diện Giáng sinh (tùy chọn) | 下雪、驯鹿雪橇、彩灯、铃铛、流星、圣诞倒计时 / Tuyết rơi, xe tuần lộc, dây đèn, chuông, sao băng, đếm ngược Giáng sinh |

### 🔥 火花规则 / Quy tắc chuỗi lửa

**中文**
- 一天(越南时间)只有在**双方都至少发送一条消息**时才算完成。
- 连续完成的天数越多,火花数字越大。
- 昨天已完成但今天还没完成时,火花进入"即将中断" ⏳ 状态。
- 错过整整一天,火花归零,下次完成时从 🔥1 重新开始。
- 图片算作消息;表情回应不算。
- **恢复火花**:火花中断后 7 天内可以恢复,每周(周一至周日,越南时间)每对用户有 **2 次**恢复机会,任意一方点击聊天页里的"Khôi phục"按钮即可。恢复后当天双方再聊天,火花继续 +1。
- 达到 **5 / 10 / 20 / 30 / 50 / 75 / 100 / 150 / 200 / 250 / 300 / 365 / 500 / 730 / 1000 天** 会触发庆祝特效:屏幕中央大数字、表情雨,10 天起有烟花,20 天起有边缘光晕和圣诞彩带,100 天起屏幕会震动,365 天及以上的年度里程碑特效持续更久;火花徽章的颜色也会随等级变化。

**Tiếng Việt**
- Một ngày (giờ Việt Nam) chỉ được tính khi **cả hai cùng nhắn ít nhất 1 tin**.
- Càng nhiều ngày hoàn thành liên tiếp, số lửa càng lớn.
- Hôm qua đã hoàn thành mà hôm nay chưa đủ thì chuỗi vào trạng thái **sắp mất** ⏳.
- Bỏ lỡ cả một ngày thì chuỗi về 0, lần hoàn thành tiếp theo bắt đầu lại từ 🔥1.
- Ảnh được tính là tin nhắn; thả cảm xúc thì không.
- **Khôi phục chuỗi:** chuỗi vừa mất có thể khôi phục trong vòng 7 ngày, mỗi tuần (thứ Hai đến Chủ nhật, giờ VN) mỗi cặp có **2 lượt**; một trong hai người bấm nút "Khôi phục" trong khung chat. Khôi phục xong, hôm nay cả hai nhắn là chuỗi tiếp tục +1.
- Đạt mốc **5 / 10 / 20 / 30 / 50 / 75 / 100 / 150 / 200 / 250 / 300 / 365 / 500 / 730 / 1000 ngày** sẽ có hiệu ứng ăn mừng: số lớn giữa màn hình, mưa emoji, từ 10 ngày có pháo hoa, từ 20 ngày có viền sáng và pháo giấy Giáng sinh, từ 100 ngày màn hình rung nhẹ, các mốc năm (365, 730, 1000) hiệu ứng kéo dài hơn; màu chip 🔥 đổi theo bậc.

---

## 3. 文件结构 / Cấu trúc tệp

```
.
├── index.html            # 前端应用(全部界面与逻辑) / Ứng dụng giao diện (toàn bộ UI + logic)
├── Code.gs               # 后端 Google Apps Script (v9) / Backend Google Apps Script (v9)
├── manifest.webmanifest  # PWA 配置 / Cấu hình PWA
├── sw.js                 # Service Worker(离线界面 + 通知) / Service Worker (giao diện offline + thông báo)
├── icon-180.png          # iPhone 主屏幕图标 / Icon màn hình chính iPhone
├── icon-192.png          # Android / PWA 图标 / Icon Android, PWA
└── icon-512.png          # PWA 大图标 / Icon PWA lớn
```

**Google 表格中的工作表 / Các sheet trong Google Sheets**

| 工作表 / Sheet | 用途 / Công dụng |
|---|---|
| `Users` | 用户名、密码哈希、头像、显示名称 / Tên đăng nhập, mật khẩu (đã băm), avatar, tên hiển thị |
| `Messages` | 消息(发送者、接收者、内容、头像、时间、表情回应、消息编号、被回复的消息) / Tin nhắn (người gửi, người nhận, nội dung, avatar, thời gian, cảm xúc, mã tin, tin được trả lời) |
| `Reads` | 已读时间 / Thời điểm đã xem |
| `Streaks` | 火花数据 / Dữ liệu chuỗi lửa |

> 后台运行时会自动创建这些工作表。/ Script sẽ tự tạo các sheet này khi chạy.

---

## 4. 部署步骤 / Hướng dẫn triển khai

### 第一步:部署后端 / Bước 1: Triển khai backend

**中文**
1. 新建一个 Google 表格。
2. 菜单 **扩展程序 → Apps Script**,把 `Code.gs` 的全部内容粘贴进去并保存。
3. 在编辑器中选择函数 **`setup`**,点击 **运行**,按提示授予权限(需要云端硬盘权限,用于保存图片)。
4. 点击 **部署 → 新建部署 → 类型选"网络应用"**:
   - 执行身份:**我**
   - 有权访问的用户:**所有人**
5. 复制生成的网络应用 URL(以 `/exec` 结尾)。

**Tiếng Việt**
1. Tạo một Google Sheet mới.
2. Menu **Tiện ích mở rộng → Apps Script**, dán toàn bộ nội dung `Code.gs` rồi lưu.
3. Chọn hàm **`setup`** trong trình soạn thảo, bấm **Chạy**, cấp quyền khi được hỏi (cần quyền Drive để lưu ảnh).
4. Bấm **Triển khai → Tùy chọn triển khai mới → loại "Ứng dụng web"**:
   - Thực thi dưới tên: **Tôi**
   - Người có quyền truy cập: **Bất kỳ ai**
5. Sao chép URL ứng dụng web (kết thúc bằng `/exec`).

### 第二步:填写后端地址 / Bước 2: Điền địa chỉ backend

**中文**
打开 `index.html`,找到文件开头 `<script>` 中的这一行,换成你自己的 URL:

**Tiếng Việt**
Mở `index.html`, tìm dòng này ở đầu thẻ `<script>` và thay bằng URL của bạn:

```js
const API="https://script.google.com/macros/s/XXXXXXXX/exec";
```

### 第三步:部署前端 / Bước 3: Triển khai frontend

**中文**
把所有文件(见"文件结构")放在**同一个文件夹**,上传到任意支持 **HTTPS** 的静态托管,例如 GitHub Pages、Netlify、Cloudflare Pages。用文件方式直接打开(`file://`)将无法使用 PWA 和通知功能。

**Tiếng Việt**
Đặt tất cả tệp (xem "Cấu trúc tệp") vào **cùng một thư mục**, rồi đưa lên dịch vụ hosting tĩnh có **HTTPS** như GitHub Pages, Netlify, Cloudflare Pages. Mở trực tiếp bằng `file://` sẽ không dùng được PWA và thông báo.

### 更新后端时 / Khi cập nhật backend

**中文**
修改 `Code.gs` 后必须:**部署 → 管理部署 → 编辑 → 版本选"新版本" → 部署**。否则线上仍然运行旧代码。

**Tiếng Việt**
Mỗi lần sửa `Code.gs` phải: **Triển khai → Quản lý bản triển khai → Chỉnh sửa → chọn "Phiên bản mới" → Triển khai**. Nếu không, server vẫn chạy code cũ.

---

## 5. 安装到手机 / Cài lên điện thoại

### iPhone

**中文**
1. 用 **Safari** 打开应用链接(其他浏览器没有此功能)。
2. 点击 **分享** 按钮 → **添加到主屏幕** → **添加**。
3. 从主屏幕图标打开,应用将全屏运行。
4. 如需通知(iOS 16.4 及以上):必须从主屏幕图标打开,进入 **设置** 点击 **🔔 Bật thông báo** 并选择允许。

**Tiếng Việt**
1. Mở link bằng **Safari** (trình duyệt khác không có nút này).
2. Bấm **Chia sẻ** → **Thêm vào Màn hình chính** → **Thêm**.
3. Mở app từ icon trên màn hình chính, app chạy toàn màn hình.
4. Muốn có thông báo (iOS 16.4 trở lên): phải mở từ icon màn hình chính, vào **Cài đặt** bấm **🔔 Bật thông báo** và chọn Cho phép.

### Android

**中文**
用 Chrome 打开链接,选择 **安装应用** 或 **添加到主屏幕**。

**Tiếng Việt**
Mở link bằng Chrome, chọn **Cài đặt ứng dụng** hoặc **Thêm vào màn hình chính**.

---

## 6. 使用说明 / Cách sử dụng

**中文**
- **登录 / 注册**:输入用户名和密码登录。用户名不存在时会提示"账号尚未创建",选择头像后点"注册"即可。密码错误不会创建新账号。
- **开始聊天**:在列表页点 ➕,输入对方用户名。
- **回车发送**:按 Enter 发送;输入越南语声调时,Enter 只用于确认文字。
- **表情回应**:双击消息、右键、手机上长按,或点击悬停出现的 😊。
- **发送图片**:点 📷、粘贴图片或拖放图片到聊天区。
- **通知模式**(设置页,点击切换):
  - 🙈 隐藏内容(默认):通知只显示"Bạn có tin nhắn mới"
  - 👁️ 显示姓名与内容
  - 🔕 关闭系统通知
- **❄️ 按钮**:开关下雪和驯鹿雪橇特效。
- **回复消息**:双击、右键或长按消息,在弹出的表情条里点 ↩。
- **PIN 锁**:设置页点"Khóa PIN"设置 4 位数字;输错 5 次会锁定 30 秒。
- **显示名称**:设置页可随时修改,登录用户名不变,历史记录不受影响。
- **主题颜色**:在设置页选择。
- **界面主题**:设置页可在"低调(默认)"与"圣诞"之间切换,切换后页面会自动重新加载。低调主题下火花只显示小徽章和小提示,不会有烟花等特效。

**Tiếng Việt**
- **Đăng nhập / đăng ký:** nhập tên đăng nhập và mật khẩu. Nếu tên chưa tồn tại, app báo "Tài khoản chưa có", chọn avatar rồi bấm "ĐĂNG KÝ". Sai mật khẩu sẽ không tạo tài khoản mới.
- **Bắt đầu chat:** ở danh sách bấm ➕ rồi nhập tên người muốn nhắn.
- **Enter để gửi:** khi đang gõ dấu tiếng Việt, Enter chỉ để chốt chữ, chưa gửi.
- **Thả cảm xúc:** nhấp đúp vào tin, chuột phải, nhấn giữ trên điện thoại, hoặc bấm 😊 hiện khi rê chuột.
- **Gửi ảnh:** bấm 📷, dán ảnh, hoặc kéo thả ảnh vào khung chat.
- **Chế độ thông báo** (trong Cài đặt, bấm để đổi):
  - 🙈 Ẩn nội dung (mặc định): thông báo chỉ hiện "Bạn có tin nhắn mới"
  - 👁️ Hiện tên và nội dung
  - 🔕 Tắt thông báo hệ thống
- **Nút ❄️:** bật/tắt tuyết rơi và xe tuần lộc.
- **Trả lời tin nhắn:** nhấp đúp, chuột phải hoặc nhấn giữ tin, rồi bấm ↩ trên thanh cảm xúc.
- **Khóa PIN:** vào Cài đặt bấm "Khóa PIN" để đặt mã 4 số; nhập sai 5 lần sẽ bị khóa 30 giây.
- **Tên hiển thị:** đổi tùy ý trong Cài đặt; tên đăng nhập giữ nguyên nên lịch sử không mất.
- **Màu giao diện:** chọn trong Cài đặt.
- **Kiểu giao diện:** trong Cài đặt có thể đổi giữa "Kín đáo" (mặc định) và "Giáng sinh", đổi xong trang tự tải lại. Ở giao diện Kín đáo chuỗi lửa chỉ hiện chip nhỏ và thông báo nhỏ, không có pháo hoa hay hiệu ứng nào.

---

## 7. 已知限制 / Giới hạn đã biết

**中文**
- 🔐 **安全性**:密码经加盐哈希保存,登录后服务器签发 90 天有效的令牌并在每次请求时验证。但这仍是轻量方案:没有端到端加密,表格所有者可以看到全部消息和图片;**仅适合朋友之间的小范围使用**。
- 🔔 **通知**:应用通过定期询问服务器获取新消息,退出应用或被系统挂起后无法收到通知。要做到真正的推送需要额外的推送服务器。
- 📜 **历史消息**:每个会话只显示最近 100 条消息,更早的消息仍保存在表格中。
- 🔒 **PIN 锁**只在本机生效,用于防止旁人随手查看,不是加密,也不能替代账号密码。
- ⏱️ **配额**:Google Apps Script 有使用配额,用户很多时可能变慢或被限制。

**Tiếng Việt**
- 🔐 **Bảo mật:** mật khẩu được băm (salt + SHA-256), đăng nhập xong server cấp token 90 ngày và kiểm tra ở mọi yêu cầu. Nhưng vẫn là giải pháp nhẹ: không mã hóa đầu cuối, chủ Google Sheet xem được toàn bộ tin nhắn và ảnh; **chỉ phù hợp nhóm bạn bè nhỏ**.
- 🔔 **Thông báo:** app nhận tin bằng cách hỏi server định kỳ, nên khi thoát hẳn app hoặc hệ điều hành tạm dừng app sẽ không nhận được thông báo. Muốn có push thật cần thêm máy chủ gửi push.
- 📜 **Lịch sử:** mỗi cuộc trò chuyện chỉ hiển thị 100 tin gần nhất; tin cũ hơn vẫn nằm trong Sheet.
- 🔒 **Khóa PIN** chỉ có tác dụng trên máy này, để người khác không xem lén; nó không phải mã hóa và không thay thế mật khẩu tài khoản.
- ⏱️ **Hạn mức:** Google Apps Script có hạn mức sử dụng, nhiều người dùng có thể bị chậm hoặc bị giới hạn.

---

## 8. 常见问题 / Câu hỏi thường gặp

**Q1. 提示"script 是旧版本" / Báo "Script Google đang là bản CŨ"**
中文:按第 4 步重新部署,务必选择"新版本"。
Tiếng Việt: Triển khai lại theo bước 4 và nhớ chọn "Phiên bản mới".

**Q2. 发不出去消息 / Không gửi được tin nhắn**
中文:应用会自动重试 3 次;仍失败时文字会退回输入框并显示原因。请检查网络,以及 Apps Script 是否已授权并重新部署。
Tiếng Việt: App tự thử lại 3 lần; nếu vẫn lỗi, chữ được trả về ô nhập kèm lý do. Hãy kiểm tra mạng, và xem Apps Script đã cấp quyền và triển khai lại chưa.

**Q3. 图片发不出去或不显示 / Gửi ảnh lỗi hoặc không hiện**
中文:确认已运行 `setup` 并授予云端硬盘权限;若企业账号禁止公开分享,应用会自动改用脚本读取图片。
Tiếng Việt: Kiểm tra đã chạy `setup` và cấp quyền Drive; nếu tài khoản bị chặn chia sẻ công khai, app tự chuyển sang lấy ảnh qua script.

**Q4. 手机上没有通知 / Không có thông báo trên điện thoại**
中文:iPhone 必须先添加到主屏幕并从图标打开,再在设置中开启通知;通知模式不要选"关闭"。
Tiếng Việt: iPhone phải thêm vào màn hình chính và mở từ icon, rồi bật thông báo trong Cài đặt; chế độ thông báo đừng để "tắt".

**Q5. 页面卡顿 / App bị giật**
中文:点击列表页的 ❄️ 关闭雪和驯鹿特效即可减轻负担。
Tiếng Việt: Bấm ❄️ ở danh sách chat để tắt tuyết và tuần lộc cho nhẹ máy.

**Q6. 越南语输入法(Vietkey/Unikey)出现错字 / Gõ tiếng Việt bị lỗi**
中文:应用已处理回车发送问题。若输入法本身把重复字母(如 `nèee`)自动改掉,请在输入法设置中关闭"自动恢复/拼写检查"。
Tiếng Việt: App đã xử lý lỗi Enter. Nếu chính bộ gõ tự sửa chữ lặp (ví dụ `nèee`), hãy tắt "tự khôi phục / kiểm tra chính tả" trong cài đặt bộ gõ.

---

## 技术栈 / Công nghệ

- **前端 / Frontend:** HTML, CSS, JavaScript (không dùng framework), Canvas, Service Worker, Web App Manifest
- **后端 / Backend:** Google Apps Script (Web App)
- **存储 / Lưu trữ:** Google Sheets (tin nhắn, người dùng), Google Drive (ảnh), CacheService (bộ nhớ đệm)
- **翻译 / Dịch:** MyMemory Translation API

---

**🎄 圣诞快乐!Giáng sinh an lành! 🎁**
