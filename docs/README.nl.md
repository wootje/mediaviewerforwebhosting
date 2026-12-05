# MediaViewer 2.1.0 Lite — Nederlandstalige handleiding

MediaViewer is een compacte, zelfstandige PHP-webapplicatie voor het bekijken van afbeeldingen en video's. De map met `index.php` en `index.html` is automatisch de mediaroot. Je kunt de complete applicatie dus zonder configuratiewijzigingen naar een andere map verplaatsen.

![Desktopvoorbeeld](images/desktop-light.png)

*Interfacevoorbeeld uit versie 2.0 Lite met demogegevens. De taalkeuze is nieuw in 2.1.0.*

## Installatie

1. Download het installatiearchief `MediaViewer-2.1.0-Lite-release.zip` via GitHub Releases.
2. Maak bij een update een back-up van de oude applicatiebestanden.
3. Pak het archief uit in de gewenste mediamap, inclusief de submap `ajax/`.
4. Laat je bestaande foto's en video's staan. Beveilig de hele map op webserverniveau als deze privébestanden bevat.
5. Open `index.php` via HTTP(S). `index.html` is eveneens mogelijk; `index.php` biedt aanvullende HTTP-beveiligingsheaders.

PHP 8.1 of hoger en Fileinfo zijn vereist. PHP 8.4 is eerder getest; PHP 8.5 is beoogd compatibel maar niet apart getest. Geen database, cronjob, FFmpeg of schrijfbare cachemap vereist.

## Taal kiezen

MediaViewer start in het Engels. Open de taalkeuze rechtsboven en kies **English**, **Nederlands**, **Español**, **Deutsch**, **Français** of **简体中文** (vereenvoudigd Chinees). Je browser onthoudt de keuze. Bij het wisselen blijven je map, filters, selectie en voorbeeld actief. Ook meldingen, getallen en datums schakelen mee. De ingebouwde videobediening gebruikt de taalinstellingen van je browser.

## Functies

- Drie compacte panelen: mappen, bestanden en voorbeeld.
- Navigatie via Hoofdmap, Omhoog, Terug en Ververs in de Nederlandse interface.
- Zoeken binnen de huidige map, filter op type en sortering A–Z/Z–A.
- 50, 100 of 200 regels per paneel; standaard 100.
- Alleen de huidige map wordt gescand. Browsercache: 60 seconden, maximaal 12 mappen en 50.000 items totaal.
- Foto's en video's worden pas geladen na selectie; bestandsgrootte en wijzigingsdatum via Info.
- Grote weergave, vorige/volgende, fotodiavoorstelling (4 seconden), Origineel en toetsenbordbediening.
- Licht en donker thema; responsive indeling voor kleinere schermen.
- HTTP Range-ondersteuning voor video's, afhankelijk van browsercodec.

## Prestaties en beperkingen

De oorspronkelijke technische notities melden bij 10.000 lege testbestanden en 500 mappen in één map een JSON-respons van 175.023 bytes en 30,6 ms mediane lokale responstijd (10 metingen). Deze cijfers zijn niet opnieuw gemeten bij het samenstellen van het GitHub-pakket en geven geen garantie voor productieprestaties. Een niet-gecachete map vereist nog een volledige lijstscan. Actieve videostreams kosten PHP-capaciteit en bandbreedte. Er zijn geen automatische thumbnails, conversie, recursieve zoekindex of ingebouwde login.

## Beveiliging

Gebruik HTTPS, schakel directory listing uit en beveilig de hele map inclusief statische bestanden via webserverauthenticatie of IP-toegangscontrole. Gebruik uitsluitend vertrouwde media en maak de bestanden waar mogelijk alleen-lezen voor PHP. Plaats geen vertrouwelijke configuratie of scripts naast media. De beveiliging van de PHP-endpoints verhindert niet dat de webserver statische bestanden rechtstreeks aanbiedt. Zie [SECURITY.md](../SECURITY.md).

## Afbeeldingen

[Licht thema](images/desktop-light.png) · [Donker thema](images/desktop-dark.png) · [Mobiel](images/mobile.png) · [Videospeler](images/video-player.png) · [Grote weergave](images/large-view.png)

Deze vijf offline voorbeelden tonen de compacte indeling uit versie 2.0 Lite.
