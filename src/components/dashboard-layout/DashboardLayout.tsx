import { BottomTab } from '@/features/navigation/BottomTab'
import { PropsWithChildren } from 'react'
import { Header } from './header/Header'

export default function DashboardLayout({
	children,
}: PropsWithChildren<unknown>) {
	return (
		<div className='min-h-screen bg-[#232326] text-white'>
			<Header></Header>
			<main>{children}</main>
			<BottomTab />
		</div>
	)
}
