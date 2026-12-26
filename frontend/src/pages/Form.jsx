import { useRef, useState } from 'react'
import FieldCard from '../components/FieldCard.jsx'
import Loading from '../components/Loading.jsx'
import { getPrediction } from '../lib/api.js'
import { FIELDS, readValues } from '../lib/fields.js'

export default function Form({ values, setValues, onResult }) {
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState('')
  const formRef = useRef(null)

  const { numbers } = readValues(values)
  const dayTotal = (numbers.study_hours ?? 0) + (numbers.sleep_hours ?? 0)

  function change(name, value) {
    setValues({ ...values, [name]: value })
    setErrors({ ...errors, [name]: undefined })
    setProblem('')
  }

  async function submit(event) {
    event.preventDefault()
    const checked = readValues(values)
    setErrors(checked.errors)
    if (!checked.ok) {
      const first = FIELDS.find((field) => checked.errors[field.name])
      formRef.current.elements[first.name].focus()
      return
    }
    setBusy(true)
    setProblem('')
    try {
      const score = await getPrediction(checked.numbers)
      onResult({ inputs: checked.numbers, score })
    } catch (error) {
      setProblem(error.message)
      setBusy(false)
    }
  }

  return (
    <main className="form-page">
      <div className="wrap">
        <h1 tabIndex="-1">LET'S ASSESS THE DAMAGE.</h1>
        <p className="lead">Answer honestly. Lying to the algorithm won't save you.</p>

        <form ref={formRef} onSubmit={submit} noValidate>
          <fieldset disabled={busy}>
            <div className="fields">
              {FIELDS.map((field) => (
                <FieldCard key={field.name} field={field} value={values[field.name]} error={errors[field.name]} onChange={change} />
              ))}
            </div>
            {dayTotal > 24 && (
              <p className="hint" role="status">That's {dayTotal} hours of studying and sleeping in one day. The algorithm will allow it, but we noticed.</p>
            )}
            {problem && <p className="problem" role="alert">{problem}</p>}
            <div className="actions actions--center">
              <button className="button button--tomato button--big">REVEAL MY ACADEMIC FATE 🔥</button>
            </div>
          </fieldset>
        </form>
      </div>
      {busy && <Loading />}
    </main>
  )
}
