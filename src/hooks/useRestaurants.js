import { useCallback, useEffect, useState } from 'react'
import { isSupabaseConfigured, supabase, supabaseConfigError } from '../lib/supabase'

export function useRestaurants() {
  const [restaurants, setRestaurants] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  const refetch = useCallback(() => {
    setReloadKey((key) => key + 1)
  }, [])

  useEffect(() => {
    let cancelled = false

    async function loadRestaurants() {
      setLoading(true)
      setError(null)

      if (!isSupabaseConfigured || !supabase) {
        if (!cancelled) {
          setRestaurants([])
          setError(supabaseConfigError)
          setLoading(false)
        }
        return
      }

      const { data, error: queryError } = await supabase
        .from('restaurants')
        .select('*')
        .order('created_at', { ascending: false })

      if (cancelled) return

      if (queryError) {
        setRestaurants([])
        setError(queryError.message || '맛집 목록을 불러오지 못했습니다.')
      } else {
        setRestaurants(data ?? [])
        setError(null)
      }
      setLoading(false)
    }

    loadRestaurants()

    return () => {
      cancelled = true
    }
  }, [reloadKey])

  const createRestaurant = useCallback(async (payload) => {
    if (!isSupabaseConfigured || !supabase) {
      return { data: null, error: { message: supabaseConfigError } }
    }

    const { data, error: insertError } = await supabase
      .from('restaurants')
      .insert(payload)
      .select()
      .single()

    if (!insertError && data) {
      setRestaurants((current) => [data, ...current])
    }

    return { data, error: insertError }
  }, [])

  const updateRestaurant = useCallback(async (id, payload) => {
    if (!isSupabaseConfigured || !supabase) {
      return { data: null, error: { message: supabaseConfigError } }
    }

    const { data, error: updateError } = await supabase
      .from('restaurants')
      .update(payload)
      .eq('id', id)
      .select()
      .single()

    if (!updateError && data) {
      setRestaurants((current) =>
        current.map((restaurant) => (restaurant.id === id ? data : restaurant)),
      )
    }

    return { data, error: updateError }
  }, [])

  const deleteRestaurant = useCallback(async (id) => {
    if (!isSupabaseConfigured || !supabase) {
      return { error: { message: supabaseConfigError } }
    }

    const { error: deleteError } = await supabase.from('restaurants').delete().eq('id', id)

    if (!deleteError) {
      setRestaurants((current) => current.filter((restaurant) => restaurant.id !== id))
    }

    return { error: deleteError }
  }, [])

  return {
    restaurants,
    loading,
    error,
    refetch,
    createRestaurant,
    updateRestaurant,
    deleteRestaurant,
  }
}
