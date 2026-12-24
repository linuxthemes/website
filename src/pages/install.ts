const RAW_BASE =
	'https://raw.githubusercontent.com/linuxthemes/base/refs/heads/base'

export async function GET() {
	const response = await fetch(`${RAW_BASE}/install`)
	if (!response.ok) {
		throw new Error(
			`Unable to fetch install script from linuxthemes/base (${response.status})`,
		)
	}
	const script = await response.text()
	return new Response(script, {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' },
	})
}
