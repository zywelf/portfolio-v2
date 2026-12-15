import type { SkillCategory } from '@/types'
import { TECH } from './technologies'

export const SKILLS: SkillCategory[] = [
  {
    category: 'Frontend',
    skills: [
      TECH.react,
      TECH.nextjs,
      TECH.javascript,
      TECH.typescript,
      TECH.vue,
      TECH.tailwind,
      TECH.html,
      TECH.css,
    ],
  },
  {
    category: 'Backend',
    skills: [TECH.python, TECH.django, TECH.fastapi, TECH.nodejs, TECH.express],
  },
  {
    category: 'AI',
    skills: [TECH.ollama, TECH.huggingFace, TECH.pgvector],
  },
  {
    category: 'Database',
    skills: [TECH.postgresql, TECH.mysql, TECH.prisma, TECH.sqlalchemy],
  },
  {
    category: 'Mobile',
    skills: [TECH.reactNative, TECH.expo, TECH.flutter, TECH.dart],
  },
  {
    category: 'DevOps & Testing',
    skills: [TECH.docker, TECH.aws, TECH.git, TECH.vitest, TECH.pytest],
  },
]
