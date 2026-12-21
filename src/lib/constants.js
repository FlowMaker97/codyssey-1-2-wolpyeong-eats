export const ZONES = ['북쪽', '남쪽']

export const ZONE_FILTERS = ['전체', '북쪽', '남쪽']

export const CATEGORIES = [
  '한식/국밥',
  '한식/해물',
  '면/분식',
  '중식',
  '일식/덮밥',
  '양식/기타',
]

export const SORT_OPTIONS = [
  { value: 'latest', label: '최신순' },
  { value: 'price-asc', label: '가격낮은순' },
  { value: 'rating-desc', label: '평점높은순' },
]

export const EMPTY_RESTAURANT_FORM = {
  name: '',
  zone: '북쪽',
  category: '한식/국밥',
  address: '',
  signature_menu: '',
  price: '',
  hours: '',
  break_time: '없음',
  rating: '4.5',
  memo: '',
}

export const THEME_STORAGE_KEY = 'wolpyeong-eats-theme'
