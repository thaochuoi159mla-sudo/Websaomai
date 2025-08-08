-- ================================================
-- JOB MARKETPLACE DATABASE INITIALIZATION
-- ================================================

-- Create database if not exists
CREATE DATABASE IF NOT EXISTS job_marketplace;
USE job_marketplace;

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    firebase_uid VARCHAR(255) UNIQUE,
    phone VARCHAR(20) UNIQUE NOT NULL,
    email VARCHAR(255),
    full_name VARCHAR(255),
    profile_picture TEXT,
    user_type ENUM('user', 'admin', 'manager') DEFAULT 'user',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Jobs table
CREATE TABLE IF NOT EXISTS jobs (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    company_name VARCHAR(255),
    location VARCHAR(255),
    salary_min DECIMAL(10,2),
    salary_max DECIMAL(10,2),
    job_type ENUM('full-time', 'part-time', 'contract', 'internship') DEFAULT 'full-time',
    status ENUM('active', 'closed', 'draft') DEFAULT 'active',
    created_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES users(id)
);

-- Transactions table
CREATE TABLE IF NOT EXISTS transactions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    job_id INT NOT NULL,
    transaction_type ENUM('apply', 'hire', 'payment') NOT NULL,
    amount DECIMAL(10,2) DEFAULT 0,
    status ENUM('pending', 'completed', 'failed', 'cancelled') DEFAULT 'pending',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (job_id) REFERENCES jobs(id)
);

-- Ratings table
CREATE TABLE IF NOT EXISTS ratings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    rater_id INT NOT NULL,
    rated_id INT NOT NULL,
    job_id INT,
    rating INT CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    rating_type ENUM('employer_to_employee', 'employee_to_employer') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (rater_id) REFERENCES users(id),
    FOREIGN KEY (rated_id) REFERENCES users(id),
    FOREIGN KEY (job_id) REFERENCES jobs(id)
);

-- Reports table
CREATE TABLE IF NOT EXISTS reports (
    id INT PRIMARY KEY AUTO_INCREMENT,
    reporter_id INT NOT NULL,
    reported_id INT NOT NULL,
    job_id INT,
    report_type ENUM('spam', 'inappropriate', 'fraud', 'other') NOT NULL,
    description TEXT,
    status ENUM('pending', 'reviewed', 'resolved', 'dismissed') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (reporter_id) REFERENCES users(id),
    FOREIGN KEY (reported_id) REFERENCES users(id),
    FOREIGN KEY (job_id) REFERENCES jobs(id)
);

-- Insert demo users
INSERT INTO users (firebase_uid, phone, email, full_name, user_type) VALUES
('demo_user_001', '84348782343', 'user@demo.com', 'Người Dùng Demo', 'user'),
('demo_admin_001', '84987654321', 'admin@demo.com', 'Quản Trị Viên', 'admin'),
('demo_manager_001', '84123456789', 'manager@demo.com', 'Người Quản Lý', 'manager'),
('demo_employer_001', '84111222333', 'employer@demo.com', 'Nhà Tuyển Dụng', 'user'),
('demo_freelancer_001', '84444555666', 'freelancer@demo.com', 'Freelancer', 'user');

-- Insert demo jobs
INSERT INTO jobs (title, description, company_name, location, salary_min, salary_max, job_type, created_by) VALUES
('Frontend Developer', 'Cần tuyển Frontend Developer có kinh nghiệm React, Angular', 'TechCorp Vietnam', 'Hồ Chí Minh', 15000000, 25000000, 'full-time', 2),
('Marketing Specialist', 'Chuyên viên Marketing Online, kinh nghiệm Digital Marketing', 'Digital Agency', 'Hà Nội', 12000000, 18000000, 'full-time', 3),
('Data Entry Clerk', 'Nhập liệu part-time, làm việc từ xa', 'Remote Data Inc', 'Remote', 5000000, 8000000, 'part-time', 2),
('Mobile App Developer', 'Phát triển ứng dụng di động iOS/Android', 'Mobile Studio', 'Đà Nẵng', 20000000, 35000000, 'full-time', 3),
('Content Writer', 'Viết nội dung website, blog, social media', 'Content Agency', 'Remote', 8000000, 15000000, 'contract', 2);

-- Insert demo transactions
INSERT INTO transactions (user_id, job_id, transaction_type, amount, status) VALUES
(1, 1, 'apply', 0, 'completed'),
(1, 2, 'apply', 0, 'pending'),
(4, 3, 'apply', 0, 'completed'),
(5, 1, 'apply', 0, 'completed'),
(5, 4, 'apply', 0, 'pending');

-- Insert demo ratings
INSERT INTO ratings (rater_id, rated_id, job_id, rating, comment, rating_type) VALUES
(2, 1, 1, 5, 'Nhân viên rất chuyên nghiệp và làm việc hiệu quả', 'employer_to_employee'),
(1, 2, 1, 4, 'Công ty tốt, môi trường làm việc thân thiện', 'employee_to_employer'),
(3, 4, 3, 5, 'Hoàn thành công việc đúng hạn và chất lượng cao', 'employer_to_employee');

-- Show tables and sample data
SELECT 'Users Created:' as Info;
SELECT COUNT(*) as user_count FROM users;

SELECT 'Jobs Created:' as Info;
SELECT COUNT(*) as job_count FROM jobs;

SELECT 'Setup Complete!' as Status;
