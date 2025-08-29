'use client'
import { useEffect, useState } from 'react'

export function CardPayment() {
	const [time, setTime] = useState(3 * 60 + 29)
	useEffect(() => {
		const id = setInterval(() => setTime(t => (t > 0 ? t - 1 : 0)), 1000)
		return () => clearInterval(id)
	}, [])
	const mm = String(Math.floor(time / 60)).padStart(2, '0')
	const ss = String(time % 60).padStart(2, '0')

	return (
		<div className='mx-auto max-w-[420px] px-3 pb-24'>
			<div className='rounded-2xl bg-neutral-800 p-4 ring-1 ring-white/10'>
				<div className='mb-2 flex items-center justify-between text-white'>
					<div className='text-sm'>UZCARD</div>
					<div className='text-sm'>
						{mm}:{ss}
					</div>
				</div>
				<div className='rounded-2xl bg-emerald-600 p-4 text-white'>
					<div className='text-sm'>Machete Aden</div>
					<div className='mt-2 text-xl tracking-widest'>
						5614 6835 1762 0035
					</div>
					<button className='ml-auto mt-2 rounded-md bg-white/20 px-2 py-1 text-xs'>
						Copy
					</button>
				</div>

				<label className='mt-4 block text-sm text-white/80'>
					To'lov miqdori
				</label>
				<div className='mt-1 flex items-center gap-2'>
					<input
						defaultValue='78 000 uzs'
						className='w-full rounded-md bg-neutral-900 px-3 py-2 text-white outline-none'
					/>
					<button className='rounded-md bg-white/20 p-2'>📋</button>
				</div>

				<button className='mt-3 w-full rounded-md bg-emerald-600 py-2 font-semibold'>
					To'lov qildim
				</button>

				<div className='mt-4 rounded-2xl bg-neutral-900 p-3 text-sm'>
					<div className='mb-1 font-semibold text-red-400'>Ogohlantirish!</div>
					<p className='text-white/80'>
						Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum
						id quis mi. Aliquam erat volutpat.
					</p>
				</div>
			</div>
		</div>
	)
}
