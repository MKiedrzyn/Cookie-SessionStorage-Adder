# Cookie and Session Storage Adder

I built this extension because I kept typing the same values into Chrome DevTools during testing. Now I can set cookies or update session storage with a click. The tab reloads automatically.

![Cookie-SessionStorage-Adder](https://github.com/user-attachments/assets/73d2922d-e166-46d4-8726-1024f1776ba1)

## Configure a test scenario

Edit [popup.js](popup.js) before loading the extension. For example, to test an onboarding flow, adapt these sample values to the keys your application reads.

```js
const cookiesToAdd = [{ name: 'onboarding', value: 'complete' }]
sessionStorage.setItem('tourSeen', 'true')
```

Replace the `cookiesToAdd` list near the top of the file. Put the `sessionStorage.setItem` line inside the existing `func` callback. Use test data only. Never commit real session tokens.

## Install and use

1. Download or clone this repository and open `chrome://extensions`.
2. Enable **Developer mode**, choose **Load unpacked** and select the folder containing [manifest.json](manifest.json).
3. Open the test page and click the extension icon. Choose **Add cookies** to apply the cookie list or **Set session storage** to update the current tab’s storage.
4. After the page reloads, verify the values in the **Application** panel in Chrome DevTools. Reload the extension after changing its configuration.

## How it works

[popup.html](popup.html) provides two buttons. The Manifest V3 extension requests `activeTab`, `cookies` and `scripting` permissions and host access to `<all_urls>`. It only makes changes when you click a button. It sets cookies for the current URL and updates session storage in the active tab.
