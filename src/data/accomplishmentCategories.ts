import { Users, Code2, TrendingUp, Target, Award, Lightbulb, Zap, GitBranch } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface AccomplishmentCategory {
  name: string
  icon: LucideIcon
  color: string
  description: string
}

export const ACCOMPLISHMENT_CATEGORIES: Record<string, AccomplishmentCategory> = {
  leadership: {
    name: 'Leadership',
    icon: Users,
    color: 'blue',
    description: 'Leading teams, initiatives, and driving organizational change',
  },
  development: {
    name: 'Development',
    icon: Code2,
    color: 'green',
    description: 'Building, creating, and implementing technical solutions',
  },
  improvement: {
    name: 'Improvement',
    icon: TrendingUp,
    color: 'orange',
    description: 'Optimizing, enhancing, and refining existing systems',
  },
  collaboration: {
    name: 'Collaboration',
    icon: Users,
    color: 'purple',
    description: 'Working with teams, mentoring, and cross-functional coordination',
  },
  innovation: {
    name: 'Innovation',
    icon: Lightbulb,
    color: 'yellow',
    description: 'Introducing new technologies, processes, or approaches',
  },
  delivery: {
    name: 'Delivery',
    icon: Target,
    color: 'red',
    description: 'Shipping features, meeting deadlines, and achieving goals',
  },
  impact: {
    name: 'Impact',
    icon: Zap,
    color: 'pink',
    description: 'Measurable business or technical impact',
  },
  architecture: {
    name: 'Architecture',
    icon: GitBranch,
    color: 'indigo',
    description: 'System design, technical architecture, and infrastructure',
  },
  general: {
    name: 'General',
    icon: Award,
    color: 'gray',
    description: 'General achievements and contributions',
  },
}

export interface CategorizedAccomplishment {
  text: string
  category: AccomplishmentCategory
  keywords: string[]
  id: number
}

const KEYWORD_PATTERNS: Record<string, { keywords: string[] }> = {
  leadership: {
    keywords: ['led', 'spearheaded', 'championed', 'drove', 'initiated', 'directed', 'managed', 'guided'],
  },
  development: {
    keywords: ['built', 'developed', 'created', 'implemented', 'designed', 'engineered', 'programmed', 'coded'],
  },
  improvement: {
    keywords: ['improved', 'enhanced', 'optimized', 'refactored', 'streamlined', 'upgraded', 'modernized'],
  },
  collaboration: {
    keywords: ['collaborated', 'partnered', 'mentoring', 'mentored', 'worked with', 'coordinated', 'facilitated'],
  },
  innovation: {
    keywords: ['pioneered', 'introduced', 'innovated', 'established', 'adopted', 'migrated', 'transformed'],
  },
  delivery: {
    keywords: ['delivered', 'shipped', 'launched', 'deployed', 'completed', 'achieved', 'accomplished'],
  },
  impact: {
    keywords: ['increased', 'reduced', 'doubled', 'improved by', '%', 'metrics', 'performance', 'efficiency'],
  },
  architecture: {
    keywords: ['architected', 'infrastructure', 'scalable', 'microservice', 'system design', 'technical debt'],
  },
}

export const categorizeAccomplishment = (accomplishment: string, index: number): CategorizedAccomplishment => {
  const text = accomplishment.toLowerCase()
  let bestMatch: { category: string; score: number; matchedKeywords: string[] } = {
    category: 'general',
    score: 0,
    matchedKeywords: [],
  }

  // Check each category for keyword matches
  for (const [categoryKey, { keywords }] of Object.entries(KEYWORD_PATTERNS)) {
    const matchedKeywords = keywords.filter((keyword) => text.includes(keyword.toLowerCase()))
    const score = matchedKeywords.length

    if (score > bestMatch.score) {
      bestMatch = {
        category: categoryKey,
        score,
        matchedKeywords,
      }
    }
  }

  const category = ACCOMPLISHMENT_CATEGORIES[bestMatch.category]

  return {
    text: accomplishment,
    category,
    keywords: bestMatch.matchedKeywords,
    id: index,
  }
}

export const categorizeAccomplishments = (accomplishments: string[]): CategorizedAccomplishment[] => {
  return accomplishments.map((accomplishment, index) => categorizeAccomplishment(accomplishment, index))
}
