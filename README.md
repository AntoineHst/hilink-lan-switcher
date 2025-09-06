# Huawei E3372 HiLink – LAN IP Changer (No Flash)

> Change LAN IP address (and DHCP range) directly via Huawei WebUI API. **No flash**, **no jailbreak**. Tested on E3372h-320 (and similar WebUI compatible devices).

## ⚠️ Warning
- You are responsible for your equipment. This project modifies LAN/DHCP configuration via the official WebUI API.
- During application, the modem cuts/reloads LAN → browser may display `ERR_NETWORK_CHANGED/RESET`. This is **normal**.
- If you get locked out, a **hardware reset 10–15s** on the modem restores `192.168.8.1` (DHCP 192.168.8.x).

## What it does
- Reads `SesTokInfo` (session + CSRF token) via `GET /api/webserver/SesTokInfo`.
- Applies new LAN IP + DHCP via `POST /api/dhcp/settings`.
- Default values suggested: `cur=8` → `dst=9` (or 10/11...).

## Usage – 3 options

### 1) Bookmarklet (recommended)
Copy **all content** from `dist/bookmarklet.txt` (starts with `javascript:`), create a **bookmark** in your browser, paste it in the bookmark URL.  
Then, on the **http://192.168.8.1** tab (logged in), click the bookmark and follow prompts.

### 2) Browser console (manual)
- Open `http://192.168.8.1`, log in as admin.
- Open the **Console** (F12 → Console) and paste the content of `src/change-ip.js`.
- Answer the 2 prompts (`cur` then `dst`).

### 3) Userscript (Tampermonkey/Violentmonkey)
- Install `userscript/huawei-e3372-lan-ip.user.js` in Tampermonkey.
- Go to `http://192.168.8.1` → a **floating button** "Change LAN IP (E3372)" appears.
- Click, enter `cur` and `dst`, let the redirection do the rest.

## Compatibility
- Designed for **E3372 HiLink** (ex. `E3372h-320` WebUI 11.x). May work on other Balong WebUI.
- Must be executed **from same origin** (`http://192.168.x.1/*`). No HTTPS on these pages.
- If modem is in **stick mode (non-HiLink)** → no Web interface → not applicable.

## Quick troubleshooting
- **`ERR_NETWORK_CHANGED` / `Failed to fetch` after POST**: normal during application; reopen the new IP (`http://192.168.<dst>.1`).  
- **No IP** (169.254.x.x): temporarily assign `192.168.8.100/24` to Windows interface, then try `http://192.168.8.1`.  
- **Multi-modem conflicts**: configure **one modem** at a time. Isolate others (or disable other interfaces).  
- **Factory reset**: **RESET** button 10–15s while powered.

## DHCP range examples
- `192.168.9.100` → `192.168.9.200` (gateway `192.168.9.1`)
- `192.168.10.100` → `192.168.10.200` (gateway `192.168.10.1`)

## License
MIT © 2025 Antoine
