import { KnowledgeLevel } from './knowledgeLevel'

export interface PatternGroupBase {
  name: string
  notice: string
}

export interface PatternGroup extends PatternGroupBase {
  id: number
  level_knowledge: KnowledgeLevel
  next_level_knowledge?: KnowledgeLevel
}

export interface CreatePatternGroupDTO extends PatternGroupBase {
  level_knowledge: number
  next_level_knowledge?: number | null
}

export interface UpdatePatternGroupDTO extends PatternGroupBase {
  level_knowledge: number
  next_level_knowledge?: number | null
}
