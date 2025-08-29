'use client'

import { useEffect, useState } from 'react'

export function useIsMobile(breakpoint = 768) {
	const [isMobile, setIsMobile] = useState(false)

	useEffect(() => {
		const mq = window.matchMedia(`(max-width:${breakpoint}px)`)
		const handler = (e: MediaQueryListEvent | MediaQueryList) =>
			setIsMobile('matches' in e ? e.matches : (e as MediaQueryList).matches)

		handler(mq)
		mq.addEventListener?.('change', handler as (e: MediaQueryListEvent) => void)
		return () =>
			mq.removeEventListener?.(
				'change',
				handler as (e: MediaQueryListEvent) => void
			)
	}, [breakpoint])

	return isMobile
}
