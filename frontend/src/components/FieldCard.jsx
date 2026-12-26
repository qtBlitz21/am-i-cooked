import { useId } from 'react'

/** One question: a slider and a number box that always agree with each other. */
export default function FieldCard({ field, value, error, onChange, compact = false }) {
  const id = useId()
  const { name, label, description, unit, max, step, color, remark } = field
  const empty = value === ''
  const number = Number(value)
  const valid = !empty && Number.isFinite(number) && number >= 0 && number <= max
  const position = valid ? number : 0
  const change = (event) => onChange(name, event.target.value)

  return (
    <div className={`card field card--${color}`} role="group" aria-labelledby={`${id}-label`}>
      <h3 id={`${id}-label`}>{label}</h3>
      {!compact && <p>{description}</p>}

      <div className="field__value">
        <input
          type="number" inputMode="decimal" min="0" max={max} step="any" placeholder="?"
          name={name} value={value} onChange={change}
          aria-label={`${label}, ${unit}, from 0 to ${max}`}
          aria-invalid={Boolean(error)} aria-describedby={`${id}-note`}
        />
        <span>{unit}</span>
      </div>

      <input
        type="range" min="0" max={max} step={step} value={position}
        onChange={change}
        // Lets someone choose 0 by simply tapping the slider where it already is.
        onPointerUp={(event) => empty && change(event)}
        style={{ '--fill': `${(position / max) * 100}%` }}
        aria-label={`${label} slider`} aria-valuetext={empty ? 'not answered yet' : `${value} ${unit}`}
      />
      <div className="field__scale" aria-hidden="true"><span>0</span><span>{max}</span></div>

      <p id={`${id}-note`} className={error ? 'field__error' : 'note'} role={error ? 'alert' : undefined}>
        {error || (valid ? remark(number) : 'slide me or type a number')}
      </p>
    </div>
  )
}
