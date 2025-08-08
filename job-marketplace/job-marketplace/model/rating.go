package model

type Rating struct {
	ID       uint   `gorm:"primaryKey;autoIncrement"`
	JobID    uint   `json:"job_id"`
	RaterID  uint   `json:"rater_id"`
	TargetID uint   `json:"target_id"`
	Score    int    `json:"score"`
	Comment  string `json:"comment,omitempty"`
	Job      Job    `gorm:"foreignKey:JobID;constraint:OnUpdate:CASCADE,OnDelete:CASCADE;"`
	Rater    User   `gorm:"foreignKey:RaterID"`
	Target   User   `gorm:"foreignKey:TargetID"`
}
