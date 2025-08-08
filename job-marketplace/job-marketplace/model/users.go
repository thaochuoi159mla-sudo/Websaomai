package model

import "time"

type User struct {
	ID          uint      `gorm:"primaryKey"`
	Name        string    `json:"name"`
	FullName    string    `json:"full_name" gorm:"column:name"` // Alias for Name
	FirebaseUID string    `gorm:"type:varchar(100);uniqueIndex" json:"firebase_uid"`
	Email       string    `gorm:"type:varchar(100)" json:"email"`
	Role        string    `gorm:"type:enum('user','admin');default:'user'" json:"role"`
	IsActive    bool      `gorm:"default:true" json:"is_active"`
	CreatedAt   time.Time `json:"created_at"`
	UpdatedAt   time.Time `json:"updated_at"`
	Wallet      *Wallet   `gorm:"foreignKey:UserID;constraint:OnUpdate:CASCADE,OnDelete:CASCADE;" json:"wallet,omitempty"`
}
