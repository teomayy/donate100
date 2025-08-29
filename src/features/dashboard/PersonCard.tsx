export function PersonCard({
	name,
	img,
	tag,
}: {
	name: string
	img: string
	tag?: string
}) {
	return (
		<div className='group'>
			<div className='relative overflow-hidden rounded-2xl bg-neutral-800 ring-1 ring-white/10'>
				<img
					src={img}
					alt={name}
					className='aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105'
				/>
				{tag && (
					<span className='absolute left-2 top-2 rounded-full bg-black/70 px-2 py-0.5 text-xs text-white'>
						{tag}
					</span>
				)}
			</div>
			<div className='mt-2 text-center text-xs text-white/80'>{name}</div>
		</div>
	)
}
