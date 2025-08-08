# CURL COMMAND ĐỂ TEST API

## 1. Đăng nhập để lấy token:
```bash
curl -X POST "http://localhost:3000/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

## 2. Sử dụng token để lấy danh sách users:
```bash
curl -X GET "http://localhost:3000/admin/users" \
  -H "Authorization: Bearer test123"
```

## 3. PowerShell commands:
```powershell
# Đăng nhập
$response = Invoke-RestMethod -Uri "http://localhost:3000/auth/login" -Method POST -Body '{"email":"test@example.com","password":"password123"}' -ContentType "application/json"
$token = $response.token

# Lấy danh sách users
Invoke-RestMethod -Uri "http://localhost:3000/admin/users" -Headers @{"Authorization"="Bearer $token"} -Method GET
```

## TOKEN HIỆN TẠI: test123
Sao chép token này và dán vào Swagger Authorization header!
