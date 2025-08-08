package repository

import (
	"log"
	"time"

	"gorm.io/driver/mysql"
	"gorm.io/gorm"
)

func InitDB() *gorm.DB {
	// MySQL connection string
	dsn := "root:my-secret-pw@tcp(127.0.0.1:3306)/job_marketplace?charset=utf8mb4&parseTime=True&loc=Local"

	log.Println("🔗 Connecting to MySQL database...")

	// Retry connection with timeout
	var db *gorm.DB
	var err error

	for i := 0; i < 5; i++ {
		db, err = gorm.Open(mysql.Open(dsn), &gorm.Config{})
		if err == nil {
			log.Println("✅ Connected to MySQL database successfully!")
			break
		}
		log.Printf("⚠️  Connection attempt %d failed: %v", i+1, err)
		time.Sleep(2 * time.Second)
	}

	if err != nil {
		log.Println("❌ Failed to connect to MySQL after 5 attempts")
		log.Println("💡 Make sure MySQL is running: docker run --name job-marketplace-mysql -e MYSQL_ROOT_PASSWORD=my-secret-pw -e MYSQL_DATABASE=job_marketplace -p 3306:3306 -d mysql:8.0")
		panic("failed to connect database: " + err.Error())
	}

	return db
}

// Test database connection
func TestConnection(db *gorm.DB) error {
	sqlDB, err := db.DB()
	if err != nil {
		return err
	}
	return sqlDB.Ping()
}
