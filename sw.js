// ------------------------------------------------------------
// Offline-Speicher (Service Worker) der Website.
//
// Das ist eine VORLAGE: npm run build setzt Version und Dateiliste ein
// (werkzeuge/offline-app.js) und legt das Ergebnis als dist/sw.js ab.
// Im Entwicklungsserver läuft er nicht.
//
// So arbeitet er:
// - Beim ersten Besuch lädt er alle Dateien des Spiels und legt sie auf dem
//   Gerät ab. Danach startet das Spiel auch ohne Internet.
// - Das Spiel kommt immer aus diesem Speicher – alle Dateien passen also
//   sicher zusammen, auch bei schlechtem WLAN.
// - Gibt es online eine neue Version, lädt er sie im Hintergrund komplett
//   herunter. Sie startet dann beim nächsten Öffnen des Spiels.
// ------------------------------------------------------------

const VERSION = "f4de2ef6351e";
const DATEIEN = [
  "assets/index-BBF89gQJ.js",
  "assets/index-Y2GEdPMQ.css",
  "favicon.svg",
  "grafik/ausruestungswand-seite.svg",
  "grafik/ausruestungswand-vorn.svg",
  "grafik/buero/aktenregal.svg",
  "grafik/buero/buerostuhl.svg",
  "grafik/buero/holz.svg",
  "grafik/buero/licht.svg",
  "grafik/buero/pflanze.svg",
  "grafik/buero/schreibtisch.svg",
  "grafik/buero/teppich.svg",
  "grafik/buero/trikot.svg",
  "grafik/figur/hinten-0.svg",
  "grafik/figur/hinten-1.svg",
  "grafik/figur/hinten-2.svg",
  "grafik/figur/hinten-3.svg",
  "grafik/figur/hinten-4.svg",
  "grafik/figur/hinten-5.svg",
  "grafik/figur/hinten-6.svg",
  "grafik/figur/hinten-7.svg",
  "grafik/figur/hinten-steht.svg",
  "grafik/figur/seite-0.svg",
  "grafik/figur/seite-1.svg",
  "grafik/figur/seite-2.svg",
  "grafik/figur/seite-3.svg",
  "grafik/figur/seite-4.svg",
  "grafik/figur/seite-5.svg",
  "grafik/figur/seite-6.svg",
  "grafik/figur/seite-7.svg",
  "grafik/figur/seite-steht.svg",
  "grafik/figur/traegt-flach-hinten-0.svg",
  "grafik/figur/traegt-flach-hinten-1.svg",
  "grafik/figur/traegt-flach-hinten-2.svg",
  "grafik/figur/traegt-flach-hinten-3.svg",
  "grafik/figur/traegt-flach-hinten-4.svg",
  "grafik/figur/traegt-flach-hinten-5.svg",
  "grafik/figur/traegt-flach-hinten-6.svg",
  "grafik/figur/traegt-flach-hinten-7.svg",
  "grafik/figur/traegt-flach-hinten-steht.svg",
  "grafik/figur/traegt-flach-seite-0.svg",
  "grafik/figur/traegt-flach-seite-1.svg",
  "grafik/figur/traegt-flach-seite-2.svg",
  "grafik/figur/traegt-flach-seite-3.svg",
  "grafik/figur/traegt-flach-seite-4.svg",
  "grafik/figur/traegt-flach-seite-5.svg",
  "grafik/figur/traegt-flach-seite-6.svg",
  "grafik/figur/traegt-flach-seite-7.svg",
  "grafik/figur/traegt-flach-seite-steht.svg",
  "grafik/figur/traegt-flach-vorn-0.svg",
  "grafik/figur/traegt-flach-vorn-1.svg",
  "grafik/figur/traegt-flach-vorn-2.svg",
  "grafik/figur/traegt-flach-vorn-3.svg",
  "grafik/figur/traegt-flach-vorn-4.svg",
  "grafik/figur/traegt-flach-vorn-5.svg",
  "grafik/figur/traegt-flach-vorn-6.svg",
  "grafik/figur/traegt-flach-vorn-7.svg",
  "grafik/figur/traegt-flach-vorn-steht.svg",
  "grafik/figur/traegt-hinten-0.svg",
  "grafik/figur/traegt-hinten-1.svg",
  "grafik/figur/traegt-hinten-2.svg",
  "grafik/figur/traegt-hinten-3.svg",
  "grafik/figur/traegt-hinten-4.svg",
  "grafik/figur/traegt-hinten-5.svg",
  "grafik/figur/traegt-hinten-6.svg",
  "grafik/figur/traegt-hinten-7.svg",
  "grafik/figur/traegt-hinten-steht.svg",
  "grafik/figur/traegt-seite-0.svg",
  "grafik/figur/traegt-seite-1.svg",
  "grafik/figur/traegt-seite-2.svg",
  "grafik/figur/traegt-seite-3.svg",
  "grafik/figur/traegt-seite-4.svg",
  "grafik/figur/traegt-seite-5.svg",
  "grafik/figur/traegt-seite-6.svg",
  "grafik/figur/traegt-seite-7.svg",
  "grafik/figur/traegt-seite-steht.svg",
  "grafik/figur/traegt-vorn-0.svg",
  "grafik/figur/traegt-vorn-1.svg",
  "grafik/figur/traegt-vorn-2.svg",
  "grafik/figur/traegt-vorn-3.svg",
  "grafik/figur/traegt-vorn-4.svg",
  "grafik/figur/traegt-vorn-5.svg",
  "grafik/figur/traegt-vorn-6.svg",
  "grafik/figur/traegt-vorn-7.svg",
  "grafik/figur/traegt-vorn-steht.svg",
  "grafik/figur/vorn-0.svg",
  "grafik/figur/vorn-1.svg",
  "grafik/figur/vorn-2.svg",
  "grafik/figur/vorn-3.svg",
  "grafik/figur/vorn-4.svg",
  "grafik/figur/vorn-5.svg",
  "grafik/figur/vorn-6.svg",
  "grafik/figur/vorn-7.svg",
  "grafik/figur/vorn-steht.svg",
  "grafik/figur/zieht-hinten-0.svg",
  "grafik/figur/zieht-hinten-1.svg",
  "grafik/figur/zieht-hinten-2.svg",
  "grafik/figur/zieht-hinten-3.svg",
  "grafik/figur/zieht-hinten-4.svg",
  "grafik/figur/zieht-hinten-5.svg",
  "grafik/figur/zieht-hinten-6.svg",
  "grafik/figur/zieht-hinten-7.svg",
  "grafik/figur/zieht-hinten-steht.svg",
  "grafik/figur/zieht-seite-0.svg",
  "grafik/figur/zieht-seite-1.svg",
  "grafik/figur/zieht-seite-2.svg",
  "grafik/figur/zieht-seite-3.svg",
  "grafik/figur/zieht-seite-4.svg",
  "grafik/figur/zieht-seite-5.svg",
  "grafik/figur/zieht-seite-6.svg",
  "grafik/figur/zieht-seite-7.svg",
  "grafik/figur/zieht-seite-steht.svg",
  "grafik/figur/zieht-vorn-0.svg",
  "grafik/figur/zieht-vorn-1.svg",
  "grafik/figur/zieht-vorn-2.svg",
  "grafik/figur/zieht-vorn-3.svg",
  "grafik/figur/zieht-vorn-4.svg",
  "grafik/figur/zieht-vorn-5.svg",
  "grafik/figur/zieht-vorn-6.svg",
  "grafik/figur/zieht-vorn-7.svg",
  "grafik/figur/zieht-vorn-steht.svg",
  "grafik/grundriss/ausruestungswand.svg",
  "grafik/grundriss/kasse.svg",
  "grafik/grundriss/lagerregal-klein.svg",
  "grafik/grundriss/lagerregal.svg",
  "grafik/grundriss/schlaegerstaender.svg",
  "grafik/grundriss/schlaegerwand.svg",
  "grafik/grundriss/schleifstation.svg",
  "grafik/grundriss/schlittschuhanprobe.svg",
  "grafik/grundriss/torwartecke.svg",
  "grafik/kasse-hinten.svg",
  "grafik/kasse-seite.svg",
  "grafik/kasse-vorn.svg",
  "grafik/kunden/kunde-01.svg",
  "grafik/kunden/kunde-02.svg",
  "grafik/kunden/kunde-03.svg",
  "grafik/kunden/kunde-04.svg",
  "grafik/kunden/kunde-05.svg",
  "grafik/kunden/kunde-06.svg",
  "grafik/kunden/kunde-07.svg",
  "grafik/kunden/kunde-08.svg",
  "grafik/kunden/kunde-09.svg",
  "grafik/kunden/kunde-10.svg",
  "grafik/kunden/kunde-11.svg",
  "grafik/kunden/kunde-12.svg",
  "grafik/kunden/kunde-13.svg",
  "grafik/kunden/kunde-14.svg",
  "grafik/kunden/kunde-15.svg",
  "grafik/kunden/kunde-16.svg",
  "grafik/lagerregal-klein-seite-rahmen.svg",
  "grafik/lagerregal-klein-seite.svg",
  "grafik/lagerregal-klein-vorn.svg",
  "grafik/lagerregal-seite-rahmen.svg",
  "grafik/lagerregal-seite.svg",
  "grafik/lagerregal-vorn.svg",
  "grafik/lieferung/altpapier.svg",
  "grafik/lieferung/fahrer.svg",
  "grafik/lieferung/hubwagen-gabel.svg",
  "grafik/lieferung/hubwagen-griff.svg",
  "grafik/lieferung/karton-regal-laengs.svg",
  "grafik/lieferung/karton-regal-quer.svg",
  "grafik/lieferung/karton.svg",
  "grafik/lieferung/lieferwagen.svg",
  "grafik/lieferung/palette.svg",
  "grafik/raum/beton.svg",
  "grafik/raum/kundenstopper-offen.svg",
  "grafik/raum/kundenstopper-zu.svg",
  "grafik/schlaegerstaender-seite.svg",
  "grafik/schlaegerstaender-vorn.svg",
  "grafik/schlaegerwand-seite.svg",
  "grafik/schlaegerwand-vorn.svg",
  "grafik/schleifstation-hinten.svg",
  "grafik/schleifstation-seite.svg",
  "grafik/schleifstation-vorn.svg",
  "grafik/schlittschuhanprobe-hinten.svg",
  "grafik/schlittschuhanprobe-seite.svg",
  "grafik/schlittschuhanprobe-vorn.svg",
  "grafik/torwartecke-seite.svg",
  "grafik/torwartecke-vorn.svg",
  "index.html",
  "lizenzen.txt",
  "manifest.webmanifest",
  "symbol/app-180.png",
  "symbol/app-192.png",
  "symbol/app-512.png"
];

