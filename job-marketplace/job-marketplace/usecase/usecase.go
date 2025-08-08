package usecase

import (
	"fmt"
	"net/http"
	"strconv"
	"time"

	"job-marketplace/model"
	"job-marketplace/repository"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

// Request structs for authentication
type LoginRequest struct {
	Email string `json:"email" binding:"required"`
}

type EmailLoginRequest struct {
	Email    string `json:"email" binding:"required"`
	Password string `json:"password" binding:"required"`
}

type RegisterRequest struct {
	Name        string `json:"name" binding:"required"`
	Email       string `json:"email" binding:"required"`
	FirebaseUID string `json:"firebase_uid" binding:"required"`
}

type UpdateProfileRequest struct {
	Name  string `json:"name"`
	Email string `json:"email"`
}

type ForgotPasswordRequest struct {
	Email string `json:"email" binding:"required"`
}

type ResetPasswordRequest struct {
	Token       string `json:"token" binding:"required"`
	NewPassword string `json:"new_password" binding:"required"`
}

type GoogleAuthRequest struct {
	Email    string `json:"email" binding:"required"`
	Name     string `json:"name" binding:"required"`
	GoogleID string `json:"google_id" binding:"required"`
}

type Usecases struct {
	repo         *repository.Repositories
	emailService *EmailService
}

func NewUsecases(r *repository.Repositories) *Usecases {
	return &Usecases{
		repo:         r,
		emailService: NewEmailService(),
	}
}

// CreateJob godoc
// @Summary Tạo job mới
// @Tags jobs
// @Accept json
// @Produce json
// @Param job body model.Job true "Job info"
// @Success 201 {object} model.Job
// @Router /jobs [post]
func (u *Usecases) CreateJob(c *gin.Context) {
	var job model.Job
	if err := c.ShouldBindJSON(&job); err != nil || job.Amount > 100000 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid input or amount > 100k"})
		return
	}
	firebaseUID := c.GetString("firebase_uid")
	u.repo.DB.First(&job.Creator, "firebase_uid = ?", firebaseUID)
	job.CreatorID = job.Creator.ID
	job.Status = "open"
	u.repo.DB.Create(&job)
	c.JSON(http.StatusCreated, job)
}

// GetMyJobs godoc
// @Summary Lấy danh sách job của tôi
// @Tags jobs
// @Produce json
// @Success 200 {array} model.Job
// @Router /jobs/mine [get]
func (u *Usecases) GetMyJobs(c *gin.Context) {
	firebaseUID := c.GetString("firebase_uid")
	var user model.User
	u.repo.DB.First(&user, "firebase_uid = ?", firebaseUID)
	var jobs []model.Job
	u.repo.DB.Where("creator_id = ?", user.ID).Find(&jobs)
	c.JSON(http.StatusOK, jobs)
}

// GetAvailableJobs godoc
// @Summary Lấy danh sách job có thể nhận
// @Tags jobs
// @Produce json
// @Success 200 {array} model.Job
// @Router /jobs/available [get]
func (u *Usecases) GetAvailableJobs(c *gin.Context) {
	var jobs []model.Job
	u.repo.DB.Where("doer_id IS NULL AND status = ?", "open").Find(&jobs)
	c.JSON(http.StatusOK, jobs)
}

// AcceptJob godoc
// @Summary Nhận job
// @Tags jobs
// @Produce json
// @Param id path int true "Job ID"
// @Success 200 {object} model.Job
// @Router /jobs/{id}/accept [post]
func (u *Usecases) AcceptJob(c *gin.Context) {
	id, err := strconv.Atoi(c.Param("id"))
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid job ID"})
		return
	}

	var job model.Job
	if err := u.repo.DB.First(&job, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Job not found"})
		return
	}

	// Kiểm tra job đã được nhận hay chưa
	if job.DoerID != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Job already accepted by another user"})
		return
	}

	// Kiểm tra trạng thái job
	if job.Status != "open" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Job is not available for acceptance"})
		return
	}

	// Lấy thông tin user hiện tại
	firebaseUID := c.GetString("firebase_uid")
	if firebaseUID == "" {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "User not authenticated"})
		return
	}

	var user model.User
	if err := u.repo.DB.First(&user, "firebase_uid = ?", firebaseUID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "User not found"})
		return
	}

	// Kiểm tra user không thể nhận job của chính mình
	if job.CreatorID == user.ID {
		c.JSON(http.StatusBadRequest, gin.H{"error": "You cannot accept your own job"})
		return
	}

	// Cập nhật job
	job.DoerID = &user.ID
	job.Status = "in_progress"

	if err := u.repo.DB.Save(&job).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to accept job"})
		return
	}

	// Load thông tin creator và doer để trả về
	u.repo.DB.Preload("Creator").Preload("Doer").First(&job, job.ID)

	c.JSON(http.StatusOK, gin.H{
		"message": "Job accepted successfully",
		"job":     job,
	})
}

