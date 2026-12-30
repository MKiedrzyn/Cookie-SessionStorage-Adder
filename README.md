# Cookie and Session Storage Adder

Set up a repeatable test state in Chrome without entering values in DevTools every time. The extension applies predefined values to the active tab and reloads it.

![Cookie-SessionStorage-Adder](https://github.com/user-attachments/assets/73d2922d-e166-46d4-8726-1024f1776ba1)

## Configure a test scenario

Edit [popup.js](popup.js) before loading the extension. For example, to test an onboarding flow, adapt these sample values to the keys your application reads.

```js
const cookiesToAdd = [{ name: 'onboarding', value: 'complete' }]
sessionStorage.setItem('tourSeen', 'true')
```

Keep the cookie list and the storage call in their respective handlers or scopes. Use test values only. Keep real session tokens out of source control.

## Install and use

1. Download or clone this repository and open `chrome://extensions`.
2. Enable **Developer mode**, choose **Load unpacked** and select the folder containing [manifest.json](manifest.json).
3. Open the test page and click the extension icon. Choose **Add cookies** to apply the cookie list or **Set session storage** to update the current tab’s storage.
4. After the page reloads, verify the values in the **Application** panel in Chrome DevTools. Reload the extension after changing its configuration.

## How it works

[popup.html](popup.html) provides two buttons. The Manifest V3 extension requests `activeTab`, `cookies` and `scripting` permissions and host access to `<all_urls>`. It uses the active tab URL for cookies and runs the storage update in the page context. Both actions are triggered manually.
