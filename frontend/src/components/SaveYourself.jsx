import { useState } from 'react'
import { getPrediction } from '../lib/api.js'
import { FIELDS, readValues } from '../lib/fields.js'
import { getVerdict, toDisplay } from '../lib/verdicts.js'
import FieldCard from './FieldCard.jsx'

function describe(change) {
  if (change > 0) return 'Look at you, climbing out of the pan.'
  if (change < 0) return 'You somehow made it worse.'
  return 'Nothing moved. The algorithm shrugged.'
}

/** Lets people change their numbers and ask the same model again. */
export default function SaveYourself({ original }) {
  const [values, setValues] = useState(original.inputs)
  const [errors, setErrors] = useState({})
  const [outcome, setOutcome] = useState(null)
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState('')

  const before = toDisplay(original.score)
  const untouched = FIELDS.every(({ name }) => values[name] !== '' && Number(values[name]) === original.inputs[name])

  function edit(next) {
    setValues(next)
    setErrors({})
    setProblem('')
    setOutcome(null) // an old answer must never sit beside new numbers
  }

  async function run(event) {
    event.preventDefault()
    const checked = readValues(values)
    setErrors(checked.errors)
    if (!checked.ok) return
    setBusy(true)
    setProblem('')
    try {
      const score = await getPrediction(checked.numbers)
      const after = toDisplay(score)
      setOutcome({ after, change: toDisplay(after - before), verdict: getVerdict(score) })
    } catch (error) {
      setProblem(error.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="save" aria-labelledby="save-title">
      <div className="wrap">
        <h2 id="save-title">CAN YOU SAVE YOURSELF?</h2>
        <p className="lead">
          {before >= 80
            ? "Okay, you're fine. But what would it take to ruin this?"
            : "Okay, so things aren't looking great. But what if you actually tried?"}
        </p>

        <form onSubmit={run} noValidate>
          <fieldset disabled={busy}>
            <div className="fields fields--compact">
              {FIELDS.map((field) => (
                <FieldCard key={field.name} field={field} compact value={values[field.name]} error={errors[field.name]}
                  onChange={(name, value) => edit({ ...values, [name]: value })} />
              ))}
            </div>
            <div className="actions">
              <button className="button button--lime" disabled={busy || untouched}>
                {busy ? 'ASKING THE ALGORITHM…' : 'TRY THIS VERSION OF ME'}
              </button>
              {!untouched && <button type="button" className="link" onClick={() => edit(original.inputs)}>Put my real numbers back</button>}
            </div>
            {untouched && <p className="hint">Change at least one number first.</p>}
          </fieldset>
        </form>

        {problem && <p className="problem" role="alert">{problem}</p>}

        <div aria-live="polite">
          {outcome && (
            <div className="compare">
              <div><span>Real you</span><strong>{before}</strong></div>
              <div className="compare__change">
                <strong>{outcome.change > 0 ? '+' : outcome.change < 0 ? '−' : ''}{Math.abs(outcome.change)}</strong>
                <span className="note">{describe(outcome.change)}</span>
              </div>
              <div style={{ background: outcome.verdict.color }}>
                <span>Hypothetical you</span><strong>{outcome.after}</strong><em>{outcome.verdict.title}</em>
              </div>
            </div>
          )}
        </div>
        <p className="small">
          These are estimates, not promises. The model has only seen how a small group of students did, so changing a
          number here doesn't guarantee the same change in your exam.
        </p>
      </div>
    </section>
  )
}
