export type Role = 'ADMIN' | 'USER'
export type FileType = 'IMAGE' | 'VIDEO' | 'PDF' | 'AUDIO'

export interface User {
  id: string
  full_name: string
  email: string
  role: Role
  is_active: boolean
  created_at: string
}

export interface Package {
  id: string
  name: string
  max_folders: number
  max_nesting_level: number
  max_file_size_mb: number
  total_file_limit: number
  files_per_folder: number
  allowed_file_types: FileType[]
  duration_days: number
  is_active: boolean
  is_default: boolean
}

export interface Subscription {
  id: string
  package: Package
  started_at: string
  expires_at: string | null
  is_active: boolean
}

export interface Folder {
  id: string
  name: string
  parent_id: string | null
  depth_level: number
  created_at: string
  _count?: { children: number; files: number }
}

export interface FileItem {
  id: string
  original_name: string
  mime_type: string
  size_bytes: number
  file_type: FileType
  folder_id: string
  created_at: string
}

export interface ApiResponse<T = null> {
  success: boolean
  message: string
  data: T
}

export interface ApiError {
  success: false
  message: string
  code: string
  errors: Record<string, string[]> | null
}