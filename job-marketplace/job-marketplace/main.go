package main

import (
	"fmt"
	"job-marketplace/api"
	_ "job-marketplace/docs" // Swagger docs
	"job-marketplace/middleware"
	"job-marketplace/model"
	"job-marketplace/repository"
	"job-marketplace/usecase"
	"net/http"
	"os"

	// "strings"

	"github.com/gin-gonic/gin"
	swaggerFiles "github.com/swaggo/files"
	ginSwagger "github.com/swaggo/gin-swagger"
	"gorm.io/gorm"
)

// @title Job Marketplace API
// @version 1.0
// @description API cho ứng dụng Job Marketplace - nền tảng kết nối người tìm việc và người thuê
// @termsOfService http://swagger.io/terms/

// @contact.name API Support
// @contact.url http://www.swagger.io/support
// @contact.email support@swagger.io

// @license.name Apache 2.0
// @license.url http://www.apache.org/licenses/LICENSE-2.0.html

// @host localhost:3000
// @BasePath /

// @securityDefinitions.apikey ApiKeyAuth
// @in header
// @name Authorization
// @description Nhập Bearer token (Firebase UID) để xác thực. Ví dụ: Bearer your_firebase_uid

func createDemoUsersIfNotExist(db *gorm.DB) {
	// Kiểm tra xem đã có demo users chưa
	var userCount int64
	db.Model(&model.User{}).Count(&userCount)
	
	if userCount > 0 {
		fmt.Println("🔹 Demo users đã tồn tại, bỏ qua việc tạo mới")
		return
	}
	
	fmt.Println("🚀 Tạo demo users...")
	
	// Tạo demo users
	users := []model.User{
		{
			Name:        "Admin User",
			Email:       "admin@jobmarket.com",
			FirebaseUID: "admin123",
			Role:        "admin",
			IsActive:    true,
		},
		{
			Name:        "Complete User 123",
			Email:       "complete123@example.com",
			FirebaseUID: "complete123",
			Role:        "user",
			IsActive:    true,
		},
		{
			Name:        "Test Complete 789",
			Email:       "testcomplete789@example.com",
			FirebaseUID: "testcomplete789",
			Role:        "user",
			IsActive:    true,
		},
		{
			Name:        "Worker 999",
			Email:       "worker999@example.com",
			FirebaseUID: "worker999",
			Role:        "user",
			IsActive:    true,
		},
	}

	for _, user := range users {
		if err := db.Create(&user).Error; err != nil {
			fmt.Printf("❌ Lỗi tạo user %s: %v\n", user.Email, err)
			continue
		}

		// Tạo ví điện tử cho user
		wallet := model.Wallet{
			UserID:  user.ID,
			Balance: 1000.0,
		}
		if err := db.Create(&wallet).Error; err != nil {
			fmt.Printf("❌ Lỗi tạo ví cho user %s: %v\n", user.Email, err)
		}

		fmt.Printf("✅ Đã tạo user: %s\n", user.Email)
	}
	
	fmt.Println("🎉 Demo users được tạo thành công!")
	fmt.Println("📧 Có thể đăng nhập với:")
	fmt.Println("   • admin@jobmarket.com / password123 (ADMIN)")
	fmt.Println("   • complete123@example.com / password123")
	fmt.Println("   • testcomplete789@example.com / password123")
	fmt.Println("   • worker999@example.com / password123")
}

