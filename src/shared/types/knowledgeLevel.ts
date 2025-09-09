export interface KnowledgeLevelBase {
  short_name: string
  description: string
  cef: string
}

export interface KnowledgeLevel extends KnowledgeLevelBase {
  id: number
}
