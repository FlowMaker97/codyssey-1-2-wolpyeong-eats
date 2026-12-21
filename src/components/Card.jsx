export default function Card({ hoverable = false, className = '', children, as: Component = 'div', ...rest }) {
  return (
    <Component className={`card ${hoverable ? 'card-hoverable' : ''} ${className}`.trim()} {...rest}>
      {children}
    </Component>
  )
}
