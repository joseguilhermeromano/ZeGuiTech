export interface Project {
  slug: string;
  title: string;
  summary: string;
  description: string;
  tags: string[];
  coverImageUrl?: string;
  liveUrl?: string;
  repoUrl?: string;
  publishedAt: string;
}
