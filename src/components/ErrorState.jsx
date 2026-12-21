import Button from './Button'

export default function ErrorState({ message = '문제가 발생했습니다.', onRetry }) {
  return (
    <div className="state-panel state-error" role="alert">
      <p className="state-kicker">요청 실패</p>
      <p className="state-title">{message}</p>
      {onRetry ? (
        <Button variant="secondary" onClick={onRetry}>
          다시 시도
        </Button>
      ) : null}
    </div>
  )
}
