import { useEffect, useState } from 'react'
import { getGitHubActivity, GitHubRequestError } from '../services/github'

type ActivityState =
  | { status: 'loading' }
  | { status: 'success'; data: Awaited<ReturnType<typeof getGitHubActivity>> }
  | { status: 'error'; message: string; rateLimited: boolean }

export function useGitHubActivity() {
  const [state, setState] = useState<ActivityState>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(7000)])
    getGitHubActivity(signal).then((data) => {
      if (!controller.signal.aborted) setState({ status: 'success', data })
    }).catch((error: unknown) => {
      if (controller.signal.aborted) return
      const message = error instanceof GitHubRequestError ? error.message : 'Live GitHub activity is temporarily unavailable.'
      setState({ status: 'error', message, rateLimited: error instanceof GitHubRequestError && error.rateLimited })
    })
    return () => controller.abort()
  }, [attempt])

  function retry() {
    setState({ status: 'loading' })
    setAttempt((value) => value + 1)
  }

  return { state, retry }
}
