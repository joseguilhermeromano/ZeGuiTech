export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  tags: string[];
  coverImageUrl?: string;
  publishedAt: string;
  updatedAt?: string;
}
