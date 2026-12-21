import { Link } from 'react-router-dom'
import Button from '../components/Button'
import Card from '../components/Card'

export default function NotFoundPage() {
  return (
    <div className="page page-narrow">
      <Card className="not-found-card">
        <p className="page-kicker">404</p>
        <h1>길을 잘못 든 것 같아요</h1>
        <p>
          요청하신 페이지는 월평동 맛집 노트에 없습니다. 홈으로 돌아가거나 맛집 목록에서 다시 찾아보세요.
        </p>
        <div className="hero-actions">
          <Link to="/">
            <Button variant="primary">홈으로 가기</Button>
          </Link>
          <Link to="/restaurants">
            <Button variant="secondary">맛집 목록 보기</Button>
          </Link>
        </div>
      </Card>
    </div>
  )
}
