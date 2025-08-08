package api

import (
	"job-marketplace/usecase"

	"github.com/gin-gonic/gin"
)

// SetupRoutes đăng ký các route không cần authentication
func SetupRoutes(r *gin.Engine, uc *usecase.Usecases) {
	// Authentication routes (không cần middleware)
	auth := r.Group("/auth")
	{
		auth.POST("/login", uc.Login)
		auth.POST("/email-login", uc.EmailLogin)
		auth.POST("/register", uc.Register)
		auth.POST("/forgot-password", uc.ForgotPassword)
		auth.POST("/reset-password", uc.ResetPassword)
		auth.POST("/google", uc.GoogleAuth)
	}

	// Development routes (để test)
	dev := r.Group("/dev")
	{
		dev.POST("/create-sample-user", uc.CreateSampleUser)
		dev.POST("/add-balance", uc.AddBalance)
		dev.GET("/test", func(c *gin.Context) {
			c.JSON(200, gin.H{"message": "API working fine"})
		})
	}
}
