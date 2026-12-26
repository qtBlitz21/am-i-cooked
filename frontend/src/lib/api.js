// The only file that talks to the backend.

const API_URL = (import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000').replace(/\/$/, '')

// Free hosting can take around a minute to wake up, so wait a while before giving up.
const TIMEOUT_MS = 90_000

/** Sends four numbers to the model and returns its predicted score. */
export async function getPrediction(inputs) {
  let response
  try {
    response = await fetch(`${API_URL}/predict`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(inputs),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
  } catch {
    throw new Error("Can't reach the prediction machine. Check your connection and try again in a moment.")
  }

  if (response.status === 422) {
    throw new Error('The algorithm rejected one of those numbers. Check all four and try again.')
  }
  if (!response.ok) {
    throw new Error('The prediction machine broke. Your numbers are fine, so try again in a moment.')
  }

  const data = await response.json().catch(() => null)
  if (!Number.isFinite(data?.predicted_score)) {
    throw new Error('The prediction machine sent back nonsense. Try again in a moment.')
  }
  return data.predicted_score
}
