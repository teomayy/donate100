interface PurchaseOptionProps {
	label: string
	price: string
	selected?: boolean
	onSelect: () => void
}
export function PurchaseOption({
	label,
	price,
	selected,
	onSelect,
}: PurchaseOptionProps) {
	return (
		<button
			onClick={onSelect}
			className={`flex w-full justify-between rounded-md px-3 py-2 text-sm ${
				selected
					? 'bg-emerald-500 text-black font-semibold'
					: 'bg-neutral-800 text-white'
			}`}
		>
			<span>{label}</span>
			<span>{price}</span>
		</button>
	)
}
