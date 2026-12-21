export default function LoadingState({ message = '불러오는 중입니다…' }) {
  return (
    <div className="state-panel" role="status" aria-live="polite">
      <div className="spinner" aria-hidden="true" />
      <p className="state-title">{message}</p>
    </div>
  )
}
