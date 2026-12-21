import { useCallback, useEffect, useState } from 'react'
import { isSupabaseConfigured, supabase, supabaseConfigError } from '../lib/supabase'

export function useRestaurantDetail(id) {
  const [restaurant, setRestaurant] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  const refetch = useCallback(() => {
    setReloadKey((key) => key + 1)
  }, [])

  useEffect(() => {
    let cancelled = false

    async function loadRestaurant() {
      setLoading(true)
      setError(null)
      setRestaurant(null)

      if (!id) {
        if (!cancelled) {
          setError('맛집 정보가 올바르지 않습니다.')
          setLoading(false)
        }
        return
      }

      if (!isSupabaseConfigured || !supabase) {
        if (!cancelled) {
          setError(supabaseConfigError)
          setLoading(false)
        }
        return
      }

      const { data, error: queryError } = await supabase
        .from('restaurants')
        .select('*')
        .eq('id', id)
        .maybeSingle()

      if (cancelled) return

      if (queryError) {
        setRestaurant(null)
        setError(queryError.message || '맛집 상세 정보를 불러오지 못했습니다.')
      } else {
        setRestaurant(data)
        setError(null)
      }
      setLoading(false)
    }

    loadRestaurant()

    return () => {
      cancelled = true
    }
  }, [id, reloadKey])

  const removeRestaurant = useCallback(async () => {
    if (!id) {
      return { error: { message: '삭제할 맛집 정보가 없습니다.' } }
    }

    if (!isSupabaseConfigured || !supabase) {
      return { error: { message: supabaseConfigError } }
    }

    const { error: deleteError } = await supabase.from('restaurants').delete().eq('id', id)
    return { error: deleteError }
  }, [id])

  return {
    restaurant,
    loading,
    error,
    refetch,
    removeRestaurant,
  }
}
