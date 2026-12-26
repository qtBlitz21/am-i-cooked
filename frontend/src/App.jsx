import { useEffect, useState } from 'react'
import { EMPTY } from './lib/fields.js'
import Form from './pages/Form.jsx'
import Landing from './pages/Landing.jsx'
import Results from './pages/Results.jsx'

// The page lives in the address (#check, #result), so the Back button works.
const readPage = () => window.location.hash.slice(1)

export default function App() {
  const [address, setAddress] = useState(readPage)
  const [values, setValues] = useState(EMPTY)
  const [result, setResult] = useState(null)

  // There is nothing to show on the results page until a prediction exists.
  const page = address === 'result' && !result ? 'check' : address

  useEffect(() => {
    const update = () => setAddress(readPage())
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
    if (page) document.querySelector('h1')?.focus({ preventScroll: true })
  }, [page])

  const go = (next) => { window.location.hash = next }

  let content = <Landing onStart={() => go('check')} />
  if (page === 'check') {
    content = <Form values={values} setValues={setValues} onResult={(next) => { setResult(next); go('result') }} />
  } else if (page === 'result') {
    content = <Results result={result} onRestart={() => { setValues(EMPTY); setResult(null); go('check') }} />
  }

  return (
    <>
      <header className="top"><a href="#" className="logo">am i cooked?</a></header>
      {content}
      <footer className="footer">
        <p>Made for laughs. The scores come from a real machine learning model trained on 152 student records, and it's usually off by about 6 marks. It isn't an official grade.</p>
      </footer>
    </>
  )
}
