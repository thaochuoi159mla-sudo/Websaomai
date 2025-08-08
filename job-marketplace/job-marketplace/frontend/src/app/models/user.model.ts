export interface User {
  ID: number;
  name: string;
  full_name: string;
  firebase_uid: string;
  email: string;
  role: string;
  wallet?: Wallet;
}

export interface Wallet {
  UserID: number;
  balance: number;
  User?: User;
}

export interface LoginRequest {
  email: string;
}

export interface EmailLoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  firebase_uid: string;
}

export interface UpdateProfileRequest {
  name?: string;
  email?: string;
}

export interface LoginResponse {
  message: string;
  user: User;
  token: string;
}
