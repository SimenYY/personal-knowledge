import axios, { AxiosError } from 'axios'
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
} from '../types'

const api = axios.create({
  baseURL: '/api',
  withCredentials: true,
})

// Auth
export const login = (data: LoginRequest) => api.post<LoginResponse>('/auth/login', data)
export const logout = () => api.post('/auth/logout')

// Notes
export const listNotes = (params: {
  limit?: number
  offset?: number
  search?: string
  tag_id?: number
}) => api.get<ListResponse<Note>>('/notes', { params })

export const getNote = (id: number) => api.get<Note>(`/notes/${id}`)
export const createNote = (data: Partial<Note>) => api.post<Note>('/notes', data)
export const updateNote = (id: number, data: Partial<Note>) => api.put<Note>(`/notes/${id}`, data)
export const deleteNote = (id: number) => api.delete(`/notes/${id}`)

// Diary
export const listDiary = (params: {
  year?: number
  month?: number
  limit?: number
  offset?: number
  tag_id?: number
}) => api.get<ListResponse<DiaryEntry>>('/diary', { params })

export const getDiary = (id: number) => api.get<DiaryEntry>(`/diary/${id}`)
export const createDiary = (data: Partial<DiaryEntry>) => api.post<DiaryEntry>('/diary', data)
export const updateDiary = (id: number, data: Partial<DiaryEntry>) => api.put<DiaryEntry>(`/diary/${id}`, data)
export const deleteDiary = (id: number) => api.delete(`/diary/${id}`)

// Collections
export const listCollections = (params: {
  limit?: number
  offset?: number
  search?: string
  tag_id?: number
}) => api.get<ListResponse<Collection>>('/collections', { params })

export const getCollection = (id: number) => api.get<Collection>(`/collections/${id}`)
export const createCollection = (data: Partial<Collection>) => api.post<Collection>('/collections', data)
export const updateCollection = (id: number, data: Partial<Collection>) => api.put<Collection>(`/collections/${id}`, data)
export const deleteCollection = (id: number) => api.delete(`/collections/${id}`)

// Tags
export const listTags = () => api.get<Tag[]>('/tags')
export const createTag = (data: { name: string; color?: string }) => api.post<Tag>('/tags', data)
export const updateTag = (id: number, data: { name: string; color?: string }) => api.put<Tag>(`/tags/${id}`, data)
export const deleteTag = (id: number) => api.delete(`/tags/${id}`)

// Search
export const searchAll = (params: {
  query: string
  content_type?: string
  tag_id?: number
  limit?: number
  offset?: number
}) => api.get<SearchResponse>('/search', { params })

// Export
export const exportAll = () => api.get<ExportResponse>('/export/json')

// Error handling helper
export function getErrorMessage(error: AxiosError): string {
  if (error.response?.data && typeof error.response.data === 'object') {
    const data = error.response.data as { detail?: string }
    if (data.detail) {
      return data.detail
    }
  }
  return error.message || 'An unknown error occurred'
}

export default api
