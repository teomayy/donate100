import { ProvidersGrid } from '@/features/topup/ProvidersGrid'

export default function TopupPage() {
	return (
		<div className='mx-auto max-w-[420px] px-3 pb-24'>
			<div className='mb-3 flex items-center justify-between py-3'>
				<div className='text-2xl font-black'>
					<span className='text-red-500'>100</span>donate
				</div>
				<img src='/img/p2.jpg' className='h-8 w-8 rounded-full' />
			</div>
			<ProvidersGrid />
			<button className='mt-4 w-full rounded-xl bg-emerald-500 py-3 font-semibold text-black'>
				Davom etish
			</button>
		</div>
	)
}
