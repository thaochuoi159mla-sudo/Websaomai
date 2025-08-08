package model

type Report struct {
	ID         uint   `gorm:"primaryKey;autoIncrement"`
	JobID      uint   `json:"job_id"`
	ReporterID uint   `json:"reporter_id"`
	Content    string `json:"content"`
	Job        Job    `gorm:"foreignKey:JobID;constraint:OnUpdate:CASCADE,OnDelete:CASCADE;"`
	Reporter   User   `gorm:"foreignKey:ReporterID"`
}
