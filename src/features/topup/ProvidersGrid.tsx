export function ProvidersGrid() {
	const providers = [
		{ name: 'HUMO', img: '/img/humo.png' },
		{ name: 'UZCARD', img: '/img/uzcard.png' },
		{ name: 'Payme', img: '/img/payme.png' },
		{ name: 'SBP', img: '/img/sbp.png' },
		{ name: 'USDT', img: '/img/tether.png' },
		{ name: 'Soon', img: '/img/soon.png' },
	]
	return (
		<div className='grid grid-cols-3 gap-3'>
			{providers.map(p => (
				<a
					key={p.name}
					href='/v1/topup/uzcard'
					className='flex flex-col items-center rounded-2xl bg-neutral-800 p-4 ring-1 ring-white/10'
				>
					<img src={p.img} alt={p.name} className='h-10 w-10 object-contain' />
					<div className='mt-2 text-center text-xs text-white/80'>{p.name}</div>
				</a>
			))}
		</div>
	)
}
