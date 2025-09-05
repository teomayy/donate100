import { NextResponse } from 'next/server'

// Wowpay шлёт браузерный POST; прочитаем form-data
export async function POST(req: Request) {
	const formData = await req.formData()
	// примеры полей: MerchantTxnId, PaymentRS, EncValue, OrderRef и т.д.
	const merchantTxnId = String(formData.get('MerchantTxnId') ?? '')
	const orderRef = String(formData.get('OrderRef') ?? '')

	// можно сохранить в куку/БД при необходимости
	const url = new URL(`/v1/receipt/${merchantTxnId || orderRef}`, req.url)
	return NextResponse.redirect(url)
}
