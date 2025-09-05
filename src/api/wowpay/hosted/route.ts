import { makeHostedSignature } from '@/lib/wowpay/sign'
import { NextResponse } from 'next/server'

export async function POST(req: Request) {
	const payload = await req.json()

	// ожидаем: orderref, amount("100.00"), currency, firstname, lastname, email, mobileno, description
	const base = process.env.WOWPAY_BASE_URL!
	const merchant_id = process.env.WOWPAY_MERCHANT_ID!
	const returnurl = process.env.WOWPAY_RETURN_URL!
	const notifyurl = process.env.WOWPAY_NOTIFY_URL!
	const apiPassword = process.env.WOWPAY_API_PASSWORD!

	const signature = makeHostedSignature({
		apiPassword,
		orderref: payload.orderref,
		amount: payload.amount,
		currency: payload.currency,
		merchant_id,
		returnurl,
		notifyurl,
		customerid: payload.customerid,
	})

	const formFields = {
		...payload,
		merchant_id,
		returnurl,
		notifyurl,
		signature,
	}

	// URL платёжной формы (уточняется у Wowpay; часто /Payment/Hosted)
	const action = `${base}/Payment/Hosted`

	return NextResponse.json({ action, formFields })
}
