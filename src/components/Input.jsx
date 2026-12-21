export default function Input({
  id,
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
  helper,
  error,
  required = false,
  disabled = false,
  name,
  autoComplete,
  min,
  max,
  step,
  inputMode,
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
      <input
        id={id}
        name={name ?? id}
        className="field-control"
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        autoComplete={autoComplete}
        min={min}
        max={max}
        step={step}
        inputMode={inputMode}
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
