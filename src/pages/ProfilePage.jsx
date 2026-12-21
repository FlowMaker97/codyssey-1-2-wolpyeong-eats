import { useCallback, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import Card from '../components/Card'
import EmptyState from '../components/EmptyState'
import ErrorState from '../components/ErrorState'
import LoadingState from '../components/LoadingState'
import RestaurantCard from '../components/RestaurantCard'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { useToast } from '../context/ToastContext'
import { useRestaurants } from '../hooks/useRestaurants'
import { formatDate } from '../lib/format'

export default function ProfilePage() {
  const navigate = useNavigate()
  const { user, signOut } = useAuth()
  const { theme, isDark, toggleTheme } = useTheme()
  const { showToast } = useToast()
  const { restaurants, loading, error, refetch } = useRestaurants()

  const handleRetry = useCallback(() => {
    refetch()
  }, [refetch])

  const handleCreate = useCallback(() => {
    navigate('/restaurants/new')
  }, [navigate])

  const handleSignOut = useCallback(async () => {
    const { error: signOutError } = await signOut()
    if (signOutError) {
      showToast(signOutError.message || '로그아웃하지 못했습니다.', { variant: 'error' })
      return
    }
    showToast('로그아웃했습니다.', { variant: 'success' })
    navigate('/')
  }, [signOut, showToast, navigate])

  const myRestaurants = useMemo(() => {
    if (!user) return []
    return restaurants.filter((restaurant) => restaurant.user_id === user.id)
  }, [restaurants, user])

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <p className="page-kicker">Profile</p>
          <h1>내 노트</h1>
          <p>로그인한 계정 정보와 내가 등록한 맛집을 확인합니다.</p>
        </div>
      </header>

      <div className="profile-grid">
        <Card className="profile-card">
          <h2>계정 정보</h2>
          <dl className="detail-grid">
            <div>
              <dt>이메일</dt>
              <dd>{user?.email || '—'}</dd>
            </div>
            <div>
              <dt>사용자 ID</dt>
              <dd className="mono">{user?.id || '—'}</dd>
            </div>
            <div>
              <dt>가입일</dt>
              <dd>{formatDate(user?.created_at)}</dd>
            </div>
            <div>
              <dt>현재 테마</dt>
              <dd>{isDark ? '다크 모드' : '라이트 모드'}</dd>
            </div>
          </dl>
          <div className="detail-actions">
            <Button variant="secondary" onClick={toggleTheme}>
              {theme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환'}
            </Button>
            <Button variant="danger" onClick={handleSignOut}>
              로그아웃
            </Button>
          </div>
        </Card>

        <Card className="profile-card">
          <h2>내가 등록한 맛집</h2>
          {loading ? <LoadingState message="내 맛집 목록을 불러오는 중입니다…" /> : null}
          {!loading && error ? <ErrorState message={error} onRetry={handleRetry} /> : null}
          {!loading && !error ? (
            <>
              <p className="filter-count">
                내가 등록한 맛집 <strong>{myRestaurants.length}곳</strong>
              </p>
              {myRestaurants.length === 0 ? (
                <EmptyState
                  title="아직 등록한 맛집이 없습니다."
                  description="교육장 주변에서 새로 발견한 가게를 노트에 남겨 보세요."
                  actionLabel="맛집 등록하기"
                  onAction={handleCreate}
                />
              ) : (
                <div className="card-grid compact">
                  {myRestaurants.map((restaurant) => (
                    <RestaurantCard key={restaurant.id} restaurant={restaurant} />
                  ))}
                </div>
              )}
            </>
          ) : null}
        </Card>
      </div>
    </div>
  )
}
