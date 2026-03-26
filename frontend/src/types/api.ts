import {
  Note,
  DiaryEntry,
  Collection,
  Tag,
  ListResponse,
  LoginRequest,
  LoginResponse,
  SearchResponse,
  ExportResponse,
} from './models'

export type {
  Note,
  DiaryEntry,
  Collection,
  Tag,
  ListResponse,
  LoginRequest,
  LoginResponse,
  SearchResponse,
  ExportResponse,
}

export interface ApiError {
  detail: string
}
