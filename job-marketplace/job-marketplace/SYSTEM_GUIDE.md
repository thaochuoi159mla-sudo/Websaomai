# HỆ THỐNG JOB MARKETPLACE - HƯỚNG DẪN SỬ DỤNG

## 🎯 **TỔNG QUAN HỆ THỐNG**

### **✅ Các tính năng đã hoàn thành:**
1. **Hệ thống đăng nhập:** Email-based authentication
2. **Dashboard:** Hiển thị thông tin user, wallet, jobs
3. **User Management:** Quản lý danh sách người dùng (Admin)
4. **Job Management:** Tạo, quản lý công việc
5. **Wallet System:** Quản lý số dư, giao dịch
6. **API Documentation:** Swagger UI đầy đủ

### **🔗 Các URL quan trọng:**
- **Frontend:** http://localhost:4200
- **Backend API:** http://localhost:3000
- **Swagger Docs:** http://localhost:3000/swagger/index.html

## 📊 **DEMO DATA**

### **Demo Users (7 người dùng):**
| ID | Tên | Email | Số dư ví |
|----|-----|-------|----------|
| 1 | Test User | test@example.com | $145,000 |
| 2 | Demo User | demo@test.com | $70,000 |
| 3 | New User | newuser@test.com | $0 |
| 4 | Swagger Test User | swagger@test.com | $0 |
| 5 | Updated Complete User | updated@test.com | $20,000 |
| 6 | Test Complete User Updated | testcomplete.updated@example.com | $50,000 |
| 7 | Job Worker | worker@example.com | $25,000 |

### **Demo Jobs (5 công việc):**
1. **Thiết kế Website E-commerce** - $500 - Design - Remote
2. **Phát triển Mobile App** - $1,200 - Development - Ho Chi Minh City  
3. **Viết Content Marketing** - $300 - Writing - Remote
4. **Chỉnh sửa Video YouTube** - $200 - Video - Hanoi
5. **Tư vấn Digital Marketing** - $800 - Marketing - Remote

## 🔐 **ĐĂNG NHẬP**

### **Tài khoản test chính:**
- **Email:** test@example.com
- **Password:** password123
- **Token:** test123

### **Các tài khoản khác:**
- demo@test.com / password123
- newuser@test.com / password123
- worker@example.com / password123

## 🖥️ **CÁCH SỬ DỤNG FRONTEND**

### **1. Truy cập Dashboard:**
```
http://localhost:4200
```

### **2. Đăng nhập:**
- Nhập email: test@example.com
- Nhập password: password123
- Click "Login"

### **3. Navigation Menu:**
- **Dashboard:** Trang chính hiển thị tổng quan
- **User Management:** Quản lý danh sách người dùng (Admin)

### **4. Các tính năng trong Dashboard:**
- **Profile Card:** Thông tin cá nhân
- **Wallet Card:** Số dư và giao dịch
- **Available Jobs:** Công việc có thể apply
- **My Created Jobs:** Công việc đã tạo
- **Jobs I'm Working On:** Công việc đang làm

## 🔧 **CÁCH SỬ DỤNG API**

### **1. Authentication:**
```bash
# Đăng nhập
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Response: {"token": "test123", "user": {...}}
```

### **2. API Endpoints quan trọng:**

#### **User Management:**
```bash
# Lấy danh sách tất cả users (Admin)
curl -X GET http://localhost:3000/admin/users \
  -H "Authorization: Bearer test123"

# Lấy profile user hiện tại
curl -X GET http://localhost:3000/user/profile \
  -H "Authorization: Bearer test123"
```

#### **Job Management:**
```bash
# Lấy danh sách jobs available
curl -X GET http://localhost:3000/jobs/available \
  -H "Authorization: Bearer test123"

# Tạo job mới
curl -X POST http://localhost:3000/jobs \
  -H "Authorization: Bearer test123" \
  -H "Content-Type: application/json" \
  -d '{"title":"New Job","description":"Job description","category":"Development","location":"Remote","amount":500}'
```

#### **Wallet Management:**
```bash
# Lấy thông tin ví
curl -X GET http://localhost:3000/wallet \
  -H "Authorization: Bearer test123"

# Nạp tiền vào ví
curl -X POST http://localhost:3000/wallet/topup \
  -H "Authorization: Bearer test123" \
  -H "Content-Type: application/json" \
  -d '{"amount":100}'
```

## 🔍 **SWAGGER UI**

### **Cách sử dụng Swagger:**
1. Mở: http://localhost:3000/swagger/index.html
2. Click nút **"Authorize"** (🔒)
3. Nhập: `Bearer test123`
4. Click "Authorize"
5. Test các API endpoints

### **API Groups trong Swagger:**
- **Auth:** Đăng nhập, đăng ký
- **User:** Quản lý profile
- **Job:** Quản lý công việc
- **Wallet:** Quản lý ví điện tử
- **Admin:** Các tính năng admin

## 🚀 **KHỞI ĐỘNG HỆ THỐNG**

### **Khởi động từ đầu:**
```bash
cd C:\Users\Admin\Downloads\job-marketplace
.\start-complete-system.bat
```

### **Restart hệ thống:**
```bash
.\restart-system.bat
```

### **Kiểm tra trạng thái:**
```bash
.\quick-test.bat
```

## 🎨 **TÍNH NĂNG UI/UX**

### **Dashboard Features:**
- ✅ Responsive design (mobile-friendly)
- ✅ Navigation menu với hover effects
- ✅ Color-coded job status
- ✅ Loading states và error handling
- ✅ Modern gradient backgrounds
- ✅ Card-based layouts

### **User Management Features:**
- ✅ Sortable table với user data
- ✅ Real-time balance display
- ✅ Search và filter capabilities
- ✅ Admin-only access control

## 🔧 **TROUBLESHOOTING**

### **Vấn đề thường gặp:**

1. **Login failed:**
   - Kiểm tra email/password đúng: test@example.com / password123
   - Đảm bảo backend đang chạy port 3000

2. **API 401 Unauthorized:**
   - Kiểm tra token trong Authorization header
   - Format: `Bearer test123`

3. **Empty dashboard:**
   - Restart hệ thống để load demo data
   - Kiểm tra database connection

4. **Navigation menu không hiện:**
   - Clear browser cache
   - Kiểm tra responsive breakpoints

## 📞 **SUPPORT**

- **Backend Port:** 3000
- **Frontend Port:** 4200  
- **Database:** MySQL với auto-migration
- **Authentication:** JWT-based với localStorage
- **CORS:** Enabled cho cross-origin requests

**Hệ thống đã sẵn sàng sử dụng với đầy đủ tính năng!** 🎉
