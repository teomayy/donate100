export default function ProfilePage() {
	return (
		<div className='mx-auto max-w-[420px] px-3 pb-24'>
			<div className='relative mx-auto mb-4 mt-4 flex w-full flex-col items-center rounded-3xl bg-neutral-800 p-6'>
				<img
					src='/img/p2.jpg'
					className='h-24 w-24 rounded-full object-cover'
					alt='avatar'
				/>
				<div className='mt-3 text-xl font-semibold'>Ibrohimjon</div>
				<div className='text-sm text-white/60'>+998 95 441 44 40 • @gvinea</div>
			</div>

			<div className='space-y-3'>
				<MenuItem icon='👤' title='Profilni tahrirlash' />
				<MenuItem icon='🌐' title="Tilni o'zgartirish" />
				<MenuItem icon='💳' title='Hamyon' href='/v1/wallet' />
				<MenuItem icon='💬' title="Qo'llab quvvatlash" />
				<MenuItem icon='💡' title='Ilova haqida' />
			</div>
		</div>
	)
}
function MenuItem({
	icon,
	title,
	href,
}: {
	icon: string
	title: string
	href?: string
}) {
	const content = (
		<div className='flex items-center justify-between rounded-2xl bg-neutral-800 px-4 py-3 text-white'>
			<div className='flex items-center gap-3 text-base'>
				<span className='text-xl'>{icon}</span>
				{title}
			</div>
			<span className='opacity-60'>›</span>
		</div>
	)
	if (href) return <a href={href}>{content}</a>
	return content
}
