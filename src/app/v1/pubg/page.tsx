import { PurchaseForm } from '@/features/purchase/PurchaseForm'

export default function PubgPage() {
	return (
		<div className='mx-auto max-w-[420px] p-4'>
			<div className='mb-4 flex justify-center'>
				<img
					src='/pubg.png'
					alt='Pubg'
					className='h-20 w-20 rounded-xl object-cover'
				/>
			</div>
			<PurchaseForm product='pubg' />
		</div>
	)
}
