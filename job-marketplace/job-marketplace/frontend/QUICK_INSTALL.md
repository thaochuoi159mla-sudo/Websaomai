# 🔥 HƯỚNG DẪN CÀI ĐẶT NODE.JS - PHIÊN BẢN NHANH

## ❌ LỖI HIỆN TẠI
```
npm : The term 'npm' is not recognized...
```
**Nguyên nhân:** Node.js chưa được cài đặt trên máy tính.

## ⚡ GIẢI PHÁP NHANH (5 PHÚT)

### **BƯỚC 1: TẢI NODE.JS**
1. **Mở trình duyệt** → Vào: **https://nodejs.org/**
2. **Click nút xanh lá "LTS"** (Recommended for Most Users)
3. **Tải file** `node-v20.x.x-x64.msi` (khoảng 30MB)

### **BƯỚC 2: CÀI ĐẶT**
1. **Chạy file .msi** vừa tải
2. **Click Next** → Next → Next
3. **QUAN TRỌNG:** Tại màn hình "Custom Setup", đảm bảo có dấu tích ✅:
   - `Add to PATH environment variable`
   - `npm package manager` 
4. **Click Install** → chờ 2-3 phút
5. **Click Finish**

### **BƯỚC 3: KHỞI ĐỘNG LẠI POWERSHELL**
1. **ĐÓNG** PowerShell hiện tại (quan trọng!)
2. **Mở PowerShell MỚI**
3. **Chạy lệnh kiểm tra:**
```powershell
node --version
npm --version
```

### **BƯỚC 4: CHẠY SCRIPT KIỂM TRA**
Trong thư mục frontend, chạy:
```powershell
.\check-nodejs.bat
```

## 🎯 SAU KHI CÀI ĐẶT THÀNH CÔNG

### **Cài đặt Frontend:**
```powershell
npm install
```

### **Chạy Frontend:**
```powershell
npm start
```

### **Truy cập ứng dụng:**
- Browser: **http://localhost:4200**
- Backend: Đảm bảo `go run main.go` đang chạy

## 🆘 NẾU VẪN LỖI

### **Lỗi PATH:**
1. Khởi động lại máy tính
2. Mở PowerShell với quyền Administrator
3. Chạy lại `node --version`

### **Lỗi quyền:**
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

---
**💡 TIP:** Node.js bao gồm cả npm, nên chỉ cần cài 1 lần là có đủ cả hai!
