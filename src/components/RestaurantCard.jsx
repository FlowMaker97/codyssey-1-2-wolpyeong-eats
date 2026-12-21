import { memo } from 'react'
import { Link } from 'react-router-dom'
import Badge from './Badge'
import Card from './Card'
import { formatPrice, formatRating, zoneBadgeVariant } from '../lib/format'

function RestaurantCard({ restaurant, preview = false }) {
  if (!restaurant) return null

  const content = (
    <Card hoverable={!preview} className="restaurant-card">
      <div className="restaurant-card-top">
        <div className="restaurant-card-badges">
          <Badge variant={zoneBadgeVariant(restaurant.zone)}>{restaurant.zone || '구역 미정'}</Badge>
          <Badge variant="category">{restaurant.category || '분류 미정'}</Badge>
        </div>
        <Badge variant="rating">★ {formatRating(restaurant.rating)}</Badge>
      </div>
      <h3 className="restaurant-card-title">{restaurant.name || '가게 이름'}</h3>
      <p className="restaurant-card-menu">{restaurant.signature_menu || '대표 메뉴'}</p>
      <dl className="restaurant-card-meta">
        <div>
          <dt>가격</dt>
          <dd>{formatPrice(restaurant.price)}</dd>
        </div>
        <div>
          <dt>브레이크</dt>
          <dd>{restaurant.break_time || '없음'}</dd>
        </div>
      </dl>
      {restaurant.address ? <p className="restaurant-card-address">{restaurant.address}</p> : null}
    </Card>
  )

  if (preview || !restaurant.id) {
    return <div className="restaurant-card-link is-preview">{content}</div>
  }

  return (
    <Link className="restaurant-card-link" to={`/restaurants/${restaurant.id}`}>
      {content}
    </Link>
  )
}

export default memo(RestaurantCard)
