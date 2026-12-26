import { useEffect, useState } from 'react'

/** A little retro window shown while we wait for the real prediction. */
export default function Loading() {
  const [slow, setSlow] = useState(false)
  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), 5000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="loading">
      <div className="window" role="status">
        <div className="window__bar"><span>fate.exe</span><span aria-hidden="true">✕</span></div>
        <div className="window__body">
          <p>{slow ? 'Waking the server up. It overslept too.' : 'Asking 100 decision trees about you…'}</p>
          <div className="blocks" aria-hidden="true">
            {Array.from({ length: 12 }, (_, i) => <i key={i} style={{ animationDelay: `${i * 0.09}s` }} />)}
          </div>
        </div>
      </div>
    </div>
  )
}
