export interface Rating {
  ID: number;
  job_id: number;
  rater_id: number;
  target_id: number;
  score: number;
  comment: string;
  Job?: any;
  Rater?: any;
  Target?: any;
}

export interface CreateRatingRequest {
  job_id: number;
  rating: number;
  comment: string;
}

export interface Report {
  ID: number;
  job_id: number;
  reporter_id: number;
  content: string;
  Job?: any;
  Reporter?: any;
}

export interface CreateReportRequest {
  reported_user_id: number;
  reason: string;
  description: string;
}
