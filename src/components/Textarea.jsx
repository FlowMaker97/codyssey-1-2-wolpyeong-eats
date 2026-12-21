export default function Textarea({
  id,
  label,
  value,
  onChange,
  placeholder,
  helper,
  error,
  required = false,
  disabled = false,
  name,
  rows = 4,
  maxLength,
}) {
  const describedBy = error ? `${id}-error` : helper ? `${id}-helper` : undefined

  return (
    <div className={`field ${error ? 'has-error' : ''}`}>
      {label ? (
        <label className="field-label" htmlFor={id}>
          {label}
          {required ? <span className="field-required">필수</span> : null}
        </label>
      ) : null}
      <textarea
        id={id}
        name={name ?? id}
        className="field-control field-textarea"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        rows={rows}
        maxLength={maxLength}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
      />
      {error ? (
        <p className="field-error" id={`${id}-error`} role="alert">
          {error}
        </p>
      ) : helper ? (
        <p className="field-helper" id={`${id}-helper`}>
          {helper}
        </p>
      ) : null}
    </div>
  )
}
