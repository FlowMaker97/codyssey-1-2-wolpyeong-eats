import { useCallback, useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import Button from '../components/Button'
import EmptyState from '../components/EmptyState'
import ErrorState from '../components/ErrorState'
import Input from '../components/Input'
import LoadingState from '../components/LoadingState'
import RestaurantCard from '../components/RestaurantCard'
import Select from '../components/Select'
import { useRestaurants } from '../hooks/useRestaurants'
import { CATEGORIES, SORT_OPTIONS, ZONE_FILTERS } from '../lib/constants'

export default function RestaurantListPage() {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const { restaurants, loading, error, refetch } = useRestaurants()

  const initialZone = ZONE_FILTERS.includes(searchParams.get('zone'))
    ? searchParams.get('zone')
    : '전체'

  const [search, setSearch] = useState('')
  const [zone, setZone] = useState(initialZone)
  const [category, setCategory] = useState('전체')
  const [sort, setSort] = useState('latest')

  const handleRetry = useCallback(() => {
    refetch()
  }, [refetch])

  const handleSearchChange = useCallback((event) => {
    setSearch(event.target.value)
  }, [])

  const handleZoneChange = useCallback(
    (event) => {
      const nextZone = event.target.value
      setZone(nextZone)
      const nextParams = new URLSearchParams(searchParams)
      if (nextZone === '전체') nextParams.delete('zone')
      else nextParams.set('zone', nextZone)
      setSearchParams(nextParams, { replace: true })
    },
    [searchParams, setSearchParams],
  )

  const handleCategoryChange = useCallback((event) => {
    setCategory(event.target.value)
  }, [])

  const handleSortChange = useCallback((event) => {
    setSort(event.target.value)
  }, [])

  const handleResetFilters = useCallback(() => {
    setSearch('')
    setZone('전체')
    setCategory('전체')
    setSort('latest')
    setSearchParams({}, { replace: true })
  }, [setSearchParams])

  const handleCreate = useCallback(() => {
    navigate('/restaurants/new')
  }, [navigate])

  const categoryOptions = useMemo(() => {
    const fromData = restaurants.map((item) => item.category).filter(Boolean)
    return ['전체', ...Array.from(new Set([...CATEGORIES, ...fromData]))]
  }, [restaurants])

  const filteredRestaurants = useMemo(() => {
    const keyword = search.trim().toLowerCase()

    const filtered = restaurants.filter((restaurant) => {
      const matchesZone = zone === '전체' || restaurant.zone === zone
      const matchesCategory = category === '전체' || restaurant.category === category
      const haystack = [
        restaurant.name,
        restaurant.signature_menu,
        restaurant.address,
        restaurant.category,
        restaurant.memo,
        restaurant.zone,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
      const matchesSearch = keyword.length === 0 || haystack.includes(keyword)
      return matchesZone && matchesCategory && matchesSearch
    })

    const sorted = [...filtered]
    if (sort === 'price-asc') {
      sorted.sort((a, b) => Number(a.price) - Number(b.price))
    } else if (sort === 'rating-desc') {
      sorted.sort((a, b) => Number(b.rating) - Number(a.rating))
    } else {
      sorted.sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    }
    return sorted
  }, [restaurants, search, zone, category, sort])

  const summary = useMemo(() => {
    return {
      total: restaurants.length,
      visible: filteredRestaurants.length,
      north: filteredRestaurants.filter((item) => item.zone === '북쪽').length,
      south: filteredRestaurants.filter((item) => item.zone === '남쪽').length,
    }
  }, [restaurants, filteredRestaurants])

  const hasActiveFilters = search.trim() !== '' || zone !== '전체' || category !== '전체' || sort !== 'latest'

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <p className="page-kicker">Restaurant List</p>
          <h1>월평동 맛집 목록</h1>
          <p>검색어와 필터를 바꾸면 아래 목록과 개수가 바로 다시 계산됩니다.</p>
        </div>
        <Button variant="accent" onClick={handleCreate}>
          맛집 등록
        </Button>
      </header>

      <section className="filter-panel" aria-label="맛집 검색과 필터">
        <Input
          id="search"
          label="검색"
          value={search}
          onChange={handleSearchChange}
          placeholder="가게 이름, 메뉴, 주소, 메모"
        />
        <Select
          id="zone-filter"
          label="구역"
          value={zone}
          onChange={handleZoneChange}
          options={ZONE_FILTERS}
        />
        <Select
          id="category-filter"
          label="분류"
          value={category}
          onChange={handleCategoryChange}
          options={categoryOptions}
        />
        <Select
          id="sort-filter"
          label="정렬"
          value={sort}
          onChange={handleSortChange}
          options={SORT_OPTIONS}
        />
        <div className="filter-actions">
          <Button variant="ghost" onClick={handleResetFilters} disabled={!hasActiveFilters}>
            필터 초기화
          </Button>
        </div>
      </section>

      {loading ? <LoadingState message="맛집 목록을 불러오는 중입니다…" /> : null}
      {!loading && error ? <ErrorState message={error} onRetry={handleRetry} /> : null}

      {!loading && !error ? (
        <>
          <p className="filter-count" aria-live="polite">
            전체 {summary.total}곳 중 <strong>{summary.visible}곳</strong> 표시 · 북쪽 {summary.north} ·
            남쪽 {summary.south}
          </p>

          {restaurants.length === 0 ? (
            <EmptyState
              title="등록된 맛집이 없습니다."
              description="Supabase에 시드 데이터를 넣었는지 확인하거나 첫 가게를 등록해 주세요."
              actionLabel="맛집 등록하기"
              onAction={handleCreate}
            />
          ) : null}

          {restaurants.length > 0 && filteredRestaurants.length === 0 ? (
            <EmptyState
              title="조건에 맞는 맛집이 없습니다."
              description="검색어를 줄이거나 구역·분류 필터를 초기화해 보세요."
              actionLabel="필터 초기화"
              onAction={handleResetFilters}
            />
          ) : null}

          {filteredRestaurants.length > 0 ? (
            <div className="card-grid">
              {filteredRestaurants.map((restaurant) => (
                <RestaurantCard key={restaurant.id} restaurant={restaurant} />
              ))}
            </div>
          ) : null}
        </>
      ) : null}
    </div>
  )
}
