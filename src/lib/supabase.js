import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const isSupabaseConfigured = Boolean(
  typeof supabaseUrl === 'string' &&
    supabaseUrl.trim() &&
    typeof supabaseAnonKey === 'string' &&
    supabaseAnonKey.trim(),
)

export const supabaseConfigError =
  'Supabase 연결 정보가 없습니다. 프로젝트 루트에 .env 파일을 만들고 VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY를 넣은 뒤 개발 서버를 다시 시작해 주세요.'

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl.trim(), supabaseAnonKey.trim(), {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null
