// The star of the site: one student, one frying pan, five moods.
// Colours are written directly in the drawing so it can also be placed on the share card.

const INK = '#242424'
const CREAM = '#FFF3D6'
const TOMATO = '#FF624B'
const LIME = '#D7F45B'
const LILAC = '#C8B5F5'
const COBALT = '#3155D9'

const line = { stroke: INK, strokeWidth: 8, strokeLinecap: 'round', strokeLinejoin: 'round' }

// x position, size
const FLAMES = {
  stressed: [[190, 0.95], [300, 1.15], [410, 0.95]],
  weapon: [],
  back: [[300, 0.6]],
  concerning: [[215, 0.85], [300, 1], [385, 0.85]],
  over: [[130, 1], [215, 1.3], [300, 1.45], [385, 1.3], [470, 1]],
}

function Flame({ x, y = 612, size, outer = TOMATO, inner = CREAM }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <g className="flame">
        <path d="M0 0C-34 0-46-34-26-64c4 14 9 17 15 17C-16-78 2-98 14-110c-2 30 32 44 32 74C46-12 28 0 0 0Z" fill={outer} {...line} />
        <path d="M2-6c-16 0-20-16-8-32 8 8 8-4 12-10 2 14 14 18 14 28S12-6 2-6Z" fill={inner} />
      </g>
    </g>
  )
}

function Arm({ d, hand, sleeve, skin }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={INK} strokeWidth="54" />
      <path d={d} stroke={sleeve} strokeWidth="38" />
      <circle cx={hand[0]} cy={hand[1]} r="24" fill={skin} {...line} />
    </g>
  )
}

const Drop = ({ x, y }) => <path d={`M${x} ${y}c-16 22-14 36 0 36s16-14 0-36Z`} fill={CREAM} {...line} strokeWidth="6" />

const Smoke = ({ d }) => <path className="smoke" d={d} fill="none" {...line} strokeWidth="9" />

function Face({ mood }) {
  const stroke = { fill: 'none', ...line }
  if (mood === 'weapon') {
    return (
      <g>
        <path d="M216 178h168l-8 34c-6 22-58 22-64 0l-4-16h-16l-4 16c-6 22-58 22-64 0Z" fill={INK} {...line} />
        <path d="M242 190l-8 16M334 190l-8 16" stroke={CREAM} strokeWidth="7" strokeLinecap="round" />
        <path d="M272 246c18 12 44 8 58-12" {...stroke} />
      </g>
    )
  }
  if (mood === 'back') {
    return (
      <g>
        <path d="M240 200c6-18 28-18 34 0M326 200c6-18 28-18 34 0" {...stroke} />
        <path d="M262 226h76c-2 46-74 46-76 0Z" fill={CREAM} {...line} />
      </g>
    )
  }
  if (mood === 'concerning') {
    return (
      <g>
        <circle cx="260" cy="200" r="20" fill={CREAM} {...line} />
        <circle cx="340" cy="200" r="20" fill={CREAM} {...line} />
        <circle cx="268" cy="196" r="7" fill={INK} />
        <circle cx="348" cy="196" r="7" fill={INK} />
        <path d="M238 172l38 6M326 166l34-4" {...stroke} />
        <path d="M268 250c10-14 18 8 28-2s16-10 30 0" {...stroke} />
      </g>
    )
  }
  if (mood === 'over') {
    return (
      <g>
        {/* Crossed-out eyes, tongue out, a few soot smudges */}
        <path d="M242 186l30 28M272 186l-30 28M328 186l30 28M358 186l-30 28" {...stroke} />
        <path d="M266 244c20-10 48-10 68 0" {...stroke} />
        <path d="M302 240v20c0 16 24 16 24 0v-18Z" fill={LILAC} {...line} strokeWidth="6" />
        <path d="M226 228l16 8M222 240l14 7M356 236l16-8M362 248l12-7" {...stroke} strokeWidth="5" />
      </g>
    )
  }
  return (
    <g>
      <circle cx="258" cy="200" r="27" fill={CREAM} {...line} />
      <circle cx="342" cy="200" r="27" fill={CREAM} {...line} />
      <circle cx="262" cy="204" r="6" fill={INK} />
      <circle cx="338" cy="204" r="6" fill={INK} />
      <path d="M232 168l34-12M368 168l-34-12" {...stroke} />
      <path d="M240 236c10 6 22 6 32 1M328 237c10 5 22 5 32-1" {...stroke} strokeWidth="5" />
      <path d="M262 262l13-10 13 10 13-10 13 10 13-10 11 10" {...stroke} />
    </g>
  )
}

