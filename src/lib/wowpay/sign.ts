// NOTE: держим только на сервере (используется в route handlers)

export function makeHostedSignature(p: {
	apiPassword: string
	orderref: string
	amount: string // 2 знака: "100.00"
	currency: string
	merchant_id: string
	returnurl: string
	notifyurl: string
	customerid?: string
}) {
	const s = [
		p.apiPassword,
		p.orderref,
		p.amount,
		p.currency,
		p.merchant_id,
		p.returnurl,
		p.notifyurl,
		p.customerid ?? '',
	].join('')
	return s.toUpperCase()
}

export function makeActionSignature(p: {
	merchant_txnid: string
	txn_amount?: string // для REFUND/VOID/CAPTURE
	request_type: 'INQUIRY' | 'REFUND' | 'VOID' | 'CAPTURE'
	apiPassword: string
}) {
	const s = [
		p.merchant_txnid,
		p.txn_amount ?? '',
		p.request_type,
		p.apiPassword,
	].join('')
	return s.toUpperCase()
}
