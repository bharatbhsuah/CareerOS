export interface Role {
  id: string;
  name: string;
  code: string;
}

export interface UserProfile {
  headline?: string;
  biography?: string;
  location?: string;
  education_level?: string;
}

export interface User {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  mobile?: string;
  profile_image?: string;
  is_active: boolean;
  email_verified: boolean;
  last_login_at?: string;
  role?: Role | null;
  profile?: UserProfile | null;
}
