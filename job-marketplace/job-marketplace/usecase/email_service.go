package usecase

import (
	"crypto/rand"
	"encoding/hex"
	"fmt"
	"net/smtp"
)

type EmailService struct {
	SMTPHost     string
	SMTPPort     string
	SenderEmail  string
	SenderPass   string
	AdminEmail   string
}

func NewEmailService() *EmailService {
	return &EmailService{
		SMTPHost:    "smtp.gmail.com",
		SMTPPort:    "587",
		SenderEmail: "noreply@jobmarketplace.com",
		SenderPass:  "your-app-password", // Thay bằng app password thực tế
		AdminEmail:  "thaoavh93@gmail.com",
	}
}

func (e *EmailService) SendPasswordResetEmail(userEmail, resetToken string) error {
	// Tạo nội dung email
	subject := "Password Reset Request - Job Marketplace"
	body := fmt.Sprintf(`
Xin chào,

Bạn đã yêu cầu đặt lại mật khẩu cho tài khoản Job Marketplace.

Email người dùng: %s
Mã đặt lại mật khẩu: %s

Vui lòng liên hệ admin qua email: %s để được hỗ trợ tạo mật khẩu mới.

Mã này sẽ hết hạn sau 24 giờ.

Nếu bạn không yêu cầu đặt lại mật khẩu, vui lòng bỏ qua email này.

Trân trọng,
Job Marketplace Team
`, userEmail, resetToken, e.AdminEmail)

	message := fmt.Sprintf("Subject: %s\r\n\r\n%s", subject, body)

	// Gửi email cho admin
	auth := smtp.PlainAuth("", e.SenderEmail, e.SenderPass, e.SMTPHost)
	
	err := smtp.SendMail(
		e.SMTPHost+":"+e.SMTPPort,
		auth,
		e.SenderEmail,
		[]string{e.AdminEmail},
		[]byte(message),
	)

	if err != nil {
		fmt.Printf("Error sending email: %v\n", err)
		return err
	}

	fmt.Printf("Password reset email sent to admin for user: %s\n", userEmail)
	return nil
}

func (e *EmailService) SendPasswordResetNotification(userEmail, resetToken string) error {
	// Gửi thông báo cho user
	subject := "Password Reset Request Received - Job Marketplace"
	body := fmt.Sprintf(`
Xin chào,

Chúng tôi đã nhận được yêu cầu đặt lại mật khẩu của bạn.

Admin sẽ liên hệ với bạn qua email để hỗ trợ tạo mật khẩu mới trong thời gian sớm nhất.

Mã yêu cầu: %s

Nếu bạn không thực hiện yêu cầu này, vui lòng liên hệ ngay với chúng tôi.

Trân trọng,
Job Marketplace Team
`, resetToken)

	message := fmt.Sprintf("Subject: %s\r\n\r\n%s", subject, body)

	auth := smtp.PlainAuth("", e.SenderEmail, e.SenderPass, e.SMTPHost)
	
	err := smtp.SendMail(
		e.SMTPHost+":"+e.SMTPPort,
		auth,
		e.SenderEmail,
		[]string{userEmail},
		[]byte(message),
	)

	return err
}

func GenerateResetToken() (string, error) {
	bytes := make([]byte, 32)
	if _, err := rand.Read(bytes); err != nil {
		return "", err
	}
	return hex.EncodeToString(bytes), nil
}
