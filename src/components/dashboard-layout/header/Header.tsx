import Link from 'next/link'

export function Header() {
	return (
		<header className='sticky top-0 z-10 -mx-3 mb-3 border-b border-white/5 bg-[#0f1115]/80 backdrop-blur supports-[backdrop-filter]:bg-[#0f1115]/60'>
			<div className='mx-auto flex max-w-[420px] items-center justify-between px-3 py-3'>
				<Link
					href='/v1'
					className='flex items-center gap-1 text-2xl font-black tracking-tight'
				>
					<span className='text-red-500'>100</span>
					<span>donate</span>
				</Link>
				<img
					src='p2.png'
					alt='avatar'
					className='h-8 w-8 rounded-full object-cover'
				/>
			</div>
		</header>
	)
}
