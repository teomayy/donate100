export function ReceiptCard() {
	return (
		<div className='mx-auto max-w-[420px] px-3 pb-24'>
			<div className='rounded-b-3xl bg-neutral-800 p-5'>
				<div className='mb-3 flex items-center justify-center'>
					<img
						src='/img/pubg.jpg'
						className='h-16 w-16 rounded-xl'
						alt='pubg'
					/>
				</div>
				<div className='text-center text-emerald-400'>
					To'lov muvaffaqiyatli amalga oshirildi
				</div>
				<div className='mt-2 text-center text-3xl font-bold text-white'>
					62 000 uzs
				</div>
				<div className='my-4 h-px w-full border-b border-dashed border-white/20' />
				<div className='space-y-2 text-sm text-white/90'>
					<Row k='Xizmat nomi' v='Pubg Mobile' />
					<Row k='Xarid turi' v='325 UC' />
					<Row k='Qabul qiluvchi' v='567129381' />
					<Row k='Xarid narxi' v='62 000 uzs' />
					<Row k='Xarid vaqti' v='06-08-2025 07:46' />
					<Row k='Xarid IDsi' v='25720309121' />
				</div>
				<button className='mt-5 w-full rounded-xl bg-emerald-500 py-3 font-semibold text-black'>
					Ortga qaytish
				</button>
			</div>
		</div>
	)
}
function Row({ k, v }: { k: string; v: string }) {
	return (
		<div className='grid grid-cols-[140px,1fr] gap-3'>
			<div className='text-white/60'>{k}</div>
			<div className='text-white'>{v}</div>
		</div>
	)
}
