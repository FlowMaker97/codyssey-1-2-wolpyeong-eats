export default function Select({
  id,
  label,
  value,
  onChange,
  options = [],
  helper,
  error,
  required = false,
  disabled = false,
  name,
  placeholder,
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
      <select
        id={id}
        name={name ?? id}
        className="field-control"
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
      >
        {placeholder ? (
          <option value="" disabled>
            {placeholder}
          </option>
        ) : null}
        {options.map((option) => {
          const optionValue = typeof option === 'string' ? option : option.value
          const optionLabel = typeof option === 'string' ? option : option.label
          return (
            <option key={optionValue} value={optionValue}>
              {optionLabel}
            </option>
          )
        })}
      </select>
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
