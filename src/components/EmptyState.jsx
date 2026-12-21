import Button from './Button'

export default function EmptyState({
  title = '표시할 내용이 없습니다.',
  description,
  actionLabel,
  onAction,
}) {
  return (
    <div className="state-panel state-empty">
      <p className="state-kicker">비어 있음</p>
      <p className="state-title">{title}</p>
      {description ? <p className="state-description">{description}</p> : null}
      {actionLabel && onAction ? (
        <Button variant="primary" onClick={onAction}>
          {actionLabel}
        </Button>
      ) : null}
    </div>
  )
}
