import crypto from 'crypto'
import { NextResponse } from 'next/server'

function validateInitData(initData: string, botToken: string) {
	// из initData собираем data_check_string без hash
	const params = new URLSearchParams(initData)
	const hash = params.get('hash') || ''
	params.delete('hash')

	// сортируем по ключам и склеиваем "key=value\n"
	const dataCheckString = Array.from(params.entries())
		.sort(([a], [b]) => a.localeCompare(b))
		.map(([k, v]) => `${k}=${v}`)
		.join('\n')

	const secretKey = crypto
		.createHmac('sha256', 'WebAppData')
		.update(botToken)
		.digest()
	const calcHash = crypto
		.createHmac('sha256', secretKey)
		.update(dataCheckString)
		.digest('hex')
	return calcHash === hash
}

export async function POST(req: Request) {
	const { initData } = await req.json()
	const ok = validateInitData(initData, process.env.TELEGRAM_BOT_TOKEN!)
	return NextResponse.json({ ok }, { status: ok ? 200 : 403 })
}
