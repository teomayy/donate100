export function Banner() {
	return (
		<section className='mb-4'>
			<div className='relative mx-auto max-w-[420px] overflow-hidden rounded-3xl ring-1 ring-white/10'>
				<img
					src='hero-ml.png'
					alt='Mobile Legends'
					className='h-40 w-full object-cover'
				/>
				<div className='absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent' />
				<div className='absolute left-4 top-3 flex flex-col gap-1'>
					<div className='inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-white/90'>
						<span className='h-1.5 w-1.5 rounded-full bg-emerald-400' />
						Mobile Legends
					</div>
					<div className='text-lg font-semibold leading-tight'>
						Yangi chegirmalar
					</div>
					<button className='mt-2 w-fit rounded-full bg-white px-3 py-1 text-xs font-semibold text-black'>
						Hoziroq sotib olish
					</button>
				</div>
				<div className='absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1.5'>
					<span className='h-1.5 w-1.5 rounded-full bg-white/60' />
					<span className='h-1.5 w-1.5 rounded-full bg-white/60' />
					<span className='h-1.5 w-1.5 rounded-full bg-white/60' />
				</div>
			</div>
		</section>
	)
}
