const WAITS_S = [15, 30, 60, 120]

// Tries something again by itself, less often each time it fails.
export function retrier(run: () => void) {
  let tries = 0
  let timer: ReturnType<typeof setTimeout> | undefined
  return {
    later() {
      if (timer) return
      const wait = WAITS_S[Math.min(tries++, WAITS_S.length - 1)]
      timer = setTimeout(() => {
        timer = undefined
        run()
      }, wait * 1000)
    },
    done() {
      clearTimeout(timer)
      timer = undefined
      tries = 0
    },
  }
}