export default function Student({ mood, title, svgRef, className = '' }) {
  const burnt = mood === 'over'
  const skin = '#D79A6B'
  // Tomato on the blue landing page, blue everywhere else, so the hoodie always stands out.
  const sleeve = mood === 'stressed' ? TOMATO : COBALT
  // The "over" page is tomato red, so its flames swap colours to stay visible.
  const fire = burnt ? { outer: CREAM, inner: TOMATO } : {}
  const arm = { sleeve, skin }

  return (
    <svg
      ref={svgRef}
      className={`student ${className}`}
      viewBox="0 0 720 630"
      xmlns="http://www.w3.org/2000/svg"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {FLAMES[mood].map(([x, size]) => <Flame key={x} x={x} size={size} {...fire} />)}

      {/* Handle and the back of the pan */}
      <path d="M516 404L690 372c20-3 26 32 6 37L520 450Z" fill={burnt ? CREAM : TOMATO} {...line} />
      <ellipse cx="300" cy="400" rx="236" ry="52" fill="#55504b" {...line} />

      {/* Body */}
      <path d="M190 446C184 340 214 296 262 286h76c48 10 78 54 72 160Z" fill={sleeve} {...line} />
      <path d="M262 286c4 34 72 34 76 0" fill={skin} {...line} />
      <path d="M276 316v34M324 316v34" fill="none" {...line} stroke={CREAM} strokeWidth="6" />

      {/* Head */}
      <circle cx="210" cy="204" r="18" fill={skin} {...line} />
      <circle cx="390" cy="204" r="18" fill={skin} {...line} />
      <ellipse cx="300" cy="196" rx="90" ry="94" fill={skin} {...line} />
      {burnt && (
        <>
          <Flame x={262} y={112} size={0.8} {...fire} />
          <Flame x={340} y={112} size={0.8} {...fire} />
          <Flame x={302} y={106} size={0.88} {...fire} />
        </>
      )}
      <path d="M210 186C194 118 230 82 262 96c0-30 38-36 52-12 28-24 70 2 64 30 26 12 22 54 14 74-8-30-22-42-42-48-22 16-60 16-82 2-24 6-46 20-58 44Z" fill={INK} {...line} />
      <Face mood={mood} />

      {/* Arms that go in front of the body */}
      {mood === 'stressed' && (
        <>
          <Arm {...arm} d="M216 340L122 276 194 158" hand={[206, 138]} />
          <Arm {...arm} d="M384 340L478 276 406 158" hand={[394, 138]} />
          <Drop x={446} y={96} />
          <Drop x={152} y={84} />
          <Drop x={486} y={158} />
        </>
      )}
      {mood === 'weapon' && (
        <>
          <Arm {...arm} d="M212 346L232 398 340 372" hand={[352, 368]} />
          <Arm {...arm} d="M388 346L368 402 268 382" hand={[252, 378]} />
        </>
      )}
      {mood === 'back' && (
        <>
          <Arm {...arm} d="M216 344L130 312 118 214" hand={[116, 188]} />
          <Arm {...arm} d="M384 344L470 312 482 214" hand={[484, 188]} />
        </>
      )}
      {mood === 'concerning' && (
        <>
          <Arm {...arm} d="M216 344L156 376 150 398" hand={[148, 402]} />
          <Arm {...arm} d="M386 344L436 384 358 304" hand={[346, 286]} />
          <Drop x={420} y={116} />
        </>
      )}

      {/* The front of the pan hides the student's lap */}
      <path d="M64 400C64 429 170 452 300 452s236-23 236-52c0 60-20 100-60 108-80 14-272 14-352 0-40-8-60-48-60-108Z" fill={INK} {...line} />
      <path d="M104 456c6 16 16 24 32 28" fill="none" stroke={LILAC} strokeWidth="8" strokeLinecap="round" />

      {burnt && (
        <>
          <Arm {...arm} d="M212 350L142 392 132 452" hand={[130, 474]} />
          <Arm {...arm} d="M388 350L458 392 468 452" hand={[470, 474]} />
          <Smoke d="M130 330c-26-26 22-44 0-72s18-44 2-72" />
          <Smoke d="M470 330c26-26-22-44 0-72s-18-44-2-72" />
        </>
      )}
      {mood === 'weapon' && <path d="M478 120l11 32 34 1-27 20 9 33-27-19-28 19 10-33-27-20 34-1Z" fill={TOMATO} {...line} />}
      {mood === 'back' && <path d="M560 96l9 26 28 1-22 17 8 27-23-16-23 16 8-27-22-17 28-1Z" fill={LIME} {...line} />}
    </svg>
  )
}
