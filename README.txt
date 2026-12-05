MediaViewer 2.1.0 Lite — installatie en technische notities

INSTALLATIE
Pak de ZIP uit in de map die als mediaroot dient, inclusief ajax/.
Vervang bestaande MediaViewer-bestanden. Laat de mediabestanden ongemoeid.
Open index.php of index.html via HTTP(S). Geen database, cron, absolute paden,
externe bibliotheken of schrijfbare cachemap nodig. PHP 8.1+ met Fileinfo.
Getest met PHP 8.4. PHP 8.5 is beoogd, niet afzonderlijk getest.

TAAL
Engels is standaard. Kies rechtsboven Engels, Nederlands, Spaans, Duits,
Frans of vereenvoudigd Chinees. De browser onthoudt je keuze.
De taalwissel laat je huidige map, filters en voorbeeld actief.
De standaardvideobediening volgt de taalinstellingen van je browser.

WERKING
- Alleen de huidige map wordt gescand, niet de onderliggende mappen.
- De API retourneert twee compacte lijsten met namen. Er zijn geen MIME-probes,
  groottes of datums tijdens het bladeren; wel noodzakelijke type/symlinkchecks.
- Sorteren, zoeken (huidige map) en paginering draaien in de browser.
- Standaard 100 regels per paneel; kies 50/100/200.
- Tijdelijke browsergeheugencache: 60 seconden, maximaal 12 mappen en 50.000
  items totaal. Ververs om wijzigingen direct op te halen.
- Details worden pas opgehaald via Info. Media alleen na selectie.
- Video preload=metadata, geen automatisch afspelen. HTTP Range-ondersteuning.
- Privé browsercache voor media gedurende 60 seconden; ETag-hervalidatie.
- Dia's: foto's in de huidige gefilterde lijst, interval 4 seconden.
- Pijltoetsen: vorig/volgend bestand. Escape: grote weergave sluiten.
- Geen automatische thumbnails, transcoding, recursieve zoekindex of achtergrondtaken.
- Originele afbeeldingen blijven ongewijzigd; grote foto's kosten nog steeds
  bandbreedte. Video's moeten een browsercompatibele codec hebben.
- Zeer grote afzonderlijke mappen kosten nog een volledige naamlijstscan en
  JSON-overdracht. PHP is betrokken bij actieve mediastreams; voor veel gelijktijdige
  kijkers kan de webserver worden ingericht om geautoriseerde media zelf te sturen.

BEVEILIGING
Geen ingebouwde login. Beveilig de hele map inclusief statische bestanden via
webserverauthenticatie of IP-toegangscontrole. Gebruik HTTPS, schakel directory
listing uit, gebruik uitsluitend vertrouwde mediabestanden, maak de map voor PHP
alleen-lezen en plaats geen vertrouwelijke configuratie of scripts naast media.
PHP blokkeert verborgen bestanden, symlinks, paden buiten de root en niet-toegestane
media. Dit voorkomt NIET dat de webserver statische bestanden rechtstreeks serveert.
De browsercache kan recent bekeken bestanden lokaal bewaren; voor gevoelige
bestanden vervang de media Cache-Control header door private, no-store.

EERDERE TESTS (2.0 LITE)
PHP 8.4 syntax, Node JS syntax, HTTP op submap, 10.000 lege testbestanden en 500
mappen, speciale tekens, details, traversal/symlinks, MIME-blokkade, HTTP 206/416,
ETag 304 en MP4 range getest. 175.023 bytes JSON, mediaan 30,6 ms op lokale
PHP-testserver (10 metingen, synthetische dataset). Geen productiebenchmark.
Chromium-visuele test geblokkeerd door lokale browserpolicy. Interface op werkelijke
apparaten en video-afspeelervaring moeten nog worden gecontroleerd.
