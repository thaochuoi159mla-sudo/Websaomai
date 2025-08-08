# API SWAGGER - GET ALL USERS RESULT

## Endpoint: GET /admin/users

**Mô tả:** Lấy danh sách tất cả người dùng trong hệ thống (chỉ dành cho admin)

**URL:** `http://localhost:3000/admin/users`

**Method:** GET

**Headers:** 
- Authorization: Bearer {token}

**Response Example:**

```json
{
    "count": 7,
    "message": "Users retrieved successfully", 
    "users": [
        {
            "ID": 1,
            "name": "Test User",
            "firebase_uid": "test123",
            "email": "test@example.com",
            "role": "user",
            "wallet": {
                "UserID": 1,
                "balance": 145000,
                "User": null
            }
        },
        {
            "ID": 2,
            "name": "Demo User", 
            "firebase_uid": "demo456",
            "email": "demo@test.com",
            "role": "user",
            "wallet": {
                "UserID": 2,
                "balance": 70000,
                "User": null
            }
        },
        {
            "ID": 3,
            "name": "New User",
            "firebase_uid": "newuser123", 
            "email": "newuser@test.com",
            "role": "user",
            "wallet": {
                "UserID": 3,
                "balance": 0,
                "User": null
            }
        },
        {
            "ID": 4,
            "name": "Swagger Test User",
            "firebase_uid": "swagger123",
            "email": "swagger@test.com", 
            "role": "user",
            "wallet": {
                "UserID": 4,
                "balance": 0,
                "User": null
            }
        },
        {
            "ID": 5,
            "name": "Updated Complete User",
            "firebase_uid": "complete123",
            "email": "updated@test.com",
            "role": "user",
            "wallet": {
                "UserID": 5,
                "balance": 20000,
                "User": null
            }
        },
        {
            "ID": 6,
            "name": "Test Complete User Updated",
            "firebase_uid": "testcomplete789",
            "email": "testcomplete.updated@example.com",
            "role": "user", 
            "wallet": {
                "UserID": 6,
                "balance": 50000,
                "User": null
            }
        },
        {
            "ID": 7,
            "name": "Job Worker",
            "firebase_uid": "worker999",
            "email": "worker@example.com",
            "role": "user",
            "wallet": {
                "UserID": 7,
                "balance": 25000,
                "User": null
            }
        }
    ]
}
```

## Summary Table

| ID | Tên | Email | Vai trò | Số dư ví |
|----|-----|-------|---------|----------|
| 1 | Test User | test@example.com | user | $145,000 |
| 2 | Demo User | demo@test.com | user | $70,000 |
| 3 | New User | newuser@test.com | user | $0 |
| 4 | Swagger Test User | swagger@test.com | user | $0 |
| 5 | Updated Complete User | updated@test.com | user | $20,000 |
| 6 | Test Complete User Updated | testcomplete.updated@example.com | user | $50,000 |
| 7 | Job Worker | worker@example.com | user | $25,000 |

**Tổng cộng:** 7 người dùng

## Status Codes

- **200:** Danh sách tất cả người dùng 
- **401:** Chưa đăng nhập
- **500:** Lỗi server

## Cách test trên Swagger:

1. Mở: `http://localhost:3000/swagger/index.html`
2. Tìm endpoint `/admin/users`
3. Click "Try it out"
4. Thêm Authorization header: `Bearer {your_token}`
5. Click "Execute"

## Cách lấy token:

1. Gọi API `/auth/login` với:
```json
{
    "email": "test@example.com",
    "password": "password123"
}
```
2. Sử dụng token từ response để gọi `/admin/users`
