package middleware

import (
	"context"
	"net/http"
	"strings"

	"firebase.google.com/go/auth"
	"github.com/gin-gonic/gin"
)

var FirebaseAuth *auth.Client

func InitFirebase(client *auth.Client) {
	FirebaseAuth = client
}

func FirebaseAuthMiddleware() gin.HandlerFunc {
	return func(c *gin.Context) {
		authHeader := c.GetHeader("Authorization")
		if authHeader == "" {
			c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{"error": "Missing Authorization header"})
			return
		}
		
		// Lấy token từ header
		idToken := strings.TrimPrefix(authHeader, "Bearer ")
		
		// Nếu đang ở môi trường dev, sử dụng token làm firebase_uid trực tiếp
		if gin.Mode() == gin.DebugMode {
			c.Set("firebase_uid", idToken)
			c.Next()
			return
		}
		
		// Kiểm tra token thật nếu không phải debug
		if FirebaseAuth != nil {
			token, err := FirebaseAuth.VerifyIDToken(context.Background(), idToken)
			if err != nil {
				c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{"error": "Invalid token"})
				return
			}
			c.Set("firebase_uid", token.UID)
		}
		c.Next()
	}
}
