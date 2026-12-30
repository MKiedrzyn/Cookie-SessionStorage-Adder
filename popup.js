document.addEventListener('DOMContentLoaded', async () => {
	const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })

	const cookiesToAdd = [
		{
			// Add your test cookies here.
			name: 'cookieName',
			value: 'cookieValue',
		},
	]

	document.getElementById('addAllCookies').addEventListener('click', async () => {
		for (const cookie of cookiesToAdd) {
			await chrome.cookies.set({
				url: tab.url,
				name: cookie.name,
				value: cookie.value,
			})
		}
		await chrome.tabs.reload(tab.id)
	})

	document.getElementById('addToSessionStorage').addEventListener('click', async () => {
		await chrome.scripting.executeScript({
			target: { tabId: tab.id },
			func: () => {
				// Set the session storage key and value here.
				sessionStorage.setItem('SessionStorageName', 'SessionStorageValue')
			},
		})
		await chrome.tabs.reload(tab.id)
	})
})
