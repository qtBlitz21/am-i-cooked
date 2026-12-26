import SaveYourself from '../components/SaveYourself.jsx'
import ShareCard from '../components/ShareCard.jsx'
import Student from '../components/Student.jsx'
import { FIELDS } from '../lib/fields.js'
import { getVerdict, toDisplay, TYPICAL_ERROR } from '../lib/verdicts.js'

export default function Results({ result, onRestart }) {
  const verdict = getVerdict(result.score)

  return (
    <main>
      <section className="result" style={{ background: verdict.color }}>
        <div className="wrap result__grid">
          <div className="result__text">
            <h1 tabIndex="-1">{verdict.title}</h1>
            <p className="result__message">{verdict.message}</p>
            <p className="score">
              <strong>{toDisplay(result.score)}</strong><span>/100</span>
            </p>
            <p>Your predicted exam score, give or take about {TYPICAL_ERROR} marks.</p>
          </div>
          <div className="result__art">
            <Student mood={verdict.id} title={`A cartoon student in a frying pan, ${verdict.reaction}`} />
            <p className="note">{verdict.reaction}</p>
          </div>
        </div>
      </section>

      <section className="evidence" aria-labelledby="evidence-title">
        <div className="wrap">
          <h2 id="evidence-title">THE EVIDENCE AGAINST YOU.</h2>
          <ul className="evidence__list">
            {FIELDS.map((field) => (
              <li key={field.name} className={`card card--${field.color}`}>
                <h3>{field.label}</h3>
                <strong>{result.inputs[field.name]}<small>{field.short}</small></strong>
                <p className="note">{field.remark(result.inputs[field.name])}</p>
              </li>
            ))}
          </ul>
          <p className="small">The comments are only jokes about your numbers. They don't show which one decided your score.</p>
        </div>
      </section>

      <SaveYourself original={result} />
      <ShareCard score={result.score} verdict={verdict} />

      <div className="again"><button className="button button--tomato" onClick={onRestart}>START OVER</button></div>
    </main>
  )
}
