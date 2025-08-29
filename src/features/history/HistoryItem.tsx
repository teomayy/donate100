export function HistoryItem({
	title,
	subtitle,
	amount,
	date,
	icon,
}: {
	title: string
	subtitle?: string
	amount: number
	date: string
	icon: string // path to /public/img/*.png
}) {
	const negative = amount < 0
	return (
		<div className='flex items-center justify-between gap-3 border-b border-white/10 px-3 py-2'>
			<div className='flex items-center gap-3'>
				<img
					src={icon}
					alt='icon'
					className='h-10 w-10 rounded-md object-cover'
				/>
				<div>
					<div className='text-sm font-medium text-white'>{title}</div>
					{subtitle && (
						<span className='mt-0.5 inline-block rounded-md bg-white/10 px-2 py-0.5 text-[10px] text-white/80'>
							{subtitle}
						</span>
					)}
				</div>
			</div>
			<div className='text-right'>
				<div className={negative ? 'text-red-400' : 'text-emerald-400'}>
					{negative ? '' : '+'}
					{Math.abs(amount).toLocaleString()} UZS
				</div>
				<div className='text-[10px] text-white/50'>{date}</div>
			</div>
		</div>
	)
}
