export interface InstagramPostPreview {
    id: string;
    permalink: string;
    is_video: boolean;
}

export interface InstagramSearchResult {
    profile: {
        username: string;
        name: string;
        avatar: string;
        avatar_hd: string;
        followers: number;
        following: number;
        posts: number;
        is_business: boolean;
        is_private?: boolean;
        website?: string;
        biography?: string;
        external_url?: string;
        is_verified?: boolean;
        media_count: number;
        follower_count: number;
        following_count: number;
        full_name: string;
    };
    posts: InstagramPostPreview[];
    status: 'success' | 'error';
    search_metadata: {
        engine: string;
        status: string;
        id: string;
    };
}

export interface InstagramUser {
    id: string;
    username: string;
    full_name: string;
    profile_pic_url: string;
    is_verified: boolean;
    biography?: string;
    external_url?: string;
    follower_count: number;
    following_count: number;
    media_count: number;
}

export interface InstagramPost {
    id: string;
    shortcode: string;
    display_url: string;
    thumbnail_src?: string;
    is_video: boolean;
    video_url?: string;
    video_view_count?: number;
    edge_media_preview_like: {
        count: number;
    };
    edge_media_to_comment: {
        count: number;
    };
    edge_media_to_caption: {
        edges: Array<{
            node: {
                text: string;
            };
        }>;
    };
    taken_at_timestamp: number;
    owner: {
        id: string;
        username: string;
        profile_pic_url: string;
    };
    permalink: string;
}

export interface InstagramStory {
    id: string;
    display_url: string;
    video_duration?: number;
    video_url?: string;
    owner: {
        id: string;
        username: string;
        profile_pic_url: string;
    };
    taken_at_timestamp: number;
}

export interface InstagramReel {
    id: string;
    shortcode: string;
    display_url: string;
    thumbnail_src?: string;
    video_url: string;
    video_duration: number;
    view_count: number;
    edge_media_preview_like: {
        count: number;
    };
    edge_media_to_comment: {
        count: number;
    };
    edge_media_to_caption?: {
        edges: Array<{
            node: {
                text: string;
            };
        }>;
    };
    owner: {
        id: string;
        username: string;
        profile_pic_url: string;
    };
    taken_at_timestamp: number;
    is_video?: boolean;
}

export interface InstagramHighlight {
    id: string;
    title: string;
    cover_media: {
        thumbnail_src: string;
    };
    owner: {
        id: string;
        username: string;
    };
}

export interface InstagramProfile {
    id: string;
    username: string;
    name: string;
    avatar: string;
    avatar_hd: string;
    followers: number;
    following: number;
    posts: number;
    is_business: boolean;
    is_private?: boolean;
    is_verified?: boolean;
    profile_pic_url_hd: string;
    media_count: number;
    follower_count: number;
    following_count: number;
    full_name: string;
    website?: string;
    biography?: string;
    external_url?: string;
    mutual_followed_by?: {
        count: number;
        nodes: Array<{
            id: string;
            username: string;
        }>;
    };
    edge_followed_by?: {
        count: number;
    };
    edge_follow?: {
        count: number;
    };
    edge_mutual_followed_by?: {
        count: number;
        edges: Array<{
            node: {
                id: string;
                username: string;
                profile_pic_url: string;
            };
        }>;
    };
    profile_pic_url: string;

    // Posts
    edge_owner_to_timeline_media: {
        count: number;
        page_info: {
            has_next_page: boolean;
            end_cursor: string | null;
        };
        edges: Array<{
            node: InstagramPost;
        }>;
    };

    // Reels
    edge_felix_video_timeline?: {
        count: number;
        page_info: {
            has_next_page: boolean;
            end_cursor: string | null;
        };
        edges: Array<{
            node: InstagramReel;
        }>;
    };

    // Highlights
    edge_highlight_reels?: {
        count: number;
        edges: Array<{
            node: InstagramHighlight;
        }>;
    };

    // Tagged Posts
    edge_user_to_photos_of_you?: {
        count: number;
        page_info: {
            has_next_page: boolean;
            end_cursor: string | null;
        };
        edges: Array<{
            node: InstagramPost;
        }>;
    };

    // Discover Media
    edge_web_discover_media?: {
        count: number;
        edges: Array<{
            node: InstagramPost;
        }>;
    };

    // Saved Posts
    edge_saved_media?: {
        count: number;
        page_info: {
            has_next_page: boolean;
            end_cursor: string | null;
        };
        edges: Array<{
            node: InstagramPost;
        }>;
    };

    // Collections
    edge_media_collections?: {
        count: number;
        page_info: {
            has_next_page: boolean;
            end_cursor: string | null;
        };
        edges: Array<{
            node: {
                id: string;
                title: string;
                thumbnail_src: string;
                media_count: number;
                owner: {
                    id: string;
                    username: string;
                };
            };
        }>;
    };
}
