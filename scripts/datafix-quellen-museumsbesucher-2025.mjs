// museumsbesucher auf die Gesamterhebung 2025 nachgezogen — einmaliger Lauf, 2026-12-24.
//
// Anlass: Die Pressemitteilung des Instituts für Museumsforschung und des
// Deutschen Museumsbunds vom 17. 12. 2026 löst den Rücklauf 2024 ab. Seite 1:
// „An der Erhebung beteiligten sich 4.812 der insgesamt über 6.600
// angeschriebenen Museen. Sie meldeten für das Jahr 2025 insgesamt 109,1 Mio.
// Besuche“. Maschinell auf der Quellseite gefunden (zitate-pruefen.mjs).
//
// Geändert:
//   - Beschreibung: „2024 antworteten 4.592 von über 6.500“ → „für 2025
//     antworteten 4.812 von über 6.600“. Sonst nichts: Eintrittspreise und
//     getrennt erfasste Ausstellungshäuser stehen auch in der neuen Mitteilung
//     („durchschnittlich gemeldete Eintrittspreis lag 2025 bei 5,95 Euro“;
//     „Von den 495 angeschriebenen Ausstellungshäusern übermittelten 305“).
//   - Die Mitteilung zu 2024 ist ersetzt, nicht ergänzt: Sie stützte nur den
//     Rücklauf 2024, und der steht nicht mehr in der Beschreibung.
//   - Seite des Instituts erneut gelesen, `checked` erneuert. Sie stützt weiter,
//     was die neue Mitteilung nicht nennt: „Seit 1981 führt das IfM jährliche
//     statistische Erhebungen an allen deutschen Museen“ und die Auswertung
//     „(Museumsarten, Bundesländer, Trägerschaften, Größenklassen etc.)“.
//
// Unverändert: available_from 1981 (kein Beleg für ein anderes Startjahr),
// Codes, Lizenz, Format. Die Öffnungsbegründung läuft über
// apply-begruendungen.mjs (begruendungen-nachzug-2026-12.json): „Ausgewiesen
// wird je Haus, Museumstyp und Jahr“ steht in keiner der beiden Quellen; die
// Institutsseite nennt die Auswertung nach Strukturmerkmalen, und so heißt es jetzt.
//
// Aufruf aus dem Repo-Wurzelverzeichnis: node scripts/datafix-quellen-museumsbesucher-2025.mjs

import { readFileSync, writeFileSync } from 'node:fs';

const CHECKED = '2026-12-24';
const ID = 'museumsbesucher';
const ALT = 'Angeschrieben werden alle bekannten Museen, 2024 antworteten 4.592 von über 6.500.';
const NEU = 'Angeschrieben werden alle bekannten Museen, für 2025 antworteten 4.812 von über 6.600.';

const SOURCES = [
  {
    title: 'Museumsstatistik – Statistische Gesamterhebung',
    publisher: 'Institut für Museumsforschung (SMB)',
    url: 'https://www.smb.museum/museen-einrichtungen/institut-fuer-museumsforschung/aufgaben/museumsstatistik/',
    checked: CHECKED,
    supports: 'jährliche Erhebung seit 1981; Auswertung nach Museumsart, Bundesland, Trägerschaft und Größenklasse',
  },
  {
    title: 'Pressemitteilung: Besuchszahlen der Museen und Ausstellungshäuser 2025 ganz nah am Niveau von 2019, Depots stehen unter Druck',
    publisher: 'Institut für Museumsforschung / Deutscher Museumsbund',
    url: 'https://www.museumsbund.de/wp-content/uploads/2026/12/besuchszahlen-der-museen-und-ausstellungshaeuser-2025-ganz-nah-am-niveau-von-2019-depots-stehen-unter-druck.pdf',
    checked: CHECKED,
    supports: 'Rücklauf für 2025: 4.812 von über 6.600 angeschriebenen Museen; Eintrittspreise werden erhoben; Ausstellungshäuser getrennt erfasst',
  },
];

const path = 'public/data/sector_kultur.json';
const data = JSON.parse(readFileSync(path, 'utf8'));
let node = null;

(function walk(n) {
  if (n.id === ID && n.level === 4) node = n;
  (n.children ?? []).forEach(walk);
})(data);

if (!node) { console.error(`nicht gefunden: ${ID}`); process.exit(1); }
const d = node.details;
if (!d.description.includes(ALT)) {
  console.error('Beschreibung enthält den erwarteten Alttext nicht — schon gelaufen oder geändert?');
  process.exit(1);
}
d.description = d.description.replace(ALT, NEU);
d.sources = SOURCES;

writeFileSync(path, JSON.stringify(data, null, 2) + '\n');
console.log(`${ID}: Beschreibung und Quellen nachgezogen`);