func createDemoJobsIfNotExist(db *gorm.DB) {
	// Kiểm tra xem đã có demo jobs chưa
	var jobCount int64
	db.Model(&model.Job{}).Count(&jobCount)
	
	if jobCount > 0 {
		fmt.Println("🔹 Demo jobs đã tồn tại, bỏ qua việc tạo mới")
		return
	}
	
	fmt.Println("🚀 Tạo demo jobs...")
	
	// Lấy user ID đầu tiên để làm employer
	var firstUser model.User
	if err := db.First(&firstUser).Error; err != nil {
		fmt.Println("❌ Không tìm thấy user để tạo demo jobs")
		return
	}
	
	// Tạo demo jobs
	jobs := []model.Job{
		{
			Title:       "Thiết kế Logo và Branding",
			Description: "Cần thiết kế logo chuyên nghiệp cho startup công nghệ, bao gồm logo, business card, letterhead",
			Category:    "Design",
			Location:    "Remote",
			Amount:      350,
			Status:      "open",
			CreatorID:   firstUser.ID,
		},
		{
			Title:       "Phát triển Website E-commerce",
			Description: "Xây dựng website bán hàng online với ReactJS, NodeJS, thanh toán online, quản lý inventory",
			Category:    "Development",
			Location:    "Ho Chi Minh City",
			Amount:      1500,
			Status:      "open",
			CreatorID:   firstUser.ID,
		},
		{
			Title:       "Viết Content Blog SEO",
			Description: "Viết 20 bài blog về technology trends, mỗi bài 1200-1500 từ, SEO optimized, research kỹ",
			Category:    "Writing",
			Location:    "Remote",
			Amount:      600,
			Status:      "open",
			CreatorID:   firstUser.ID,
		},
		{
			Title:       "Video Marketing Campaign",
			Description: "Sản xuất 5 video quảng cáo sản phẩm, thời lượng 30-60s mỗi video, chỉnh sửa chuyên nghiệp",
			Category:    "Video",
			Location:    "Hanoi",
			Amount:      800,
			Status:      "open",
			CreatorID:   firstUser.ID,
		},
		{
			Title:       "Digital Marketing Strategy",
			Description: "Lập kế hoạch marketing tổng thể, chạy ads Facebook/Google, phân tích ROI, báo cáo hàng tuần",
			Category:    "Marketing",
			Location:    "Remote",
			Amount:      1200,
			Status:      "open",
			CreatorID:   firstUser.ID,
		},
		{
			Title:       "Mobile App Development",
			Description: "Phát triển ứng dụng mobile cross-platform với Flutter, tích hợp API backend, UI/UX modern",
			Category:    "Development",
			Location:    "Remote",
			Amount:      2000,
			Status:      "open",
			CreatorID:   firstUser.ID,
		},
		{
			Title:       "Data Analysis & Visualization",
			Description: "Phân tích dữ liệu bán hàng, tạo dashboard với Power BI, báo cáo insights và recommendations",
			Category:    "Data",
			Location:    "Remote",
			Amount:      900,
			Status:      "open",
			CreatorID:   firstUser.ID,
		},
	}
	
	for _, job := range jobs {
		if err := db.Create(&job).Error; err != nil {
			fmt.Printf("❌ Lỗi tạo job %s: %v\n", job.Title, err)
			continue
		}
		fmt.Printf("✅ Đã tạo job: %s\n", job.Title)
	}
	
	fmt.Println("🎉 Demo jobs được tạo thành công!")
}

func createDemoTransactionsIfNotExist(db *gorm.DB) {
	var count int64
	db.Model(&model.Transaction{}).Count(&count)

	if count > 0 {
		fmt.Println("Demo transactions already exist, skipping...")
		return
	}

	// Lấy một số users và jobs để tạo transactions
	var users []model.User
	var jobs []model.Job
	db.Limit(5).Find(&users)
	db.Limit(3).Find(&jobs)
	
	if len(users) < 2 || len(jobs) < 1 {
		fmt.Println("Not enough users or jobs to create demo transactions")
		return
	}

	// Tạo demo transactions
	transactions := []model.Transaction{
		{
			JobID:    jobs[0].ID,
			FromUser: users[0].ID,
			ToUser:   users[1].ID,
			Amount:   500,
			Status:   "completed",
		},
		{
			JobID:    jobs[1].ID,
			FromUser: users[1].ID,
			ToUser:   users[2].ID,
			Amount:   1200,
			Status:   "completed",
		},
		{
			JobID:    jobs[2].ID,
			FromUser: users[2].ID,
			ToUser:   users[0].ID,
			Amount:   800,
			Status:   "pending",
		},
		{
			JobID:    jobs[0].ID,
			FromUser: users[3].ID,
			ToUser:   users[1].ID,
			Amount:   300,
			Status:   "completed",
		},
		{
			JobID:    jobs[1].ID,
			FromUser: users[0].ID,
			ToUser:   users[3].ID,
			Amount:   2000,
			Status:   "processing",
		},
	}

	for _, transaction := range transactions {
		if err := db.Create(&transaction).Error; err != nil {
			fmt.Printf("Error creating demo transaction: %v\n", err)
		}
	}

	fmt.Printf("✅ Created %d demo transactions\n", len(transactions))
}

