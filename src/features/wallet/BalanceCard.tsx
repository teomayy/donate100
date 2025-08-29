interface BalanceCardProps {
	balance: number
	income: number
	outcome: number
}
export function BalanceCard({ balance, income, outcome }: BalanceCardProps) {
	return (
		<div className='rounded-b-3xl bg-emerald-600 p-4 text-center text-white'>
			<div className='text-sm opacity-90'>Balans</div>
			<div className='text-3xl font-bold'>{balance.toLocaleString()} uzs</div>
			<div className='mt-1 flex justify-center gap-4 text-xs'>
				<span className='text-emerald-200'>
					Kirim +{income.toLocaleString()} uzs
				</span>
				<span className='text-red-200'>
					Chiqim -{outcome.toLocaleString()} uzs
				</span>
			</div>
			<div className='mt-4 grid grid-cols-3 gap-3 text-xs'>
				<button className='flex flex-col items-center rounded-xl bg-white/10 p-2'>
					<span className='text-lg'>＋</span>
					Balans to‘ldirish
				</button>
				<button className='flex flex-col items-center rounded-xl bg-white/10 p-2'>
					<span className='text-lg'>🏷️</span>
					Promokod kiritish
				</button>
				<button className='flex flex-col items-center rounded-xl bg-white/10 p-2'>
					<span className='text-lg'>🕑</span>
					To‘lov tarixi
				</button>
			</div>
		</div>
	)
}
