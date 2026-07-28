import type { ComponentType } from 'react';
import type { SimpleIcon } from 'simple-icons';
import {
  siPhp,
  siLaravel,
  siSymfony,
  siOpenjdk,
  siSpringboot,
  siJavascript,
  siNodedotjs,
  siReact,
  siVuedotjs,
  siAngular,
  siMysql,
  siPostgresql,
  siDocker,
  siGit,
} from 'simple-icons';
import { DatabaseIcon, type IconProps } from '@zegui/ui';

export type TechStackItem =
  | { label: string; kind: 'brand'; icon: SimpleIcon }
  | { label: string; kind: 'generic'; Icon: ComponentType<IconProps> };

export const techStack: TechStackItem[] = [
  { label: 'PHP', kind: 'brand', icon: siPhp },
  { label: 'Laravel', kind: 'brand', icon: siLaravel },
  { label: 'Symfony', kind: 'brand', icon: siSymfony },
  { label: 'Java', kind: 'brand', icon: siOpenjdk },
  { label: 'Spring Boot', kind: 'brand', icon: siSpringboot },
  { label: 'JavaScript', kind: 'brand', icon: siJavascript },
  { label: 'Node.js', kind: 'brand', icon: siNodedotjs },
  { label: 'React', kind: 'brand', icon: siReact },
  { label: 'Vue.js', kind: 'brand', icon: siVuedotjs },
  { label: 'Angular', kind: 'brand', icon: siAngular },
  { label: 'SQL', kind: 'generic', Icon: DatabaseIcon },
  { label: 'MySQL', kind: 'brand', icon: siMysql },
  { label: 'PostgreSQL', kind: 'brand', icon: siPostgresql },
  { label: 'Docker', kind: 'brand', icon: siDocker },
  { label: 'Git', kind: 'brand', icon: siGit },
];
