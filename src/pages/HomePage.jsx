import { useCallback, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import EmptyState from '../components/EmptyState'
import ErrorState from '../components/ErrorState'
import LoadingState from '../components/LoadingState'
import RestaurantCard from '../components/RestaurantCard'
import { useRestaurants } from '../hooks/useRestaurants'
import { formatRating } from '../lib/format'

export default function HomePage() {
  const navigate = useNavigate()
  const { restaurants, loading, error, refetch } = useRestaurants()

  const handleRetry = useCallback(() => {
    refetch()
  }, [refetch])

  const handleGoList = useCallback(() => {
    navigate('/restaurants')
  }, [navigate])

  const stats = useMemo(() => {
    const north = restaurants.filter((item) => item.zone === '북쪽')
    const south = restaurants.filter((item) => item.zone === '남쪽')
    const average =
      restaurants.length === 0
        ? 0
        : restaurants.reduce((sum, item) => sum + Number(item.rating || 0), 0) / restaurants.length

    return {
      total: restaurants.length,
      north: north.length,
      south: south.length,
      average,
    }
  }, [restaurants])

  const topSpots = useMemo(() => {
    return [...restaurants]
      .sort((a, b) => Number(b.rating || 0) - Number(a.rating || 0))
      .slice(0, 3)
  }, [restaurants])

  return (
    <div className="page">
      <section className="hero">
        <div className="hero-copy">
          <Badge variant="accent">Codyssey Mission 1-2</Badge>
          <h1>버튼 누르면 화면이 스르륵 바뀌는 월평동 맛집 노트</h1>
          <p>
            교육장 기준으로 북쪽과 남쪽 골목을 나눠, 대표 메뉴·가격·브레이크 타임·평점을 한곳에서
            찾아볼 수 있습니다. 페이지를 새로고침하지 않고도 목록, 상세, 등록 화면이 이어집니다.
          </p>
          <div className="hero-actions">
            <Button variant="primary" size="lg" onClick={handleGoList}>
              맛집 둘러보기
            </Button>
            <Link className="text-link" to="/restaurants/new">
              새 맛집 등록하기
            </Link>
          </div>
        </div>
        <Card className="hero-panel">
          <p className="hero-panel-kicker">오늘의 기록 기준</p>
          <ul>
            <li>구역: 북쪽 한밭대로570번길 일대, 남쪽 월평로 일대</li>
            <li>점심 동선이 짧은 국밥·면·덮밥 위주</li>
            <li>혼밥하기 좋은 가게를 메모에 따로 표시</li>
          </ul>
        </Card>
      </section>

      <section className="section">
        <div className="section-heading">
          <h2>구역별 한눈에 보기</h2>
          <p>등록된 맛집을 기준으로 북쪽·남쪽 개수와 평균 평점을 보여 줍니다.</p>
        </div>

        {loading ? <LoadingState message="구역 통계를 불러오는 중입니다…" /> : null}
        {!loading && error ? <ErrorState message={error} onRetry={handleRetry} /> : null}
        {!loading && !error && restaurants.length === 0 ? (
          <EmptyState
            title="아직 등록된 맛집이 없습니다."
            description="스키마를 실행했는지 확인하거나, 첫 맛집을 직접 등록해 보세요."
            actionLabel="맛집 목록으로"
            onAction={handleGoList}
          />
        ) : null}
        {!loading && !error && restaurants.length > 0 ? (
          <div className="stat-grid">
            <Card className="stat-card">
              <p>전체 맛집</p>
              <strong>{stats.total}곳</strong>
            </Card>
            <Card className="stat-card">
              <p>북쪽</p>
              <strong>{stats.north}곳</strong>
            </Card>
            <Card className="stat-card">
              <p>남쪽</p>
              <strong>{stats.south}곳</strong>
            </Card>
            <Card className="stat-card">
              <p>평균 평점</p>
              <strong>★ {formatRating(stats.average)}</strong>
            </Card>
          </div>
        ) : null}
      </section>

      <section className="section">
        <div className="section-heading">
          <h2>바로가기</h2>
          <p>자주 쓰는 화면으로 바로 이동합니다.</p>
        </div>
        <div className="quick-grid">
          <Link to="/restaurants" className="quick-link">
            <Card hoverable>
              <h3>전체 목록</h3>
              <p>검색, 구역·분류 필터, 정렬로 원하는 가게를 찾습니다.</p>
            </Card>
          </Link>
          <Link to="/restaurants?zone=북쪽" className="quick-link">
            <Card hoverable>
              <h3>북쪽 골목</h3>
              <p>한밭대로570번길과 월평로37번길 주변 가게를 봅니다.</p>
            </Card>
          </Link>
          <Link to="/restaurants?zone=남쪽" className="quick-link">
            <Card hoverable>
              <h3>남쪽 골목</h3>
              <p>월평로와 월평중로 주변의 든든한 한 끼를 봅니다.</p>
            </Card>
          </Link>
          <Link to="/login" className="quick-link">
            <Card hoverable>
              <h3>로그인하고 기록하기</h3>
              <p>로그인한 사용자만 맛집을 등록·수정·삭제할 수 있습니다.</p>
            </Card>
          </Link>
        </div>
      </section>

      {!error ? (
      <section className="section">
        <div className="section-heading">
          <h2>평점 높은 맛집</h2>
          <p>현재 노트에서 평점이 높은 세 곳을 미리 보여 줍니다.</p>
        </div>
        {loading ? <LoadingState message="추천 맛집을 불러오는 중입니다…" /> : null}
        {!loading && !error && topSpots.length === 0 ? (
          <EmptyState
            title="미리 볼 맛집이 없습니다."
            description="목록이 채워지면 평점 높은 가게가 여기에 나타납니다."
            actionLabel="전체 목록 보기"
            onAction={handleGoList}
          />
        ) : null}
        {!loading && !error && topSpots.length > 0 ? (
          <div className="card-grid">
            {topSpots.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        ) : null}
      </section>
      ) : null}
    </div>
  )
}
