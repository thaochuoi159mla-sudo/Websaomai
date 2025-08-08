# 🚀 HƯỚNG DẪN CÀI ĐẶT NODE.JS VÀ CHẠY FRONTEND

## ❌ VẤN ĐỀ HIỆN TẠI
Lỗi `npm is not recognized` xảy ra vì Node.js chưa được cài đặt trên máy tính.

## ✅ GIẢI PHÁP - CÀI ĐẶT NODE.JS

### **Bước 1: Tải Node.js**
1. Mở trình duyệt web
2. Truy cập: **https://nodejs.org/**
3. Chọn phiên bản **LTS** (màu xanh lá) - khuyến nghị
4. Click **Download** cho Windows
5. Tải file `.msi` (khoảng 30-50MB)

### **Bước 2: Cài đặt Node.js**
1. Chạy file `.msi` vừa tải
2. Click **Next** qua các bước
3. **QUAN TRỌNG:** Đảm bảo tích vào:
   - ✅ "Add to PATH environment variable"
   - ✅ "npm package manager"
4. Click **Install** và chờ hoàn thành
5. Click **Finish**

### **Bước 3: Khởi động lại Terminal**
1. **Đóng** PowerShell hiện tại
2. **Mở mới** PowerShell (Run as Administrator nếu cần)
3. Kiểm tra cài đặt:
```powershell
node --version
npm --version
```

**Kết quả mong đợi:**
```
v20.x.x (hoặc phiên bản tương tự)
10.x.x (hoặc phiên bản tương tự)
```

## 🏃‍♂️ SAU KHI CÀI ĐẶT XONG

### **Bước 4: Cài đặt Frontend Dependencies**
```powershell
cd "C:\Users\Admin\Downloads\job-marketplace\job-marketplace\frontend"
npm install
```

### **Bước 5: Chạy Frontend**
```powershell
npm start
```

### **Bước 6: Truy cập ứng dụng**
- Mở trình duyệt
- Vào: **http://localhost:4200**

## 🔧 TROUBLESHOOTING

### Nếu vẫn lỗi "npm not recognized":
1. **Khởi động lại máy tính**
2. Mở PowerShell với quyền Administrator
3. Chạy lại lệnh kiểm tra

### Nếu cài đặt npm install lâu:
```powershell
npm install --verbose
```

### Nếu có lỗi permission:
```powershell
npm install --force
```

## 📱 SỬ DỤNG ỨNG DỤNG

### **Demo Accounts:**
- **User 1:** `complete123`
- **User 2:** `testcomplete789`
- **Worker:** `worker999`

### **Tính năng:**
- ✅ Đăng nhập/Đăng ký
- ✅ Dashboard quản lý công việc
- ✅ Tạo và nhận jobs
- ✅ Quản lý ví tiền
- ✅ Xác nhận thanh toán

## 🎯 LƯU Ý QUAN TRỌNG
1. **Backend phải chạy trước:** `go run main.go` (port 3000)
2. **Frontend chạy sau:** `npm start` (port 4200)
3. **Cần Internet** để tải packages lần đầu

---
**📞 Nếu vẫn gặp lỗi, hãy chia sẻ màn hình lỗi cụ thể để được hỗ trợ!**
