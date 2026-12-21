export function validateRestaurantForm(values) {
  const errors = {}

  const name = values.name?.trim() ?? ''
  const address = values.address?.trim() ?? ''
  const signatureMenu = values.signature_menu?.trim() ?? ''
  const category = values.category?.trim() ?? ''
  const zone = values.zone?.trim() ?? ''

  if (!name) errors.name = '가게 이름을 입력해 주세요.'
  else if (name.length < 2) errors.name = '가게 이름은 2자 이상이어야 합니다.'

  if (!zone) errors.zone = '구역을 선택해 주세요.'
  else if (zone !== '북쪽' && zone !== '남쪽') errors.zone = '구역은 북쪽 또는 남쪽만 선택할 수 있습니다.'

  if (!category) errors.category = '분류를 선택해 주세요.'

  if (!address) errors.address = '주소를 입력해 주세요.'

  if (!signatureMenu) errors.signature_menu = '대표 메뉴를 입력해 주세요.'

  if (values.price === '' || values.price === null || values.price === undefined) {
    errors.price = '가격을 입력해 주세요.'
  } else {
    const price = Number(values.price)
    if (!Number.isFinite(price) || !Number.isInteger(price)) {
      errors.price = '가격은 0 이상의 정수로 입력해 주세요.'
    } else if (price < 0) {
      errors.price = '가격은 0원 이상이어야 합니다.'
    } else if (price > 1000000) {
      errors.price = '가격이 너무 큽니다. 1,000,000원 이하로 입력해 주세요.'
    }
  }

  if (values.rating === '' || values.rating === null || values.rating === undefined) {
    errors.rating = '평점을 입력해 주세요.'
  } else {
    const rating = Number(values.rating)
    if (!Number.isFinite(rating)) {
      errors.rating = '평점은 숫자로 입력해 주세요.'
    } else if (rating < 0 || rating > 5) {
      errors.rating = '평점은 0.0부터 5.0 사이여야 합니다.'
    }
  }

  return errors
}

export function toRestaurantPayload(values, userId) {
  const rating = Number(values.rating)
  return {
    name: values.name.trim(),
    zone: values.zone,
    category: values.category,
    address: values.address.trim(),
    signature_menu: values.signature_menu.trim(),
    price: Number(values.price),
    hours: values.hours?.trim() || null,
    break_time: values.break_time?.trim() || null,
    rating: Number.isFinite(rating) ? Math.round(rating * 10) / 10 : 4.5,
    memo: values.memo?.trim() || null,
    user_id: userId ?? null,
    updated_at: new Date().toISOString(),
  }
}

export function restaurantToFormValues(restaurant) {
  if (!restaurant) return null
  return {
    name: restaurant.name ?? '',
    zone: restaurant.zone ?? '북쪽',
    category: restaurant.category ?? '한식/국밥',
    address: restaurant.address ?? '',
    signature_menu: restaurant.signature_menu ?? '',
    price: restaurant.price ?? '',
    hours: restaurant.hours ?? '',
    break_time: restaurant.break_time ?? '',
    rating: restaurant.rating ?? '4.5',
    memo: restaurant.memo ?? '',
  }
}
