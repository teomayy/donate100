'use client'

import { useState } from 'react'
import { InputField } from './InputField'
import { PurchaseOption } from './PurchaseOption'
import { PurchaseSummary } from './PurchaseSummary'

export function PurchaseForm({ product }: { product: 'pubg' | 'telegram' }) {
	const [username, setUsername] = useState('')
	const [selected, setSelected] = useState<string | null>(null)
	const [confirm, setConfirm] = useState(false)

	const options =
		product === 'pubg'
			? [{ label: '60 UC', price: '12.000 UZS' }]
			: [
					{ label: '1000 stars', price: '400.000 UZS' },
					{ label: '1 oylik Premium', price: '160.000 UZS' },
				]

	if (confirm) {
		return (
			<PurchaseSummary
				playerId='293748384'
				nickname='BoLtx'
				region='300 UC'
				item={selected ?? ''}
				price={options.find(o => o.label === selected)?.price ?? ''}
				onCancel={() => setConfirm(false)}
				onConfirm={() => alert('Оплата')}
			/>
		)
	}

	return (
		<div className='space-y-3'>
			<InputField
				placeholder={product === 'pubg' ? 'ID kiriting' : 'Username'}
				value={username}
				onChange={setUsername}
			/>
			{options.map(o => (
				<PurchaseOption
					key={o.label}
					label={o.label}
					price={o.price}
					selected={selected === o.label}
					onSelect={() => setSelected(o.label)}
				/>
			))}
			<button
				onClick={() => setConfirm(true)}
				className='w-full rounded-md bg-green-600 py-2 font-semibold text-white'
			>
				Davom etish
			</button>
		</div>
	)
}
