'use client'
import { useTelegram } from '@/features/telegram/TelegramProvider'
import { useEffect } from 'react'

export function PayMainButton({
	title,
	onClick,
}: {
	title: string
	onClick: () => void
}) {
	const { tg } = useTelegram()

	useEffect(() => {
		if (!tg) return
		tg.MainButton.setText(title)
		tg.MainButton.show()
		const handler = () => {
			tg.HapticFeedback?.impactOccurred('medium')
			onClick()
		}
		tg.MainButton.onClick(handler)
		return () => {
			tg.MainButton.offClick(handler)
			tg.MainButton.hide()
		}
	}, [tg, title, onClick])

	return null
}
