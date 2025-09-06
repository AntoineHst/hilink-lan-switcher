# Huawei E3372 HiLink – LAN IP Changer (No Flash)

> Change l'adresse IP LAN (et la plage DHCP) directement via l'API WebUI Huawei. **Aucun flash**, **aucun jailbreak**. Testé sur E3372h-320 (et compatible WebUI similaires).

## ⚠️ Avertissement
- Tu es responsable de tes équipements. Ce projet modifie la config LAN/DHCP via l'API officielle de la WebUI.
- Pendant l'application, la clé coupe/recharge le LAN → le navigateur peut afficher `ERR_NETWORK_CHANGED/RESET`. C'est **normal**.
- Si tu te bloques, un **reset matériel 10–15s** sur la clé rétablit `192.168.8.1` (DHCP 192.168.8.x).

## Ce que ça fait
- Lit `SesTokInfo` (session + token CSRF) via `GET /api/webserver/SesTokInfo`.
- Applique la nouvelle IP LAN + DHCP via `POST /api/dhcp/settings`.
- Valeurs par défaut proposées : `cur=8` → `dst=9` (ou 10/11...).

## Utilisation – 3 options

### 1) Bookmarklet (recommandé)
Copie **tout le contenu** de `dist/bookmarklet.txt` (il commence par `javascript:`), crée un **favori** dans ton navigateur, colle-le dans l'URL du favori.  
Ensuite, sur l'onglet **http://192.168.8.1** (connecté), clique le favori et suis les invites.

### 2) Console navigateur (manuel)
- Ouvre `http://192.168.8.1`, connecte-toi en admin.
- Ouvre la **Console** (F12 → Console) et colle le contenu de `src/change-ip.js`.
- Réponds aux 2 invites (`cur` puis `dst`).

### 3) Userscript (Tampermonkey/Violentmonkey)
- Installe `userscript/huawei-e3372-lan-ip.user.js` dans Tampermonkey.
- Va sur `http://192.168.8.1` → un **bouton flottant** "Changer IP LAN (E3372)" apparaît.
- Clique, entre `cur` et `dst`, laisse la redirection faire le reste.

## Compatibilité
- Conçu pour **E3372 HiLink** (ex. `E3372h-320` WebUI 11.x). Peut fonctionner sur d'autres WEBUI Balong.
- Doit être exécuté **depuis le même origin** (`http://192.168.x.1/*`). Pas de HTTPS sur ces pages.
- Si la clé est en **mode stick (non-HiLink)** → pas d'interface Web → non concerné.

## Dépannage rapide
- **`ERR_NETWORK_CHANGED` / `Failed to fetch` après POST** : normal pendant l'applique; rouvre la nouvelle IP (`http://192.168.<dst>.1`).  
- **Pas d'IP** (169.254.x.x) : attribue temporairement `192.168.8.100/24` à l'interface Windows, puis tente `http://192.168.8.1`.  
- **Conflits multi-clés** : configure **une seule clé** à la fois. Isole les autres (ou désactive les autres interfaces).  
- **Retour usine** : bouton **RESET** 10–15s pendant l'alimentation.

## Exemples de plages DHCP
- `192.168.9.100` → `192.168.9.200` (passerelle `192.168.9.1`)
- `192.168.10.100` → `192.168.10.200` (passerelle `192.168.10.1`)

## Licence
MIT © 2025 Antoine
