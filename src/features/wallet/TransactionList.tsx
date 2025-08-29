import { TransactionItem } from './TransactionItem'

const mockTx = [
	{ label: 'Balans to‘ldirildi', amount: 62000, date: '06.08.2025 07:47' },
	{ label: 'Xarid qilindi', amount: -178000, date: '04.08.2025 07:47' },
	{ label: 'Xarid qilindi', amount: -87000, date: '03.08.2025 07:47' },
]

export function TransactionList() {
	return (
		<div className='mt-2 divide-y divide-white/5 rounded-xl bg-neutral-900'>
			{mockTx.map((t, i) => (
				<TransactionItem key={i} {...t} />
			))}
		</div>
	)
}
