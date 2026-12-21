import { useCallback, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import EmptyState from '../components/EmptyState'
import ErrorState from '../components/ErrorState'
import LoadingState from '../components/LoadingState'
import RestaurantForm from '../components/RestaurantForm'
import { useToast } from '../context/ToastContext'
import { useRestaurantDetail } from '../hooks/useRestaurantDetail'
import { useRestaurants } from '../hooks/useRestaurants'
import { restaurantToFormValues } from '../lib/validateRestaurant'

export default function RestaurantEditPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { showToast } = useToast()
  const { restaurant, loading, error, refetch } = useRestaurantDetail(id)
  const { updateRestaurant } = useRestaurants()
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const handleRetry = useCallback(() => {
    refetch()
  }, [refetch])

  const handleBack = useCallback(() => {
    navigate(`/restaurants/${id}`)
  }, [navigate, id])

  const handleSubmit = useCallback(
    async (payload) => {
      setSubmitting(true)
      setSubmitError('')

      const { user_id: _ignored, ...updatable } = payload
      const { error: updateError } = await updateRestaurant(id, updatable)

      setSubmitting(false)

      if (updateError) {
        setSubmitError(updateError.message || '맛집 정보를 수정하지 못했습니다.')
        return
      }

      showToast('맛집 정보를 수정했습니다.', { variant: 'success' })
      navigate(`/restaurants/${id}`)
    },
    [updateRestaurant, id, showToast, navigate],
  )

  if (loading) {
    return (
      <div className="page">
        <LoadingState message="수정할 맛집 정보를 불러오는 중입니다…" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="page">
        <ErrorState message={error} onRetry={handleRetry} />
      </div>
    )
  }

  if (!restaurant) {
    return (
      <div className="page">
        <EmptyState
          title="수정할 맛집을 찾을 수 없습니다."
          description="이미 삭제되었거나 주소가 잘못되었을 수 있습니다."
          actionLabel="상세로 돌아가기"
          onAction={handleBack}
        />
      </div>
    )
  }

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <p className="page-kicker">Edit</p>
          <h1>{restaurant.name} 수정</h1>
          <p>기존 값이 채워진 폼에서 내용을 고친 뒤 저장하세요.</p>
        </div>
      </header>
      <RestaurantForm
        key={restaurant.id}
        initialValues={restaurantToFormValues(restaurant)}
        submitLabel="수정 내용 저장"
        submitting={submitting}
        submitError={submitError}
        onSubmit={handleSubmit}
      />
    </div>
  )
}
