'use client'

import React, {
	createContext,
	useContext,
	useEffect,
	useMemo,
	useState,
} from 'react'

type TG = typeof window & { Telegram: any }
type TWebApp = {
	initData: string
	initDataUnsafe: any
	colorScheme: 'light' | 'dark'
	themeParams: Record<string, string>
	viewportStableHeight?: number
	isExpanded: boolean
	expand: () => void
	close: () => void
	openLink: (url: string, opts?: { try_instant_view?: boolean }) => void
	HapticFeedback: {
		impactOccurred: (style: 'light' | 'medium' | 'heavy') => void
	}
	MainButton: {
		text: string
		isVisible: boolean
		color?: string
		textColor?: string
		setText: (t: string) => void
		show: () => void
		hide: () => void
		onClick: (cb: () => void) => void
		offClick: (cb: () => void) => void
	}
	BackButton: {
		show: () => void
		hide: () => void
		onClick: (cb: () => void) => void
		offClick: (cb: () => void) => void
	}
	ready: () => void
}

const Ctx = createContext<{ tg?: TWebApp }>({})
export function TelegramProvider({ children }: { children: React.ReactNode }) {
	const [tg, setTg] = useState<TWebApp | undefined>(undefined)

	useEffect(() => {
		const w = window as unknown as TG
		const wa: TWebApp | undefined = w?.Telegram?.WebApp
		if (!wa) return

		wa.ready()
		wa.expand()

		const root = document.documentElement
		const tp = wa.themeParams || {}
		Object.entries(tp).forEach(([k, v]) => {
			root.style.setProperty(`--tg-${k}`, String(v))
		})

		const safeBottom = (w as any)?.Telegram?.WebApp?.viewportStableHeight
			? Math.max(0, w.innerHeight - w.Telegram.WebApp.viewportStableHeight)
			: 0
		root.style.setProperty('--tg-safe-bottom', `${safeBottom}px`)

		setTg(wa)
	}, [])

	const value = useMemo(() => ({ tg }), [tg])
	return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useTelegram = () => useContext(Ctx)
