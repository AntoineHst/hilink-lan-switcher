// ==UserScript==
// @name         Huawei E3372 LAN IP changer
// @namespace    https://github.com/antoine/huawei-e3372-lan-ip-tool
// @version      1.0.0
// @description  Change rapidement l'IP LAN (HiLink) sur E3372 WebUI en un clic
// @match        http://192.168.*.1/*
// @grant        none
// ==/UserScript==
(function() {
  'use strict';
  function run() {
    const cur = prompt("Plage actuelle ? 192.168.?.1 (défaut 8)", "8");
    if (!cur) return;
    const dst = prompt("Nouvelle plage ? 192.168.?.1 (ex: 9 ou 10)", "9");
    if (!dst) return;

    const base = "http://192.168." + cur + ".1";
    const newBase = "http://192.168." + dst + ".1";

    fetch(base + "/api/webserver/SesTokInfo")
      .then(r => r.text())
      .then(t => {
        const xml = new DOMParser().parseFromString(t, "text/xml");
        const ses = xml.querySelector("SesInfo").textContent;
        const tok = xml.querySelector("TokInfo").textContent;

        const body =
          `<?xml version="1.0" encoding="UTF-8"?>` +
          `<request>` +
          `<DnsStatus>1</DnsStatus>` +
          `<DhcpStartIPAddress>192.168.${dst}.100</DhcpStartIPAddress>` +
          `<DhcpIPAddress>192.168.${dst}.1</DhcpIPAddress>` +
          `<accessipaddress></accessipaddress>` +
          `<homeurl>hi.link</homeurl>` +
          `<DhcpStatus>1</DhcpStatus>` +
          `<DhcpLanNetmask>255.255.255.0</DhcpLanNetmask>` +
          `<SecondaryDns>192.168.${dst}.1</SecondaryDns>` +
          `<PrimaryDns>192.168.${dst}.1</PrimaryDns>` +
          `<DhcpEndIPAddress>192.168.${dst}.200</DhcpEndIPAddress>` +
          `<DhcpLeaseTime>86400</DhcpLeaseTime>` +
          `</request>`;

        return fetch(base + "/api/dhcp/settings", {
          method: "POST",
          headers: {
            "Content-Type": "text/xml; charset=UTF-8",
            "__RequestVerificationToken": tok,
            "X-Requested-With": "XMLHttpRequest",
            "Referer": base + "/html/index.html",
            "Cookie": ses
          },
          body
        });
      })
      .then(() => {
        setTimeout(() => { location.href = newBase; }, 6000);
        alert("IP appliquée. La page va basculer sur " + newBase + " dans ~6s.");
      })
      .catch(e => alert("Erreur (souvent normal si la clé redémarre): " + e));
  }

  // UI: bouton flottant
  const btn = document.createElement('button');
  btn.textContent = "Changer IP LAN (E3372)";
  Object.assign(btn.style, {
    position: 'fixed', zIndex: 99999, right: '16px', bottom: '16px',
    padding: '10px 14px', borderRadius: '8px', border: 'none',
    boxShadow: '0 2px 8px rgba(0,0,0,0.25)', cursor: 'pointer'
  });
  btn.onclick = run;
  document.body.appendChild(btn);
})();