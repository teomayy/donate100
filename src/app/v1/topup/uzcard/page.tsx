import { CardPayment } from '@/features/topup/CardPayment'
import { AppWindowIcon, Clock, Grid, User } from 'lucide-react'
import Link from 'next/link'

export default function UzcardPage() {
	return <CardPayment />
}
export function BottomNavLinks() {
	return (
		<nav className='fixed inset-x-0 bottom-0 z-10 mx-auto mb-3 w-[min(420px,100%)] px-3'>
			<div className='grid grid-cols-4 gap-4 rounded-3xl bg-neutral-900/90 p-3 ring-1 ring-white/10 backdrop-blur'>
				<Link
					href='/v1'
					className='flex flex-col items-center gap-1 text-xs text-white/70'
				>
					<Grid />
					<span>Home</span>
				</Link>
				<Link
					href='/v1/topup'
					className='flex flex-col items-center gap-1 text-xs text-emerald-300'
				>
					<AppWindowIcon />
					<span>Wallet</span>
				</Link>
				<Link
					href='/v1/history'
					className='flex flex-col items-center gap-1 text-xs text-white/70'
				>
					<Clock />
					<span>History</span>
				</Link>
				<Link
					href='/v1/profile'
					className='flex flex-col items-center gap-1 text-xs text-white/70'
				>
					<User />
					<span>Profile</span>
				</Link>
			</div>
		</nav>
	)
}
