export interface User {
  _id: string;
  name: string;
  username: string;
  photo: string;
}

export interface Post {
  _id: string;
  id: string; // Often redundant if you have _id, but good to map if the backend sends it
  body: string;
  image: string;
  privacy: 'public' | 'private' | 'friends' | string; // Using a union type for known states
  user: User;
  sharedPost: Post | null; // Assuming a shared post would have the same structure
  likes: string[]; // Assuming this would be an array of User IDs
  createdAt: string; // ISO 8601 Date string
  commentsCount: number;
  topComment: any | null; // You can create a 'Comment' interface for this later
  sharesCount: number;
  likesCount: number;
  isShare: boolean;
  bookmarked: boolean;
}