func main() {
	r := gin.Default()

	// Add CORS middleware
	r.Use(func(c *gin.Context) {
		c.Header("Access-Control-Allow-Origin", "*")
		c.Header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS, PATCH")
		c.Header("Access-Control-Allow-Headers", "Content-Type, Authorization")

		if c.Request.Method == "OPTIONS" {
			c.AbortWithStatus(204)
			return
		}

		c.Next()
	})

	r.GET("/ping", func(c *gin.Context) {
		c.JSON(http.StatusOK, gin.H{
			"message": "pong",
		})
	})

	db := repository.InitDB()
	// Tự động migrate tất cả các model
	db.AutoMigrate(
		&model.User{},
		&model.Job{},
		&model.Wallet{},
		&model.Transaction{},
		&model.Report{},
		&model.Rating{},
		&model.PasswordReset{},
	)
	fmt.Println("✅ Database tables migrated!")

	// Tạo demo users nếu chưa có
	createDemoUsersIfNotExist(db)
	
	// Tạo demo jobs nếu chưa có
	createDemoJobsIfNotExist(db)
	
	// Tạo demo transactions nếu chưa có
	createDemoTransactionsIfNotExist(db)

	repo := repository.NewRepositories(db)
	uc := usecase.NewUsecases(repo)

	// Setup routes (auth routes sẽ không có middleware)
	api.SetupRoutes(r, uc)

	// Áp dụng middleware cho các routes cần authentication
	protected := r.Group("/")
	protected.Use(middleware.FirebaseAuthMiddleware())
	{
		// Jobs routes
		jobs := protected.Group("/jobs")
		{
			jobs.POST("", uc.CreateJob)
			jobs.GET("/mine", uc.GetMyJobs)
			jobs.GET("/available", uc.GetAvailableJobs)
			jobs.GET("/all", uc.GetAllJobs) // Admin route
			jobs.GET("/:id", uc.GetJobByID)
			jobs.PUT("/:id", uc.UpdateJob) // Admin route
			jobs.DELETE("/:id", uc.DeleteJob) // Admin route
			jobs.POST("/:id/accept", uc.AcceptJob)
			jobs.POST("/:id/complete-by-doer", uc.MarkJobCompletedByDoer)
			jobs.GET("/created", uc.GetCreatedJobs)
			jobs.GET("/received", uc.GetReceivedJobs)
			jobs.PATCH("/:id/status", uc.UpdateJobStatus)
			jobs.POST("/:id/confirm-done", uc.ConfirmJobDone)
		}

		// Wallet routes
		wallet := protected.Group("/wallet")
		{
			wallet.POST("/initiate-hold", uc.InitiateHold)
			wallet.GET("/me", uc.GetWalletInfo)
		}

		// User routes
		user := protected.Group("/user")
		{
			user.GET("/me", uc.GetCurrentUser)
			user.PUT("/profile", uc.UpdateProfile)
		}

		protected.POST("/ratings", uc.CreateRating)
		protected.POST("/reports", uc.CreateReport)
		protected.GET("/notifications", uc.GetNotifications)

		// Admin routes
		admin := protected.Group("/admin")
		admin.Use(middleware.AdminMiddleware(repo.DB)) // Apply admin middleware
		{
			// Statistics
			admin.GET("/stats", uc.GetAdminStats)
			
			// User Management
			admin.GET("/users", uc.GetAllUsers)
			admin.PATCH("/users/:id/toggle-status", uc.ToggleUserStatus)
			admin.DELETE("/users/:id", uc.DeleteUser)
			
			// Job Management
			admin.GET("/jobs", uc.GetAllJobs)
			admin.POST("/jobs", uc.CreateAdminJob)
			admin.GET("/jobs/:id", uc.GetJobByID)
			admin.PUT("/jobs/:id", uc.UpdateJob)
			admin.DELETE("/jobs/:id", uc.DeleteJob)
		}
	}

	r.GET("/swagger/*any", ginSwagger.WrapHandler(swaggerFiles.Handler))
	
	// Use PORT environment variable or default to 9090
	port := ":9090"
	if portEnv := os.Getenv("PORT"); portEnv != "" {
		port = ":" + portEnv
	}
	
	fmt.Printf("🚀 Server starting on port %s\n", port)
	r.Run(port)
}
