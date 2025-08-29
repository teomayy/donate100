import { BalanceCard } from '@/features/wallet/BalanceCard'
import { TransactionList } from '@/features/wallet/TransactionList'

export default function WalletPage() {
	return (
		<div className='mx-auto max-w-[420px] pb-20'>
			<BalanceCard balance={509000} income={2926000} outcome={1726000} />
			<TransactionList />
		</div>
	)
}
