class DASHBOARD {
	private root = '/v1'

	HOME = this.root
	PAYMENTS = `${this.root}/wallet`
	HISTORY = `${this.root}/history`
	PROFILE = `${this.root}/profile`
}

export const DASHBOARD_PAGES = new DASHBOARD()
