interface SummaryProps {
	playerId: string
	nickname: string
	region: string
	item: string
	price: string
	onCancel: () => void
	onConfirm: () => void
}
export function PurchaseSummary({
	playerId,
	nickname,
	region,
	item,
	price,
	onCancel,
	onConfirm,
}: SummaryProps) {
	return (
		<div className='rounded-xl bg-neutral-900 p-4 text-sm text-white'>
			<div className='space-y-1'>
				<div>PlayerID: {playerId}</div>
				<div>Nickname: {nickname}</div>
				<div>Region: {region}</div>
				<div>
					{item} – {price}
				</div>
			</div>
			<div className='mt-4 flex gap-2'>
				<button
					onClick={onCancel}
					className='flex-1 rounded-md bg-red-600 py-2 font-semibold'
				>
					Bekor qilish
				</button>
				<button
					onClick={onConfirm}
					className='flex-1 rounded-md bg-green-600 py-2 font-semibold'
				>
					Davom etish
				</button>
			</div>
		</div>
	)
}
