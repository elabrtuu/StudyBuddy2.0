// for fade in animations

import { useEffect, useRef } from "react"

export function useFadeIn(delay = 0) {
  const ref = useRef(null)

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (ref.current) ref.current.classList.add("visible")
    }, delay)
    return () => clearTimeout(timeout)
  }, [delay])

  return ref
}