// MarkJobCompletedByDoer godoc
// @Summary Đánh dấu job đã hoàn thành bởi doer
// @Tags jobs
// @Produce json
// @Param id path int true "Job ID"
// @Success 200 {object} model.Job
// @Router /jobs/{id}/complete-by-doer [post]
func (u *Usecases) MarkJobCompletedByDoer(c *gin.Context) {
	id, _ := strconv.Atoi(c.Param("id"))
	var job model.Job
	u.repo.DB.First(&job, id)
	job.Status = "pending_confirmation"
	u.repo.DB.Save(&job)
	c.JSON(http.StatusOK, job)
}

// GetCreatedJobs godoc
// @Summary Lấy danh sách job đã tạo
// @Tags jobs
// @Produce json
// @Success 200 {array} model.Job
// @Router /jobs/created [get]
func (u *Usecases) GetCreatedJobs(c *gin.Context) {
	u.GetMyJobs(c)
}

// GetReceivedJobs godoc
// @Summary Lấy danh sách job đã nhận
// @Tags jobs
// @Produce json
// @Success 200 {array} model.Job
// @Router /jobs/received [get]
func (u *Usecases) GetReceivedJobs(c *gin.Context) {
	firebaseUID := c.GetString("firebase_uid")
	var user model.User
	u.repo.DB.First(&user, "firebase_uid = ?", firebaseUID)
	var jobs []model.Job
	u.repo.DB.Where("doer_id = ?", user.ID).Find(&jobs)
	c.JSON(http.StatusOK, jobs)
}

// UpdateJobStatus godoc
// @Summary Cập nhật trạng thái job
// @Tags jobs
// @Accept json
// @Produce json
// @Param id path int true "Job ID"
// @Param status body string true "Trạng thái mới"
// @Success 200 {object} model.Job
// @Router /jobs/{id}/status [patch]
func (u *Usecases) UpdateJobStatus(c *gin.Context) {
	id, _ := strconv.Atoi(c.Param("id"))
	var body struct {
		Status string `json:"status"`
	}
	c.BindJSON(&body)
	var job model.Job
	u.repo.DB.First(&job, id)
	job.Status = body.Status
	u.repo.DB.Save(&job)
	c.JSON(http.StatusOK, job)
}

// InitiateHold godoc
// @Summary Khởi tạo giữ tiền trong ví
// @Tags wallet
// @Accept json
// @Produce json
// @Param hold body model.Transaction true "Hold info"
// @Success 200 {object} model.Transaction
// @Router /wallet/initiate-hold [post]
func (u *Usecases) InitiateHold(c *gin.Context) {
	var body struct {
		JobID uint `json:"job_id"`
	}
	c.BindJSON(&body)
	var job model.Job
	u.repo.DB.First(&job, body.JobID)
	tx := model.Transaction{
		JobID: job.ID, FromUser: job.CreatorID, ToUser: *job.DoerID, Amount: job.Amount,
		Status: "on_hold", CreatedAt: "now"}
	u.repo.DB.Create(&tx)
	c.JSON(http.StatusOK, tx)
}

// ConfirmJobDone godoc
// @Summary Xác nhận job đã hoàn thành
// @Tags jobs
// @Produce json
// @Param id path int true "Job ID"
// @Success 200 {object} model.Job
// @Router /jobs/{id}/confirm-done [post]
func (u *Usecases) ConfirmJobDone(c *gin.Context) {
	id, err := strconv.Atoi(c.Param("id"))
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid job ID"})
		return
	}

	var job model.Job
	if err := u.repo.DB.First(&job, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Job not found"})
		return
	}

	// Kiểm tra job có doer không
	if job.DoerID == nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Job has no doer assigned"})
		return
	}

	// Kiểm tra trạng thái job
	if job.Status != "pending_confirmation" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Job is not ready for confirmation"})
		return
	}

	// Kiểm tra quyền confirm (chỉ creator mới được confirm)
	firebaseUID := c.GetString("firebase_uid")
	var currentUser model.User
	if err := u.repo.DB.First(&currentUser, "firebase_uid = ?", firebaseUID).Error; err != nil {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "User not found"})
		return
	}

	if job.CreatorID != currentUser.ID {
		c.JSON(http.StatusForbidden, gin.H{"error": "Only job creator can confirm completion"})
		return
	}

	// Cập nhật trạng thái job
	job.Status = "completed"
	if err := u.repo.DB.Save(&job).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update job status"})
		return
	}

	// Cập nhật ví và transaction
	// Lấy wallet của creator
	var creatorWallet model.Wallet
	if err := u.repo.DB.First(&creatorWallet, "user_id = ?", job.CreatorID).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Creator wallet not found"})
		return
	}

	// Kiểm tra balance đủ không
	if creatorWallet.Balance < job.Amount {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Insufficient balance"})
		return
	}

	// Trừ tiền từ creator
	creatorWallet.Balance -= job.Amount
	if err := u.repo.DB.Save(&creatorWallet).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update creator wallet"})
		return
	}

	// Cộng tiền cho doer
	if err := u.repo.DB.Model(&model.Wallet{}).Where("user_id = ?", *job.DoerID).
		Update("balance", gorm.Expr("balance + ?", job.Amount)).Error; err != nil {
		// Rollback: cộng lại tiền cho creator
		creatorWallet.Balance += job.Amount
		u.repo.DB.Save(&creatorWallet)
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update doer wallet"})
		return
	}

	// Cập nhật transaction status
	u.repo.DB.Model(&model.Transaction{}).
		Where("job_id = ?", job.ID).Update("status", "completed")

	// Load thông tin đầy đủ để trả về
	u.repo.DB.Preload("Creator").Preload("Doer").First(&job, job.ID)

	c.JSON(http.StatusOK, gin.H{
		"message": "Job confirmed and payment completed successfully",
		"job":     job,
	})
}

