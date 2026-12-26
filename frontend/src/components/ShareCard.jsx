import { useEffect, useRef, useState } from 'react'
import { drawShareCard } from '../lib/shareCard.js'
import { toDisplay } from '../lib/verdicts.js'
import Student from './Student.jsx'

const FILE_NAME = 'am-i-cooked.png'

export default function ShareCard({ score, verdict }) {
  const canvasRef = useRef(null)
  const svgRef = useRef(null)
  const [file, setFile] = useState(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let current = true
    const canvas = canvasRef.current
    drawShareCard(canvas, svgRef.current, score, verdict)
      .then(() => new Promise((resolve) => canvas.toBlob(resolve, 'image/png')))
      .then((blob) => {
        if (!blob) throw new Error('No picture')
        if (current) setFile(new File([blob], FILE_NAME, { type: 'image/png' }))
      })
      .catch(() => current && setFailed(true))
    return () => { current = false }
  }, [score, verdict])

  function download() {
    const link = document.createElement('a')
    link.href = URL.createObjectURL(file)
    link.download = FILE_NAME
    link.click()
    setTimeout(() => URL.revokeObjectURL(link.href), 10_000)
  }

  // Phones can open their own share menu, with WhatsApp and Instagram in it.
  const canShare = file && navigator.canShare?.({ files: [file] })
  const share = () => navigator.share({ files: [file] }).catch(() => {}) // closing the menu is fine

  return (
    <section className="share" aria-labelledby="share-title">
      <div className="wrap share__grid">
        <canvas ref={canvasRef} width="1080" height="1350" role="img"
          aria-label={`Share card: ${toDisplay(score)} out of 100, ${verdict.title}`} />
        <div hidden><Student mood={verdict.id} svgRef={svgRef} /></div>
        <div>
          <h2 id="share-title">TELL THE GROUP CHAT.</h2>
          <p className="lead">Your friends deserve to know. It fits WhatsApp and Instagram.</p>
          {failed ? (
            <p className="problem" role="alert">The picture couldn't be made in this browser. A screenshot works too.</p>
          ) : (
            <div className="actions">
              <button className="button button--lime" onClick={download} disabled={!file}>DOWNLOAD MY CARD</button>
              {canShare && <button className="button" onClick={share}>SHARE IT</button>}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
