interface TxProps {
	label: string
	amount: number
	date: string
}
export function TransactionItem({ label, amount, date }: TxProps) {
	const positive = amount > 0
	return (
		<div className='flex justify-between border-b border-white/10 px-3 py-2 text-sm'>
			<div>
				<div>{label}</div>
				<div className='text-xs text-white/50'>{date}</div>
			</div>
			<div className={positive ? 'text-emerald-400' : 'text-red-400'}>
				{positive ? '+' : ''}
				{amount.toLocaleString()} uzs
			</div>
		</div>
	)
}
