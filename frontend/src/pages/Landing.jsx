import { Arrow } from '../components/Doodles.jsx'
import Student from '../components/Student.jsx'
import { VERDICTS } from '../lib/verdicts.js'

export default function Landing({ onStart }) {
  return (
    <main>
      <section className="hero">
        <div className="wrap hero__grid">
          <div className="hero__text">
            <h1 tabIndex="-1">BRO. ARE YOU COOKED?</h1>
            <p className="hero__subtitle">An academically questionable prediction machine.</p>
            <p>Your attendance is questionable. Your sleep schedule is concerning. Let's see what the algorithm thinks.</p>
            <button className="button button--lime button--big" onClick={onStart}>CHECK MY FATE →</button>
            <p className="note hero__cta-note">4 numbers in, 1 predicted exam score out</p>
          </div>
          <div className="hero__art">
            <p className="bubble">it's fine. the exam is only tomorrow.</p>
            <Student mood="stressed" title="A stressed student sitting in a frying pan over a fire, holding their head" />
            <p className="note hero__you">you, probably <Arrow /></p>
          </div>
        </div>
      </section>

      <section className="endings" aria-labelledby="endings-title">
        <div className="wrap">
          <h2 id="endings-title">FOUR WAYS THIS CAN END.</h2>
          <ul className="endings__list">
            {VERDICTS.map((verdict, i) => (
              <li key={verdict.id} style={{ background: verdict.color }}>
                <Student mood={verdict.id} />
                <strong>{verdict.title}</strong>
                <span>{i === 0 ? `${verdict.from} and up` : i === VERDICTS.length - 1 ? `below ${VERDICTS[i - 1].from}` : `${verdict.from} to ${VERDICTS[i - 1].from - 1}`}</span>
                <span className="note">{verdict.reaction}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}
