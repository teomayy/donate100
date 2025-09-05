import { NextResponse } from 'next/server'

export async function GET() {
	const base = process.env.WOWPAY_BASE_URL!
	const body = {
		merchant_code: process.env.WOWPAY_MERCHANT_CODE,
		username: process.env.WOWPAY_USERNAME,
		password: process.env.WOWPAY_PASSWORD,
		merchant_id: process.env.WOWPAY_MERCHANT_ID,
		currency: 'UZS',
		country: 'ALL',
		product_code: 'ALL',
	}

	const r = await fetch(`${base}/PayOption/Options`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(body),
		cache: 'no-store',
	})

	const data = await r.json().catch(() => ({}))
	return NextResponse.json(data, { status: r.ok ? 200 : 400 })
}
