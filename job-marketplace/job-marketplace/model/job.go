package model

import (
	"database/sql/driver"
	"encoding/json"
	"fmt"
)

// StringArray is a custom type for handling string arrays in GORM
type StringArray []string

// Value implements the driver.Valuer interface
func (sa StringArray) Value() (driver.Value, error) {
	if sa == nil {
		return nil, nil
	}
	return json.Marshal(sa)
}

// Scan implements the sql.Scanner interface
func (sa *StringArray) Scan(value interface{}) error {
	if value == nil {
		*sa = nil
		return nil
	}
	
	var bytes []byte
	switch v := value.(type) {
	case []byte:
		bytes = v
	case string:
		bytes = []byte(v)
	default:
		return fmt.Errorf("cannot scan %T into StringArray", value)
	}
	
	return json.Unmarshal(bytes, sa)
}

type Job struct {
	ID           uint        `gorm:"primaryKey"`
	Title        string      `json:"title"`
	Description  string      `json:"description"`
	Location     string      `json:"location"`
	Category     string      `json:"category"`
	Amount       int         `json:"amount"`
	Price        float64     `json:"price" gorm:"column:amount"` // Alias for Amount as float
	Deadline     string      `json:"deadline"`
	Status       string      `json:"status"`
	Priority     string      `json:"priority" gorm:"default:'normal'"`
	CreatorID    uint        `json:"creator_id"`
	DoerID       *uint       `json:"doer_id,omitempty"`
	Images       StringArray `gorm:"type:text" json:"images,omitempty"`
	Requirements StringArray `gorm:"type:text" json:"requirements,omitempty"`
	SkillsRequired StringArray `gorm:"type:text" json:"skills_required,omitempty"`
	Creator      User        `gorm:"foreignKey:CreatorID"`
	Doer         *User       `gorm:"foreignKey:DoerID"`
}
