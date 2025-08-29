import { DASHBOARD_PAGES } from '@/config/pages-url.config'
import { Clock3, Grid, UserRound, Wallet } from 'lucide-react'
import type { IMenuItem } from './menu.interface'

// если используешь i18n стор, можно сюда подключить useLanguageStore()
// и вернуть локализованные подписи. сейчас — простые строки.

export function getMenu(): IMenuItem[] {
	return [
		{ icon: Grid, link: DASHBOARD_PAGES.HOME, name: 'Home' },
		{ icon: Wallet, link: DASHBOARD_PAGES.PAYMENTS, name: 'Wallet' },
		{ icon: Clock3, link: DASHBOARD_PAGES.HISTORY, name: 'History' },
		{ icon: UserRound, link: DASHBOARD_PAGES.PROFILE, name: 'Profile' },
	]
}
