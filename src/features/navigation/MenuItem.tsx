'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { IMenuItem } from './menu.interface'

export function MenuItem({ item }: { item: IMenuItem }) {
	const pathname = usePathname()
	const isActive = pathname === item.link
	const Icon = item.icon

	return (
		<Link
			href={item.link}
			className={`relative flex flex-col items-center gap-1 rounded-xl px-2 py-1 text-xs transition-colors
        ${isActive ? 'text-emerald-400' : 'text-white/70 hover:text-white'}`}
			aria-current={isActive ? 'page' : undefined}
		>
			<Icon className='h-6 w-6' />
			<span className='leading-none'>{item.name}</span>

			{/* зелёная точка-подсветка как в макете */}
			{isActive && (
				<span className='absolute -bottom-1 h-1 w-1 rounded-full bg-emerald-400' />
			)}
		</Link>
	)
}
