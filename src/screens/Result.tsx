import { Navigate, useLocation, useNavigate } from 'react-router-dom'

export default function Result() {
  const navigate = useNavigate()
  const { state } = useLocation()
  if (!state?.prompt || !Number.isInteger(state.attempts)) {
    return <Navigate to="/therapy" replace />
  }

  return (
    <div className="p-5 pb-24 max-w-lg mx-auto text-center">
      <h1 className="mt-8 font-display text-2xl font-bold">Practice complete</h1>
      <div className="my-6 rounded-2xl bg-white p-6">
        <p className="text-2xl font-bold">{state.prompt}</p>
        <p className="mt-2">Attempts this round: {state.attempts}</p>
        <p className="mt-4 text-sm">The transcript shows what the browser heard. SpeakEasy does not score pronunciation.</p>
      </div>

      <div className="w-full grid grid-cols-2 gap-3">
        <button
          onClick={() => navigate('/exercise')}
          className="py-3.5 rounded-xl font-700 text-sm"
          style={{ background: 'var(--color-border)', color: 'var(--color-text)' }}
        >
          Practice Again
        </button>
        <button
          onClick={() => navigate('/exercises')}
          className="py-3.5 rounded-xl text-white font-700 text-sm"
          style={{ background: 'var(--color-primary)' }}
        >
          Choose exercise →
        </button>
      </div>

      <button
        onClick={() => navigate('/dashboard')}
        className="mt-4 text-sm font-600"
        style={{ color: 'var(--color-text-muted)' }}
      >
        Back to dashboard →
      </button>
    </div>
  )
}
