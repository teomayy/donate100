function IconGrid() {
	return (
		<svg viewBox='0 0 24 24' className='h-6 w-6'>
			<path
				d='M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z'
				fill='currentColor'
			/>
		</svg>
	)
}
function IconApps() {
	return (
		<svg viewBox='0 0 24 24' className='h-6 w-6'>
			<path d='M4 4h16v4H4zM4 10h16v4H4zM4 16h16v4H4z' fill='currentColor' />
		</svg>
	)
}
function IconClock() {
	return (
		<svg viewBox='0 0 24 24' className='h-6 w-6'>
			<path
				d='M12 2a10 10 0 100 20 10 10 0 000-20zm1 5h-2v6l5 3 1-1.73-4-2.27V7z'
				fill='currentColor'
			/>
		</svg>
	)
}
function IconUser() {
	return (
		<svg viewBox='0 0 24 24' className='h-6 w-6'>
			<path
				d='M12 12a5 5 0 100-10 5 5 0 000 10zm0 2c-5 0-9 3-9 7h18c0-4-4-7-9-7z'
				fill='currentColor'
			/>
		</svg>
	)
}

export function BottomNav() {
	return (
		<nav className='fixed inset-x-0 bottom-0 z-10 mx-auto mb-3 w-[min(420px,100%)] px-3'>
			<div className='grid grid-cols-4 gap-4 rounded-3xl bg-neutral-900/90 p-3 ring-1 ring-white/10 backdrop-blur'>
				<button className='flex flex-col items-center gap-1 text-xs text-emerald-300'>
					<IconGrid />
					<span>Home</span>
				</button>
				<button className='flex flex-col items-center gap-1 text-xs text-white/70'>
					<IconApps />
					<span>Apps</span>
				</button>
				<button className='flex flex-col items-center gap-1 text-xs text-white/70'>
					<IconClock />
					<span>History</span>
				</button>
				<button className='flex flex-col items-center gap-1 text-xs text-white/70'>
					<IconUser />
					<span>Profile</span>
				</button>
			</div>
		</nav>
	)
}
