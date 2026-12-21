import { useCallback, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ErrorState from '../components/ErrorState'
import RestaurantForm from '../components/RestaurantForm'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { useRestaurants } from '../hooks/useRestaurants'
import { isSupabaseConfigured, supabaseConfigError } from '../lib/supabase'

export default function RestaurantCreatePage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { showToast } = useToast()
  const { createRestaurant } = useRestaurants()
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const handleRetry = useCallback(() => {
    window.location.reload()
  }, [])

  const handleSubmit = useCallback(
    async (payload) => {
      setSubmitting(true)
      setSubmitError('')

      const { data, error } = await createRestaurant({
        ...payload,
        user_id: user?.id ?? null,
      })

      setSubmitting(false)

      if (error) {
        setSubmitError(error.message || '맛집을 등록하지 못했습니다.')
        return
      }

      showToast('맛집을 등록했습니다.', { variant: 'success' })
      navigate(data?.id ? `/restaurants/${data.id}` : '/restaurants')
    },
    [createRestaurant, user, showToast, navigate],
  )

  if (!isSupabaseConfigured) {
    return (
      <div className="page">
        <ErrorState message={supabaseConfigError} onRetry={handleRetry} />
      </div>
    )
  }

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <p className="page-kicker">Create</p>
          <h1>새 맛집 등록</h1>
          <p>필수 항목을 채우면 오른쪽 미리보기 카드가 입력과 함께 바뀝니다.</p>
        </div>
      </header>
      <RestaurantForm
        submitLabel="맛집 등록하기"
        submitting={submitting}
        submitError={submitError}
        onSubmit={handleSubmit}
      />
    </div>
  )
}