// GetWalletInfo godoc
// @Summary Lấy thông tin ví của tôi
// @Tags wallet
// @Produce json
// @Success 200 {object} model.Wallet
// @Router /wallet/me [get]
func (u *Usecases) GetWalletInfo(c *gin.Context) {
	firebaseUID := c.GetString("firebase_uid")
	var user model.User
	u.repo.DB.First(&user, "firebase_uid = ?", firebaseUID)
	var wallet model.Wallet
	u.repo.DB.First(&wallet, "user_id = ?", user.ID)
	var txs []model.Transaction
	u.repo.DB.Where("from_user = ? OR to_user = ?", user.ID, user.ID).Find(&txs)
	c.JSON(http.StatusOK, gin.H{"balance": wallet.Balance, "transactions": txs})
}

// CreateRating godoc
// @Summary Tạo đánh giá
// @Tags ratings
// @Accept json
// @Produce json
// @Param rating body model.Rating true "Rating info"
// @Success 201 {object} model.Rating
// @Router /ratings [post]
func (u *Usecases) CreateRating(c *gin.Context) {
	var rating model.Rating
	c.BindJSON(&rating)
	u.repo.DB.Create(&rating)
	c.JSON(http.StatusCreated, rating)
}

// CreateReport godoc
// @Summary Tạo báo cáo
// @Tags reports
// @Accept json
// @Produce json
// @Param report body model.Report true "Report info"
// @Success 201 {object} model.Report
// @Router /reports [post]
func (u *Usecases) CreateReport(c *gin.Context) {
	var report model.Report
	c.BindJSON(&report)
	u.repo.DB.Create(&report)
	c.JSON(http.StatusCreated, report)
}

// GetNotifications godoc
// @Summary Lấy thông báo
// @Tags notifications
// @Produce json
// @Success 200 {array} string
// @Router /notifications [get]
func (u *Usecases) GetNotifications(c *gin.Context) {
	// Dummy response
	c.JSON(http.StatusOK, []string{"Job được nhận", "Job hoàn thành", "Job bị huỷ"})
}

// CreateSampleUser godoc
// @Summary Tạo user mẫu để test
// @Tags Development
// @Produce json
// @Success 201 {object} map[string]interface{} "User mẫu đã được tạo"
// @Router /dev/create-sample-user [post]
func (u *Usecases) CreateSampleUser(c *gin.Context) {
	// Kiểm tra user đã tồn tại chưa
	var existingUser model.User
	if err := u.repo.DB.First(&existingUser, "firebase_uid = ?", "test123").Error; err == nil {
		c.JSON(http.StatusOK, gin.H{
			"message": "Sample user already exists",
			"user":    existingUser,
		})
		return
	}

	// Tạo user mẫu
	user := model.User{
		Name:        "Test User",
		Email:       "test@example.com",
		FirebaseUID: "test123",
		Role:        "user",
	}

	if err := u.repo.DB.Create(&user).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create sample user"})
		return
	}

	// Tạo wallet cho user mẫu
	wallet := model.Wallet{
		UserID:  user.ID,
		Balance: 100000, // Cho 100k để test
	}
	u.repo.DB.Create(&wallet)

	// Load wallet vào user
	u.repo.DB.Preload("Wallet").First(&user, user.ID)

	c.JSON(http.StatusCreated, gin.H{
		"message": "Sample user created successfully",
		"user":    user,
		"note":    "You can now login with firebase_uid: test123",
	})
}

// AddBalance godoc
// @Summary Thêm tiền vào ví user
// @Tags Development
// @Accept json
// @Produce json
// @Param body body map[string]interface{} true "Firebase UID và amount"
// @Success 200 {object} map[string]interface{} "Balance đã được cập nhật"
// @Router /dev/add-balance [post]
func (u *Usecases) AddBalance(c *gin.Context) {
	var req struct {
		FirebaseUID string  `json:"firebase_uid"`
		Amount      float64 `json:"amount"`
	}

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid input"})
		return
	}

	// Tìm user
	var user model.User
	if err := u.repo.DB.First(&user, "firebase_uid = ?", req.FirebaseUID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "User not found"})
		return
	}

	// Cập nhật balance
	if err := u.repo.DB.Model(&model.Wallet{}).Where("user_id = ?", user.ID).
		Update("balance", req.Amount).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update balance"})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message":      "Balance updated successfully",
		"firebase_uid": req.FirebaseUID,
		"new_balance":  req.Amount,
	})
}

