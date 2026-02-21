// User Types
export interface User {
  id: string;
  email: string;
  uri_netid?: string;
  username: string;
  password_hash?: string;
  profile_bio?: string;
  avatar_url?: string;
  created_at: Date;
  updated_at: Date;
}

export interface UserProfile {
  id: string;
  email: string;
  username: string;
  profile_bio?: string;
  avatar_url?: string;
  follower_count: number;
  following_count: number;
  bleat_count: number;
  created_at: Date;
}

export interface UserRequest {
  email: string;
  password: string;
  uri_netid?: string;
  username?: string;
}

export interface UserLoginRequest {
  email: string;
  password: string;
}

// Auth Types
export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: string;
}

export interface JWTPayload {
  userId: string;
  email: string;
  username: string;
  iat?: number;
  exp?: number;
}

// Request/Response Types
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
  timestamp: string;
}

// Error Types
export interface ApiError extends Error {
  statusCode: number;
  isOperational: boolean;
}

// Bleat Types
export interface Bleat {
  id: string;
  user_id: string;
  content: string;
  media_urls?: string[];
  horn_tags?: string[];
  huff_count: number;
  ramblast_count: number;
  reply_count: number;
  created_at: Date;
  edited_at?: Date;
  deleted_at?: Date;
}

export interface BeatRequest {
  content: string;
  media_urls?: string[];
  horn_tags?: string[];
}

// Social Types
export interface Huff {
  id: string;
  user_id: string;
  bleat_id: string;
  created_at: Date;
}

export interface Relationship {
  id: string;
  follower_id: string;
  following_id: string;
  created_at: Date;
}

// Message Types
export interface Whisper {
  id: string;
  sender_id: string;
  recipient_id: string;
  content: string;
  read_at?: Date;
  created_at: Date;
}

// Notification Types
export interface BellRing {
  id: string;
  user_id: string;
  type: 'huff' | 'reply' | 'follow' | 'ramblast';
  actor_id: string;
  bleat_id?: string;
  message: string;
  read_at?: Date;
  created_at: Date;
}

// Hashtag Types
export interface Horn {
  id: string;
  tag: string;
  count: number;
  trend_score: number;
  last_updated: Date;
}

// Feed Types
export interface FeedItem {
  id: string;
  type: 'bleat' | 'ramblast';
  author: UserProfile;
  content: Bleat;
  huff_count: number;
  ramblast_count: number;
  reply_count: number;
  user_huffed: boolean;
  user_ramblasted: boolean;
  created_at: Date;
}

// Pagination
export interface PaginationParams {
  limit: number;
  offset: number;
  cursor?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  cursor?: string;
  hasMore: boolean;
  total: number;
}
