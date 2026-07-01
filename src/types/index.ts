export type Platform = "instagram" | "youtube" | "tiktok";

/** Summary shape returned by the platform search endpoints. */
export interface UserProfileSummary {
  user_id: string;
  username: string;
  url: string;
  picture: string;
  fullname: string;
  is_verified: boolean;
  followers: number;
  engagements?: number;
  engagement_rate?: number;
  account_type?: number;
  handle?: string;
  avg_views?: number;
}

export interface SearchAccount {
  account: {
    user_profile: UserProfileSummary;
    audience_source: string;
  };
}

export interface SearchData {
  total: number;
  accounts: SearchAccount[];
}

export interface StatHistoryPoint {
  month: string;
  followers: number;
  following?: number;
  avg_likes?: number;
}

export interface WeightedTag {
  tag: string;
  weight: number;
}

export interface SimilarUser {
  user_id: string;
  username: string;
  picture: string;
  fullname?: string;
  url: string;
  followers: number;
  is_verified: boolean;
  engagements?: number;
  score?: number;
}

export interface TopPost {
  post_id: string;
  type?: string;
  text?: string;
  image?: string;
  thumbnail?: string;
  link?: string;
  created?: string;
  stat?: {
    likes?: number;
    comments?: number;
    views?: number;
  };
}

/** Full profile shape from `src/assets/data/profiles/*.json`. */
export interface FullUserProfile extends UserProfileSummary {
  type?: string;
  description?: string;
  is_business?: boolean;
  posts_count?: number;
  avg_likes?: number;
  avg_comments?: number;
  avg_reels_plays?: number;
  gender?: string;
  age_group?: string;
  stat_history?: StatHistoryPoint[];
  top_hashtags?: WeightedTag[];
  top_mentions?: WeightedTag[];
  similar_users?: SimilarUser[];
  top_posts?: TopPost[];
}

export interface ProfileDetailResponse {
  cached?: boolean;
  data: {
    success: boolean;
    user_profile: FullUserProfile;
  };
}

/** Minimal snapshot persisted in the user's selected list. */
export interface SelectedProfile {
  user_id: string;
  username: string;
  fullname: string;
  picture: string;
  is_verified: boolean;
  followers: number;
  platform: Platform;
  addedAt: number;
}