// Login godoc
// @Summary Đăng nhập với email
// @Description Đăng nhập người dùng bằng email. API này không cần Authorization header.
// @Tags Authentication
// @Accept json
// @Produce json
// @Param login body LoginRequest true "Thông tin đăng nhập"
// @Success 200 {object} map[string]interface{} "Login thành công"
// @Failure 400 {object} map[string]interface{} "Dữ liệu đầu vào không hợp lệ"
// @Failure 404 {object} map[string]interface{} "Không tìm thấy user"
// @Router /auth/login [post]
func (u *Usecases) Login(c *gin.Context) {
	var req LoginRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		// Debug: In ra lỗi chi tiết
		c.JSON(http.StatusBadRequest, gin.H{
			"error":           "Invalid input",
			"details":         err.Error(),
			"expected_format": "{'email': 'user@example.com'}",
		})
		return
	}

	var user model.User
	if err := u.repo.DB.Preload("Wallet").First(&user, "email = ?", req.Email).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "User not found"})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Login successful",
		"user":    user,
		"token":   user.FirebaseUID, // Trả về firebase_uid làm token
	})
}

// EmailLogin godoc
// @Summary Đăng nhập bằng email và password
// @Description Đăng nhập bằng email và password, trả về thông tin user và token
// @Tags Authentication
// @Accept json
// @Produce json
// @Param login body EmailLoginRequest true "Thông tin đăng nhập"
// @Success 200 {object} map[string]interface{} "Đăng nhập thành công"
// @Failure 400 {object} map[string]interface{} "Dữ liệu đầu vào không hợp lệ"
// @Failure 401 {object} map[string]interface{} "Email hoặc password không đúng"
// @Router /auth/email-login [post]
func (u *Usecases) EmailLogin(c *gin.Context) {
	var req EmailLoginRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":           "Invalid input",
			"details":         err.Error(),
			"expected_format": "{'email': 'user@example.com', 'password': 'password123'}",
		})
		return
	}

	// Demo accounts - in production, use proper password hashing
	demoAccounts := map[string]string{
		"admin@jobmarket.com":         "admin123",
		"complete123@example.com":     "complete123",
		"testcomplete789@example.com": "testcomplete789",
		"worker999@example.com":       "worker999",
	}

	// Check demo accounts first
	if firebase_uid, exists := demoAccounts[req.Email]; exists && req.Password == "password123" {
		var user model.User
		if err := u.repo.DB.Preload("Wallet").First(&user, "firebase_uid = ?", firebase_uid).Error; err != nil {
			c.JSON(http.StatusNotFound, gin.H{"error": "Demo user not found in database"})
			return
		}

		c.JSON(http.StatusOK, gin.H{
			"message": "Login successful",
			"user":    user,
			"token":   firebase_uid,
		})
		return
	}

	c.JSON(http.StatusUnauthorized, gin.H{"error": "Invalid email or password"})
}

// Register godoc
// @Summary Đăng ký tài khoản mới
// @Description Tạo tài khoản mới với thông tin cá nhân và Firebase UID. Tự động tạo ví điện tử với số dư ban đầu là 0. API này không cần Authorization header.
// @Tags Authentication
// @Accept json
// @Produce json
// @Param register body RegisterRequest true "Thông tin đăng ký"
// @Success 201 {object} map[string]interface{} "Đăng ký thành công"
// @Failure 400 {object} map[string]interface{} "Dữ liệu đầu vào không hợp lệ"
// @Failure 409 {object} map[string]interface{} "User đã tồn tại"
// @Failure 500 {object} map[string]interface{} "Lỗi server"
// @Router /auth/register [post]
func (u *Usecases) Register(c *gin.Context) {
	var req RegisterRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		// Debug: In ra lỗi chi tiết
		c.JSON(http.StatusBadRequest, gin.H{
			"error":           "Invalid input",
			"details":         err.Error(),
			"expected_format": "{'name': 'Your Name', 'email': 'email@example.com', 'firebase_uid': 'your_firebase_uid'}",
		})
		return
	}

	// Kiểm tra user đã tồn tại chưa
	var existingUser model.User
	if err := u.repo.DB.First(&existingUser, "firebase_uid = ?", req.FirebaseUID).Error; err == nil {
		c.JSON(http.StatusConflict, gin.H{"error": "User already exists"})
		return
	}

	// Tạo user mới
	user := model.User{
		Name:        req.Name,
		Email:       req.Email,
		FirebaseUID: req.FirebaseUID,
		Role:        "user",
	}

	if err := u.repo.DB.Create(&user).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create user"})
		return
	}

	// Tạo wallet cho user mới
	wallet := model.Wallet{
		UserID:  user.ID,
		Balance: 0,
	}
	u.repo.DB.Create(&wallet)

	// Load wallet vào user
	u.repo.DB.Preload("Wallet").First(&user, user.ID)

	c.JSON(http.StatusCreated, gin.H{
		"message": "User registered successfully",
		"user":    user,
		"token":   req.FirebaseUID, // Trả về token để client sử dụng
	})
}

