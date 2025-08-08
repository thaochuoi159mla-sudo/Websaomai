package model

type Transaction struct {
	ID        uint   `gorm:"primaryKey" json:"id"`
	JobID     uint   `json:"job_id"`
	FromUser  uint   `json:"from_user"`
	ToUser    uint   `json:"to_user"`
	Amount    int    `json:"amount"`
	Status    string `json:"status"`
	CreatedAt string `json:"created_at"`
	Job       Job    `gorm:"foreignKey:JobID"`
	From      User   `gorm:"foreignKey:FromUser"`
	To        User   `gorm:"foreignKey:ToUser"`
}

type Wallet struct {
	UserID  uint  `gorm:"primaryKey"`
	Balance int   `json:"balance"`
	User    *User `gorm:"constraint:OnUpdate:CASCADE,OnDelete:CASCADE;foreignKey:UserID"`
}
