# SWAGGER AUTHENTICATION GUIDE

## 🔑 TOKEN HIỆN TẠI: test123

## 📋 BƯỚC THỰC HIỆN:

### 1. Mở Swagger UI
URL: http://localhost:3000/swagger/index.html

### 2. Authorize (Quan trọng!)
- Tìm nút "Authorize" ở đầu trang (🔒)
- Click vào nút đó
- Nhập: `Bearer test123`
- Click "Authorize"

### 3. Test API /admin/users
- Tìm endpoint GET /admin/users
- Click "Try it out"  
- Click "Execute"

### 4. Kết quả mong đợi:
```json
{
  "count": 7,
  "message": "Users retrieved successfully",
  "users": [
    {
      "ID": 1,
      "name": "Test User",
      "email": "test@example.com",
      "role": "user",
      "wallet": {
        "balance": 145000
      }
    },
    // ... 6 users khác
  ]
}
```

## 🔧 Nếu vẫn lỗi 401:

1. Kiểm tra xem bạn đã authorize chưa
2. Đảm bảo token đúng: `test123`
3. Format phải là: `Bearer test123` (có dấu cách)

## 📞 Lệnh test thay thế:
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/admin/users" -Headers @{"Authorization"="Bearer test123"} -Method GET
```