// ForgotPassword godoc
// @Summary Quên mật khẩu
// @Description Gửi yêu cầu đặt lại mật khẩu tới admin
// @Tags Authentication
// @Accept json
// @Produce json
// @Param request body ForgotPasswordRequest true "Email của user"
// @Success 200 {object} map[string]string
// @Failure 400 {object} map[string]string
// @Failure 404 {object} map[string]string
// @Failure 500 {object} map[string]string
// @Router /auth/forgot-password [post]
func (u *Usecases) ForgotPassword(c *gin.Context) {
	var req ForgotPasswordRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request"})
		return
	}

	// Kiểm tra user có tồn tại không
	var user model.User
	if err := u.repo.DB.Where("email = ?", req.Email).First(&user).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "User not found"})
		return
	}

	// Tạo reset token
	resetToken, err := GenerateResetToken()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to generate reset token"})
		return
	}

	// Lưu token vào database
	passwordReset := model.PasswordReset{
		Email:     req.Email,
		Token:     resetToken,
		ExpiresAt: time.Now().Add(24 * time.Hour), // Hết hạn sau 24 giờ
		Used:      false,
	}

	if err := u.repo.DB.Create(&passwordReset).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create reset request"})
		return
	}

	// Gửi email thông báo cho admin
	if err := u.emailService.SendPasswordResetEmail(req.Email, resetToken); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to send email to admin"})
		return
	}

	// Gửi email thông báo cho user
	if err := u.emailService.SendPasswordResetNotification(req.Email, resetToken); err != nil {
		// Log error nhưng không fail request
		fmt.Printf("Failed to send notification to user: %v\n", err)
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Password reset request sent. Admin will contact you soon.",
		"token":   resetToken, // Trả về token để admin có thể sử dụng
	})
}

// ResetPassword godoc
// @Summary Đặt lại mật khẩu
// @Description Admin sử dụng token để đặt lại mật khẩu cho user
// @Tags Authentication
// @Accept json
// @Produce json
// @Param request body ResetPasswordRequest true "Token và mật khẩu mới"
// @Success 200 {object} map[string]string
// @Failure 400 {object} map[string]string
// @Failure 404 {object} map[string]string
// @Failure 500 {object} map[string]string
// @Router /auth/reset-password [post]
func (u *Usecases) ResetPassword(c *gin.Context) {
	var req ResetPasswordRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request"})
		return
	}

	// Tìm token trong database
	var passwordReset model.PasswordReset
	if err := u.repo.DB.Where("token = ? AND used = false AND expires_at > ?", 
		req.Token, time.Now()).First(&passwordReset).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Invalid or expired token"})
		return
	}

	// Tìm user
	var user model.User
	if err := u.repo.DB.Where("email = ?", passwordReset.Email).First(&user).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "User not found"})
		return
	}

	// Đánh dấu token đã được sử dụng
	passwordReset.Used = true
	if err := u.repo.DB.Save(&passwordReset).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update token"})
		return
	}

	// Note: Trong thực tế, bạn sẽ cần hash password và cập nhật trong hệ thống auth (Firebase hoặc local auth)
	// Hiện tại chỉ trả về thông báo thành công
	c.JSON(http.StatusOK, gin.H{
		"message": fmt.Sprintf("Password reset successful for user: %s", user.Email),
		"email":   user.Email,
	})
}

// GoogleAuth godoc
// @Summary Đăng nhập/đăng ký với Google
// @Description Xử lý đăng nhập hoặc đăng ký người dùng thông qua Google OAuth
// @Tags Authentication
// @Accept json
// @Produce json
// @Param request body GoogleAuthRequest true "Thông tin Google user"
// @Success 200 {object} map[string]interface{}
// @Failure 400 {object} map[string]string
// @Failure 500 {object} map[string]string
// @Router /auth/google [post]
func (u *Usecases) GoogleAuth(c *gin.Context) {
	var req GoogleAuthRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request"})
		return
	}

	// Kiểm tra user đã tồn tại chưa
	var existingUser model.User
	err := u.repo.DB.Where("email = ?", req.Email).First(&existingUser).Error
	
	if err == nil {
		// User đã tồn tại, trả về thông tin login
		u.repo.DB.Preload("Wallet").First(&existingUser, existingUser.ID)
		
		c.JSON(http.StatusOK, gin.H{
			"message": "Google login successful",
			"user":    existingUser,
			"token":   req.GoogleID, // Sử dụng Google ID làm token
		})
		return
	}

	// User chưa tồn tại, tạo mới
	newUser := model.User{
		Name:        req.Name,
		Email:       req.Email,
		FirebaseUID: req.GoogleID,
		Role:        "user",
	}

	if err := u.repo.DB.Create(&newUser).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create user"})
		return
	}

	// Tạo wallet cho user mới
	wallet := model.Wallet{
		UserID:  newUser.ID,
		Balance: 0,
	}
	u.repo.DB.Create(&wallet)

	// Load wallet vào user
	u.repo.DB.Preload("Wallet").First(&newUser, newUser.ID)

	c.JSON(http.StatusCreated, gin.H{
		"message": "Google registration successful",
		"user":    newUser,
		"token":   req.GoogleID,
	})
}

