# Backend LMS

## Cấu trúc
- **Express backend** (Node.js)
- **PostgreSQL** (chạy bằng Docker)
- **Adminer** để quản lý database trực quan
- Thư mục `database/` chứa file .sql khởi tạo bảng mẫu

## Khởi động database và Adminer

```sh
docker-compose up -d
```

- PostgreSQL sẽ chạy ở cổng `5432` (user: lmsuser, password: lmspassword, db: lmsdb)
- Adminer truy cập tại: http://localhost:8080
  - System: PostgreSQL
  - Server: db
  - Username: lmsuser
  - Password: lmspassword
  - Database: lmsdb

## Kết nối backend với database
- Sử dụng biến môi trường hoặc cấu hình:
  - host: db (nếu chạy trong docker), localhost (nếu chạy ngoài)
  - port: 5432
  - user: lmsuser
  - password: lmspassword
  - database: lmsdb

## Thêm file .sql vào `database/` để tự động chạy khi khởi tạo container.