const PRAEFIX = 'hockey-shop-';
const SPEICHER = PRAEFIX + VERSION;

// Neue Version: alle Dateien frisch vom Server holen und ablegen
self.addEventListener('install', (ereignis) => {
  ereignis.waitUntil(
    (async () => {
      const speicher = await caches.open(SPEICHER);
      // cache: 'reload' = am Zwischenspeicher des Browsers vorbei, damit keine alte Datei hineinrutscht
      await speicher.addAll(DATEIEN.map((datei) => new Request(datei, { cache: 'reload' })));
      await self.skipWaiting(); // nicht warten, bis alle Fenster mit der alten Version zu sind
    })(),
  );
});

// Neue Version übernimmt: Speicher älterer Versionen löschen
self.addEventListener('activate', (ereignis) => {
  ereignis.waitUntil(
    (async () => {
      const namen = await caches.keys();
      const alt = namen.filter((name) => name.startsWith(PRAEFIX) && name !== SPEICHER);
      await Promise.all(alt.map((name) => caches.delete(name)));
      await self.clients.claim();
    })(),
  );
});

// Jede Anfrage der Seite: zuerst im Speicher nachsehen, nur sonst ins Internet
self.addEventListener('fetch', (ereignis) => {
  const anfrage = ereignis.request;
  if (anfrage.method !== 'GET') return;
  if (new URL(anfrage.url).origin !== self.location.origin) return; // fremde Seiten nicht anfassen

  ereignis.respondWith(
    (async () => {
      const speicher = await caches.open(SPEICHER);
      // Aufruf der Seite selbst (Adresse mit oder ohne index.html) → gespeicherte index.html
      const gesucht = anfrage.mode === 'navigate' ? new URL('index.html', self.location.href).href : anfrage;
      const gespeichert = await speicher.match(gesucht, { ignoreSearch: true });
      return gespeichert ?? fetch(anfrage);
    })(),
  );
});