// GetCurrentUser godoc
// @Summary Lấy thông tin user hiện tại
// @Description Lấy thông tin chi tiết của user đang đăng nhập, bao gồm thông tin ví điện tử
// @Tags User Management
// @Accept json
// @Produce json
// @Security ApiKeyAuth
// @Success 200 {object} model.User "Thông tin user"
// @Failure 401 {object} map[string]interface{} "Chưa đăng nhập"
// @Failure 404 {object} map[string]interface{} "Không tìm thấy user"
// @Router /user/me [get]
func (u *Usecases) GetCurrentUser(c *gin.Context) {
	firebaseUID := c.GetString("firebase_uid")
	if firebaseUID == "" {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "Unauthorized"})
		return
	}

	var user model.User
	if err := u.repo.DB.Preload("Wallet").First(&user, "firebase_uid = ?", firebaseUID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "User not found"})
		return
	}

	c.JSON(http.StatusOK, user)
}

// UpdateProfile godoc
// @Summary Cập nhật thông tin profile
// @Description Cập nhật tên và email của user đang đăng nhập
// @Tags User Management
// @Accept json
// @Produce json
// @Security ApiKeyAuth
// @Param profile body UpdateProfileRequest true "Thông tin profile cần cập nhật"
// @Success 200 {object} map[string]interface{} "Cập nhật thành công"
// @Failure 400 {object} map[string]interface{} "Dữ liệu không hợp lệ"
// @Failure 401 {object} map[string]interface{} "Chưa đăng nhập"
// @Failure 404 {object} map[string]interface{} "Không tìm thấy user"
// @Failure 500 {object} map[string]interface{} "Lỗi server"
// @Router /user/profile [put]
func (u *Usecases) UpdateProfile(c *gin.Context) {
	firebaseUID := c.GetString("firebase_uid")
	if firebaseUID == "" {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "Unauthorized"})
		return
	}

	var req UpdateProfileRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid input"})
		return
	}

	var user model.User
	if err := u.repo.DB.First(&user, "firebase_uid = ?", firebaseUID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "User not found"})
		return
	}

	// Cập nhật thông tin
	if req.Name != "" {
		user.Name = req.Name
	}
	if req.Email != "" {
		user.Email = req.Email
	}

	if err := u.repo.DB.Save(&user).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update profile"})
		return
	}

	// Load wallet
	u.repo.DB.Preload("Wallet").First(&user, user.ID)

	c.JSON(http.StatusOK, gin.H{
		"message": "Profile updated successfully",
		"user":    user,
	})
}

// GetAllUsers godoc
// @Summary Lấy danh sách tất cả người dùng (Admin)
// @Description Lấy danh sách tất cả người dùng trong hệ thống. Chỉ dành cho admin.
// @Tags Admin
// @Accept json
// @Produce json
// @Security ApiKeyAuth
// @Success 200 {object} map[string]interface{} "Danh sách tất cả người dùng"
// @Failure 401 {object} map[string]interface{} "Chưa đăng nhập"
// @Failure 500 {object} map[string]interface{} "Lỗi server"
// @Router /admin/users [get]
func (u *Usecases) GetAllUsers(c *gin.Context) {
	var users []model.User
	if err := u.repo.DB.Preload("Wallet").Find(&users).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to get users"})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Users retrieved successfully",
		"count":   len(users),
		"users":   users,
	})
}

// @Summary Lấy tất cả công việc (Admin)
// @Description Admin lấy danh sách tất cả công việc trong hệ thống
// @Tags admin
// @Accept json
// @Produce json
// @Security ApiKeyAuth
// @Success 200 {object} map[string]interface{} "Danh sách tất cả công việc"
// @Failure 401 {object} map[string]interface{} "Chưa đăng nhập"
// @Failure 403 {object} map[string]interface{} "Không có quyền admin"
// @Failure 500 {object} map[string]interface{} "Lỗi server"
// @Router /admin/jobs/all [get]
func (u *Usecases) GetAllJobs(c *gin.Context) {
	var jobs []model.Job
	if err := u.repo.DB.Preload("User").Find(&jobs).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to get jobs"})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Jobs retrieved successfully",
		"count":   len(jobs),
		"jobs":    jobs,
	})
}

// @Summary Lấy thông tin chi tiết công việc (Admin)
// @Description Admin lấy thông tin chi tiết của một công việc
// @Tags admin
// @Accept json
// @Produce json
// @Param id path string true "Job ID"
// @Security ApiKeyAuth
// @Success 200 {object} map[string]interface{} "Thông tin công việc"
// @Failure 400 {object} map[string]interface{} "ID không hợp lệ"
// @Failure 401 {object} map[string]interface{} "Chưa đăng nhập"
// @Failure 403 {object} map[string]interface{} "Không có quyền admin"
// @Failure 404 {object} map[string]interface{} "Không tìm thấy công việc"
// @Failure 500 {object} map[string]interface{} "Lỗi server"
// @Router /admin/jobs/{id} [get]
func (u *Usecases) GetJobByID(c *gin.Context) {
	jobID := c.Param("id")
	
	var job model.Job
	if err := u.repo.DB.Preload("User").First(&job, "id = ?", jobID).Error; err != nil {
		if err == gorm.ErrRecordNotFound {
			c.JSON(http.StatusNotFound, gin.H{"error": "Job not found"})
			return
		}
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to get job"})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Job retrieved successfully",
		"job":     job,
	})
}

