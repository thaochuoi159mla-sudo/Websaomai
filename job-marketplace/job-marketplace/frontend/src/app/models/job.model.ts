export interface Job {
  ID: number;
  title: string;
  description: string;
  location: string;
  category: string;
  amount: number;
  deadline: string;
  status: JobStatus;
  creator_id: number;
  doer_id?: number;
  images?: string[]; // Array of image URLs
  Creator?: any;
  Doer?: any;
}

export type JobStatus = 'open' | 'in_progress' | 'pending_confirmation' | 'completed' | 'cancelled' | 'archived';

export interface CreateJobRequest {
  title: string;
  description: string;
  location: string;
  category: string;
  amount: number;
  deadline: string;
  requirements?: string[];
  skills_required?: string[];
  images?: string[]; // Array of base64 image data or URLs
}
export interface JobResponse {
  message: string;
  job: Job;
}
