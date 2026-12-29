import { useCallback, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import EmptyState from '../components/EmptyState'
import ErrorState from '../components/ErrorState'
import LoadingState from '../components/LoadingState'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { useRestaurantDetail } from '../hooks/useRestaurantDetail'
import { formatDate, formatPrice, formatRating, zoneBadgeVariant } from '../lib/format'

export default function RestaurantDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { showToast } = useToast()
  const { restaurant, loading, error, refetch, removeRestaurant } = useRestaurantDetail(id)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState('')

  const handleRetry = useCallback(() => {
    refetch()
  }, [refetch])

  const handleBack = useCallback(() => {
    navigate('/restaurants')
  }, [navigate])

  const handleAskDelete = useCallback(() => {
    setDeleteError('')
    setConfirmOpen(true)
  }, [])

  const handleCancelDelete = useCallback(() => {
    if (deleting) return
    setConfirmOpen(false)
  }, [deleting])

  const handleDelete = useCallback(async () => {
    if (!user) {
      navigate('/login', { state: { from: { pathname: `/restaurants/${id}` } } })
      return
    }

    setDeleting(true)
    setDeleteError('')
    const { error: removeError } = await removeRestaurant()
    setDeleting(false)

    if (removeError) {
      setDeleteError(removeError.message || '삭제하지 못했습니다. 잠시 후 다시 시도해 주세요.')
      return
    }

    showToast('맛집을 삭제했습니다.', { variant: 'success' })
    navigate('/restaurants')
  }, [user, navigate, id, removeRestaurant, showToast])

  if (loading) {
    return (
      <div className="page">
        <LoadingState message="맛집 상세 정보를 불러오는 중입니다…" />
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
          title="해당 맛집을 찾을 수 없습니다."
          description="삭제되었거나 주소가 잘못되었을 수 있습니다."
          actionLabel="목록으로 돌아가기"
          onAction={handleBack}
        />
      </div>
    )
  }

  const address = restaurant.address?.trim()
  // 월평동 도로명으로 시작하는 축약 주소만 검색할 때 지역을 보완한다.
  const localStreet = /^(?:한밭대로|월평(?:중|서)?로)(?:[0-9]+번길)?\s+\d/
  const mapAddress = localStreet.test(address) ? `대전 서구 ${address}` : address || '대전 월평동'
  const mapQuery = encodeURIComponent(`${restaurant.name.trim()} ${mapAddress}`)

  return (
    <div className="page">
      <p className="breadcrumb">
        <Link to="/restaurants">맛집 목록</Link>
        <span aria-hidden="true">/</span>
        <span>{restaurant.name}</span>
      </p>

      <Card className="detail-card">
        <div className="detail-top">
          <div className="restaurant-card-badges">
            <Badge variant={zoneBadgeVariant(restaurant.zone)}>{restaurant.zone}</Badge>
            <Badge variant="category">{restaurant.category}</Badge>
            <Badge variant="rating">★ {formatRating(restaurant.rating)}</Badge>
          </div>
          <h1>{restaurant.name}</h1>
          <p className="detail-menu">{restaurant.signature_menu}</p>
        </div>

        <dl className="detail-grid">
          <div>
            <dt>주소</dt>
            <dd>
              {address || '주소 정보 없음'}
              <div className="detail-map">
                <a
                  className="btn btn-primary btn-md"
                  href={`https://map.naver.com/p/search/${mapQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${restaurant.name} 네이버 지도에서 보기 (새 탭)`}
                >
                  네이버 지도에서 보기 <span aria-hidden="true">↗</span>
                </a>
              </div>
            </dd>
          </div>
          <div>
            <dt>가격</dt>
            <dd>{formatPrice(restaurant.price)}</dd>
          </div>
          <div>
            <dt>영업시간</dt>
            <dd>{restaurant.hours || '정보 없음'}</dd>
          </div>
          <div>
            <dt>브레이크 타임</dt>
            <dd>{restaurant.break_time || '없음'}</dd>
          </div>
          <div>
            <dt>등록일</dt>
            <dd>{formatDate(restaurant.created_at)}</dd>
          </div>
          <div>
            <dt>최근 수정</dt>
            <dd>{formatDate(restaurant.updated_at)}</dd>
          </div>
        </dl>

        <div className="detail-memo">
          <h2>메모</h2>
          <p>{restaurant.memo || '아직 남겨 둔 메모가 없습니다.'}</p>
        </div>

        <div className="detail-actions">
          <Button variant="secondary" onClick={handleBack}>
            목록으로
          </Button>
          {user ? (
            <>
              <Link className="btn btn-primary btn-md" to={`/restaurants/${restaurant.id}/edit`}>
                수정하기
              </Link>
              <Button variant="danger" onClick={handleAskDelete}>
                삭제하기
              </Button>
            </>
          ) : (
            <Link className="text-link" to="/login" state={{ from: { pathname: `/restaurants/${restaurant.id}` } }}>
              수정·삭제하려면 로그인
            </Link>
          )}
        </div>

        {confirmOpen ? (
          <div className="confirm-box" role="dialog" aria-labelledby="delete-title" aria-modal="true">
            <h2 id="delete-title">이 맛집을 삭제할까요?</h2>
            <p>
              <strong>{restaurant.name}</strong> 기록이 목록에서 사라집니다. 삭제 후에는 되돌릴 수
              없습니다.
            </p>
            {deleteError ? (
              <p className="form-banner" role="alert">
                {deleteError}
              </p>
            ) : null}
            <div className="confirm-actions">
              <Button variant="ghost" onClick={handleCancelDelete} disabled={deleting}>
                취소
              </Button>
              <Button variant="danger" onClick={handleDelete} loading={deleting}>
                삭제 확인
              </Button>
            </div>
          </div>
        ) : null}
      </Card>
    </div>
  )
}