// @Summary Cập nhật công việc (Admin)
// @Description Admin cập nhật thông tin công việc
// @Tags admin
// @Accept json
// @Produce json
// @Param id path string true "Job ID"
// @Param job body model.Job true "Thông tin công việc cần cập nhật"
// @Security ApiKeyAuth
// @Success 200 {object} map[string]interface{} "Cập nhật thành công"
// @Failure 400 {object} map[string]interface{} "Dữ liệu không hợp lệ"
// @Failure 401 {object} map[string]interface{} "Chưa đăng nhập"
// @Failure 403 {object} map[string]interface{} "Không có quyền admin"
// @Failure 404 {object} map[string]interface{} "Không tìm thấy công việc"
// @Failure 500 {object} map[string]interface{} "Lỗi server"
// @Router /admin/jobs/{id} [put]
func (u *Usecases) UpdateJob(c *gin.Context) {
	jobID := c.Param("id")
	
	var existingJob model.Job
	if err := u.repo.DB.First(&existingJob, "id = ?", jobID).Error; err != nil {
		if err == gorm.ErrRecordNotFound {
			c.JSON(http.StatusNotFound, gin.H{"error": "Job not found"})
			return
		}
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to find job"})
		return
	}

	var updateData model.Job
	if err := c.ShouldBindJSON(&updateData); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request data"})
		return
	}

	// Cập nhật các trường có thể thay đổi
	updates := map[string]interface{}{
		"title":       updateData.Title,
		"description": updateData.Description,
		"location":    updateData.Location,
		"category":    updateData.Category,
		"amount":      updateData.Amount,
		"deadline":    updateData.Deadline,
		"status":      updateData.Status,
	}

	if err := u.repo.DB.Model(&existingJob).Updates(updates).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update job"})
		return
	}

	// Lấy job đã cập nhật
	var updatedJob model.Job
	u.repo.DB.Preload("User").First(&updatedJob, "id = ?", jobID)

	c.JSON(http.StatusOK, gin.H{
		"message": "Job updated successfully",
		"job":     updatedJob,
	})
}

// @Summary Xóa công việc (Admin)
// @Description Admin xóa công việc khỏi hệ thống
// @Tags admin
// @Accept json
// @Produce json
// @Param id path string true "Job ID"
// @Security ApiKeyAuth
// @Success 200 {object} map[string]interface{} "Xóa thành công"
// @Failure 401 {object} map[string]interface{} "Chưa đăng nhập"
// @Failure 403 {object} map[string]interface{} "Không có quyền admin"
// @Failure 404 {object} map[string]interface{} "Không tìm thấy công việc"
// @Failure 500 {object} map[string]interface{} "Lỗi server"
// @Router /admin/jobs/{id} [delete]
func (u *Usecases) DeleteJob(c *gin.Context) {
	jobID := c.Param("id")
	
	var job model.Job
	if err := u.repo.DB.First(&job, "id = ?", jobID).Error; err != nil {
		if err == gorm.ErrRecordNotFound {
			c.JSON(http.StatusNotFound, gin.H{"error": "Job not found"})
			return
		}
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to find job"})
		return
	}

	// Xóa công việc
	if err := u.repo.DB.Delete(&job).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to delete job"})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Job deleted successfully",
		"job_id":  jobID,
	})
}

// Admin Statistics Endpoints

// @Summary Lấy thống kê tổng quan (Admin)
// @Description Lấy thống kê về người dùng, công việc, doanh thu
// @Tags admin
// @Accept json
// @Produce json
// @Security ApiKeyAuth
// @Success 200 {object} map[string]interface{} "Thống kê thành công"
// @Failure 401 {object} map[string]interface{} "Chưa đăng nhập"
// @Failure 403 {object} map[string]interface{} "Không có quyền admin"
// @Failure 500 {object} map[string]interface{} "Lỗi server"
// @Router /admin/stats [get]
func (u *Usecases) GetAdminStats(c *gin.Context) {
	var totalUsers int64
	var totalJobs int64
	var completedJobs int64
	var totalRevenue float64

	// Đếm tổng số người dùng
	if err := u.repo.DB.Model(&model.User{}).Count(&totalUsers).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to count users"})
		return
	}

	// Đếm tổng số công việc
	if err := u.repo.DB.Model(&model.Job{}).Count(&totalJobs).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to count jobs"})
		return
	}

	// Đếm công việc hoàn thành
	if err := u.repo.DB.Model(&model.Job{}).Where("status = ?", "completed").Count(&completedJobs).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to count completed jobs"})
		return
	}

	// Tính tổng doanh thu từ các công việc hoàn thành
	if err := u.repo.DB.Model(&model.Job{}).Where("status = ?", "completed").Select("COALESCE(SUM(price), 0)").Scan(&totalRevenue).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to calculate revenue"})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"totalUsers":     totalUsers,
		"totalJobs":      totalJobs,
		"completedJobs":  completedJobs,
		"totalRevenue":   totalRevenue,
	})
}

