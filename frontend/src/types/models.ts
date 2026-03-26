export interface Tag {
  id: number
  name: string
  color: string
  created_at: string
}

export interface Note {
  id: number
  title: string
  content: string
  is_public: boolean
  created_at: string
  updated_at: string
  tags: Tag[]
  tag_ids?: number[]
}

export interface DiaryEntry {
  id: number
  content: string
  mood: string | null
  weather: string | null
  created_at: string
  updated_at: string
  tags: Tag[]
  tag_ids?: number[]
}

export interface Collection {
  id: number
  original_text: string
  source_url: string | null
  source_author: string | null
  personal_note: string | null
  created_at: string
  updated_at: string
  tags: Tag[]
  tag_ids?: number[]
}

export interface ListResponse<T> {
  total: number
  count: number
  limit: number
  offset: number
  has_more: boolean
  items: T[]
}

export interface LoginRequest {
  username: string
  password: string
}

export interface LoginResponse {
  access_token: string
  token_type: string
}

export interface SearchResult {
  notes: Array<{
    id: number
    title: string
    content: string
    updated_at: string
  }>
  diary: Array<{
    id: number
    content: string
    created_at: string
  }>
  collections: Array<{
    id: number
    original_text: string
    created_at: string
  }>
}

export interface SearchResponse {
  query: string
  total: number
  count: number
  limit: number
  offset: number
  has_more: boolean
  results: SearchResult
}

export interface ExportResponse {
  notes: Note[]
  diary: DiaryEntry[]
  collections: Collection[]
  tags: Tag[]
}
