export function SearchFilter() {
	return (
		<section className='mx-auto mb-2 grid max-w-[420px] grid-cols-[1fr,auto] gap-2 px-3'>
			<div className='flex items-center gap-2 rounded-2xl bg-neutral-800 px-3 py-2 ring-1 ring-white/10'>
				<svg viewBox='0 0 24 24' className='h-5 w-5 text-white/40'>
					<path
						d='M10 2a8 8 0 105.293 14.293l4.207 4.207 1.414-1.414-4.207-4.207A8 8 0 0010 2zm0 2a6 6 0 110 12A6 6 0 0110 4z'
						fill='currentColor'
					/>
				</svg>
				<input
					className='w-full bg-transparent text-sm text-white placeholder-white/40 focus:outline-none'
					placeholder="Katalog bo'yicha izlash"
				/>
			</div>
			<button className='flex items-center gap-2 rounded-2xl bg-neutral-800 px-3 py-2 text-sm ring-1 ring-white/10'>
				Barchasi
				<svg viewBox='0 0 24 24' className='h-4 w-4 opacity-60'>
					<path d='M7 10l5 5 5-5z' fill='currentColor' />
				</svg>
			</button>
		</section>
	)
}