// @Summary Quản lý trạng thái người dùng (Admin)
// @Description Admin bật/tắt trạng thái hoạt động của người dùng
// @Tags admin
// @Accept json
// @Produce json
// @Param id path string true "User ID"
// @Security ApiKeyAuth
// @Success 200 {object} map[string]interface{} "Cập nhật thành công"
// @Failure 401 {object} map[string]interface{} "Chưa đăng nhập"
// @Failure 403 {object} map[string]interface{} "Không có quyền admin"
// @Failure 404 {object} map[string]interface{} "Không tìm thấy người dùng"
// @Failure 500 {object} map[string]interface{} "Lỗi server"
// @Router /admin/users/{id}/toggle-status [patch]
func (u *Usecases) ToggleUserStatus(c *gin.Context) {
	userID := c.Param("id")
	
	var user model.User
	if err := u.repo.DB.First(&user, "id = ?", userID).Error; err != nil {
		if err == gorm.ErrRecordNotFound {
			c.JSON(http.StatusNotFound, gin.H{"error": "User not found"})
			return
		}
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to find user"})
		return
	}

	// Toggle trạng thái
	user.IsActive = !user.IsActive

	if err := u.repo.DB.Save(&user).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update user status"})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "User status updated successfully",
		"user": gin.H{
			"id": user.ID,
			"full_name": user.FullName,
			"email": user.Email,
			"is_active": user.IsActive,
		},
	})
}

// @Summary Xóa người dùng (Admin)
// @Description Admin xóa người dùng khỏi hệ thống
// @Tags admin
// @Accept json
// @Produce json
// @Param id path string true "User ID"
// @Security ApiKeyAuth
// @Success 200 {object} map[string]interface{} "Xóa thành công"
// @Failure 401 {object} map[string]interface{} "Chưa đăng nhập"
// @Failure 403 {object} map[string]interface{} "Không có quyền admin"
// @Failure 404 {object} map[string]interface{} "Không tìm thấy người dùng"
// @Failure 500 {object} map[string]interface{} "Lỗi server"
// @Router /admin/users/{id} [delete]
func (u *Usecases) DeleteUser(c *gin.Context) {
	userID := c.Param("id")
	
	var user model.User
	if err := u.repo.DB.First(&user, "id = ?", userID).Error; err != nil {
		if err == gorm.ErrRecordNotFound {
			c.JSON(http.StatusNotFound, gin.H{"error": "User not found"})
			return
		}
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to find user"})
		return
	}

	// Kiểm tra không được xóa admin
	if user.Role == "admin" {
		c.JSON(http.StatusForbidden, gin.H{"error": "Cannot delete admin user"})
		return
	}

	// Xóa người dùng (soft delete hoặc hard delete tùy thiết kế)
	if err := u.repo.DB.Delete(&user).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to delete user"})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "User deleted successfully",
		"user_id": userID,
	})
}

// @Summary Tạo công việc mới (Admin)
// @Description Admin tạo công việc mới trong hệ thống
// @Tags admin
// @Accept json
// @Produce json
// @Param job body map[string]interface{} true "Thông tin công việc"
// @Security ApiKeyAuth
// @Success 201 {object} map[string]interface{} "Tạo thành công"
// @Failure 400 {object} map[string]interface{} "Dữ liệu không hợp lệ"
// @Failure 401 {object} map[string]interface{} "Chưa đăng nhập"
// @Failure 403 {object} map[string]interface{} "Không có quyền admin"
// @Failure 500 {object} map[string]interface{} "Lỗi server"
// @Router /admin/jobs [post]
func (u *Usecases) CreateAdminJob(c *gin.Context) {
	userID, exists := c.Get("user_id")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "User not found in context"})
		return
	}

	var req struct {
		Title        string    `json:"title" binding:"required"`
		Description  string    `json:"description" binding:"required"`
		Category     string    `json:"category"`
		Price        float64   `json:"price" binding:"required,min=0"`
		Deadline     *time.Time `json:"deadline"`
		Requirements string    `json:"requirements"`
		Status       string    `json:"status"`
		Priority     string    `json:"priority"`
	}

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// Thiết lập giá trị mặc định
	if req.Status == "" {
		req.Status = "pending"
	}
	if req.Priority == "" {
		req.Priority = "normal"
	}

	job := model.Job{
		Title:        req.Title,
		Description:  req.Description,
		Category:     req.Category,
		Price:        req.Price,
		Requirements: model.StringArray{req.Requirements}, // Convert string to StringArray
		Status:       req.Status,
		Priority:     req.Priority,
		CreatorID:    userID.(uint),
	}

	// Handle deadline
	if req.Deadline != nil {
		job.Deadline = req.Deadline.Format("2006-01-02 15:04:05")
	}

	if err := u.repo.DB.Create(&job).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create job"})
		return
	}

	// Lấy thông tin job vừa tạo với creator
	var createdJob model.Job
	if err := u.repo.DB.Preload("Creator").First(&createdJob, job.ID).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch created job"})
		return
	}

	c.JSON(http.StatusCreated, gin.H{
		"message": "Job created successfully",
		"job":     createdJob,
	})
}
