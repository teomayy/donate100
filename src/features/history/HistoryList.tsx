import { HistoryItem } from '@/features/history/HistoryItem'

export function HistoryList() {
	const rows = [
		{
			title: 'PUBG MOBILE',
			subtitle: '325 UC xarid qilindi',
			amount: -62000,
			date: '06.08.2025 07:47',
			icon: '/img/pubg.jpg',
		},
		{
			title: 'Telegram Premium',
			subtitle: '3 oylik arzon!',
			amount: -178000,
			date: '06.08.2025 07:47',
			icon: '/img/telegram.jpg',
		},
		{
			title: 'Brawl Stars',
			subtitle: '300 Gem xarid qilindi',
			amount: -87000,
			date: '06.08.2025 07:47',
			icon: '/img/brawl-stars.jpg',
		},
		{
			title: 'Mobile Legends',
			subtitle: '500 Aymon xarid qilindi',
			amount: -87000,
			date: '06.08.2025 07:47',
			icon: '/img/mobile-legends.jpg',
		},
	]
	return (
		<div className='rounded-xl bg-neutral-900'>
			{rows.map((r, i) => (
				<HistoryItem key={i} {...r} />
			))}
		</div>
	)
}
