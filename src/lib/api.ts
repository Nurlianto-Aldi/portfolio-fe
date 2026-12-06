export interface EducationItem {
  name: string;
  sub: string;
}

export interface SiteProfile {
  id: number;
  brand_name: string;
  full_name: string;
  role_tagline: string;
  intro_title: string;
  intro_body_markdown: string;
  avatar_url: string | null;
  resume_url: string | null;
  availability_note?: string;
  is_available: boolean;
  location: string;
  email: string;
  github_url: string | null;
  linkedin_url: string | null;
  instagram_url: string | null;
  educations: EducationItem[];
  tech_stacks: string[];
  updated_at: string;
}

export interface ProjectRow {
  id: string;
  slug: string;
  title: string;
  summary: string;
  content_markdown: string;
  thumbnail_url: string | null;
  status_badge: string;
  tech_tags: string[];
  demo_url: string | null;
  github_url: string | null;
  is_featured: boolean;
  is_published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export type PostType = 'blog' | 'article';

export interface PostRow {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content_markdown: string;
  cover_url: string | null;
  post_type: PostType;
  tags: string[];
  reading_time_minutes: number;
  linkedin_url: string | null;
  is_published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4003/api';

async function fetchJson<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${API_URL}${path}`, {
      cache: 'no-store',
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function getPublicProfile(): Promise<SiteProfile | null> {
  return fetchJson<SiteProfile>('/public/profile');
}

export async function getPublicProjects(): Promise<ProjectRow[]> {
  return (await fetchJson<ProjectRow[]>('/public/projects')) ?? [];
}

export async function getPublicProjectBySlug(slug: string): Promise<ProjectRow | null> {
  return fetchJson<ProjectRow>(`/public/projects/${encodeURIComponent(slug)}`);
}

export async function getPublicPosts(type?: PostType): Promise<PostRow[]> {
  const query = type ? `?type=${type}` : '';
  return (await fetchJson<PostRow[]>(`/public/posts${query}`)) ?? [];
}

export async function getPublicPostBySlug(slug: string): Promise<PostRow | null> {
  return fetchJson<PostRow>(`/public/posts/${encodeURIComponent(slug)}`);
}

export function formatShortDate(iso: string | null): string {
  if (!iso) return 'DRAFT';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
    .format(date)
    .toUpperCase();
}
