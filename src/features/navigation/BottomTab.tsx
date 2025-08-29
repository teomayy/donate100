'use client'

import { getMenu } from './menu.config'
import { MenuItem } from './MenuItem'

export function BottomTab() {
	const menu = getMenu()

	return (
		<nav
			className='fixed inset-x-0 bottom-0 z-20 mx-auto w-[min(420px,100%)] px-3'
			style={{ paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 12px)' }}
			role='navigation'
			aria-label='Bottom navigation'
		>
			<div className='grid grid-cols-4 gap-4 rounded-3xl bg-neutral-900/90 p-3 ring-1 ring-white/10 backdrop-blur'>
				{menu.map(item => (
					<MenuItem key={item.link} item={item} />
				))}
			</div>
		</nav>
	)
}
