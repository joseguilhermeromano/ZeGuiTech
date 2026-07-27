export type SkillCategory = 'language' | 'framework' | 'tool' | 'platform';

export interface Skill {
  slug: string;
  name: string;
  category: SkillCategory;
  iconUrl?: string;
}
