# NMAG111 – zdroje

Lokální výběr ověřený 8. 12. 2026, pro kurz 2026/27. Původní web: https://www.karlin.mff.cuni.cz/~stovicek/index.php/cs/2627zs-nmag111

## Navržené pořadí zdrojů

Pro přesný matematický obsah:

1. Zadaná skripta Barta a Tůmy: [LA_skripta.pdf](LA_skripta.pdf), původní místní soubor ponechán beze změny. Verze nebyla nově porovnána s webem.
2. Aktuální oficiální materiály kurzu: upřesnění, řešená cvičení, vysvětlení kvízů a dostupné záznamy.
3. Oficiální starší zkoušky a midtermy, přednostně s oficiálním řešením; respektovat jejich původní rok a variantu předmětu.
4. Další univerzitní materiály, ověřené vůči terminologii kurzu.
5. Matfyz Wiki a studentské podklady jako vodítko k primárním zdrojům.

Rozsah určují aktuální požadavky a plán kurzu; sylabus SIS dává širší přehled. Rozpory hlásit, nikoli tiše slučovat. Nově byly lokálně pořizovány pouze kategorie 2 a 3 a sylabus/stránky rozsahu.

Toto je návrh nové priority: `../AGENTS.md` zatím obsahuje původní odlišné instrukce pro NMIN105. Jeho úpravu zablokovala automatická kontrola oprávnění; tento README je nepřepisuje.

## Místní obsah

- [Sylabus SIS](sylabus.md), [požadavky ke zkoušce](pozadavky_ke_zkousce.md), [přehled kurzu](kurz_2026-27.md) a [pokyny k midtermům](midtermy.md): stručné české parafráze s původními odkazy, ne úplné přepisy.
- [kurz_2026-27/](kurz_2026-27/): 26 PDF zadání/řešení ke 13 cvičením, devět PDF řešení kvízů a archivní sbírka přímočarých úloh 2014/15. Historická sbírka není vydání 2026/27.
- [testy/](testy/): midterm z 15. 12. 2016 (historický kód NMAG101), vzorové řešení midtermu z 15. 12. 2021 (NMAG111), vzor zápočtového testu 2022/23, řešení prvního midtermu z 18. 11. 2026 a výběr důkazových úloh. Nejde o kompletní archiv zkoušek. Rok cesty odkazu se u některých vzorů liší od roku na titulní straně.
- [Index přednášek](prednasky_odkazy.md): zbývající archivní a doprovodné odkazy. Nedostupné odkazy na současné záznamy (HTTP 403) byly odstraněny. Obsah archivních videí nebyl posouzen.
- [source_manifest.csv](source_manifest.csv): cesta, původní URL, datum získání, stav, velikost a SHA-256 každého nově uloženého dokumentu. Slouží pro identifikaci zdroje; nenahrazuje vazby karta–zdroj v `card_sources.csv`.

## Omezení a rozpory

- Česká a anglická anotace SIS nejsou synchronní; souhrn vychází z českého sylabu.
- Sylabus uvádí Vandermondovu matici, zatímco aktuální požadavky vylučují §7.5 ze zkoušky. Podrobné požadavky určují examinabilitu.
- Části mohou být publikovány před termínem výuky; dostupnost souboru sama neznamená, že už byla látka probrána.
- Ostatní literatura, wiki, studentské balíčky a obsah domácích úkolů nebyly nově stahovány. Online zdroje se mohou později změnit.

## Podklady použité pro karty kapitol 1–2

Dne 8. 12. 2026 původně vzniklo 93 záznamů k prvním dvěma kapitolám. Po upřesnění požadavku jsou ponechány potřebné předpokládané znalosti kapitoly 1 (55 záznamů, ID 001–055) a zkoušené §2.2–2.5 (32 záznamů, ID 057–088), celkem 87. Odstraněné zůstávají pouze motivační §2.1 a doplňující §2.6–2.7 (ID 056 a 089–093); tato ID se nesmějí přidělit novým kartám. Obnovení kapitoly 1 zachovává původní ID stejných karet. Podrobnosti eviduje `../coverage.md`. Matematickým zdrojem je místní `LA_skripta.pdf`, na titulní straně **Libor Barto a Jiří Tůma, verze z 30. září 2025**. Odkazy v `../card_sources.csv` uvádějí sekce a tištěné strany (v použitém PDF se shodují s pořadím stran). Text PDF nebyl měněn. Aktuální stránka požadavků byla při tvorbě ověřena; kapitola 1 je předpokládaná znalost, §2.2–2.5 zásadní látka a §2.1, §2.6–2.7 informativní.

Při zpracování zjištěno: překlep v označení pivotního řádku ve druhém cyklu eliminace na s. 54 a nepřesná úvodní věta o počtu změněných rovnic v důkazu 2.10 na s. 47. Karty používají správné postupy a podrobnosti eviduje `../coverage.md`. Důkaz základní věty algebry není ve zdroji uveden; důkaz věty 2.20 a jednoznačnost hodnosti a bázových sloupců jsou odloženy na později. Rozpracované příklady v §1.5 nebyly domýšleny.

## Rozšíření karet do kapitoly 4

Dne 8. 12. 2026 přidáno **150 záznamů** (ID 094–243): 34 ke kapitole 3 a 116 ke kapitole 4, celkem nyní 237. Původních 87 záznamů a jejich vazby zůstaly beze změny. Zdrojem jsou stejná skripta, zejména §3.2–3.4 a §4.1–4.5; definice 3.1 je nutným předpokladem. Textová extrakce použitá při práci byla porovnána s aktuálním místním PDF a shoduje se. Rozsah vychází z místního přehledu `pozadavky_ke_zkousce.md` a jeho uloženého originálu ověřeného téhož dne; v tomto rozšíření nebylo provedeno nové stahování ani změna PDF.

Vynechány jsou motivace, §3.5, §4.2.5–4.2.7, doplňující duální zobrazení a LU rozklad. Z §4.5.7 je podle požadavků zařazeno tvrzení 4.100 s důkazem. Osm malým písmem psaných důkazových karet kapitoly 3 je označeno jako doplňující. Pět úloh kapitoly 3–4 v `testy/dukazove_ulohy.pdf` je pokryto odpovídajícími obecnými tvrzeními a důkazy; jejich vazby navíc odkazují na číslo úlohy. Seznam není vyčerpávající a starší testy neurčují současný rozsah.

Nově zaznamenané nepřesnosti skript: chybný odkaz na axiom komutativity v důkazu 3.3(1), s. 75, a předčasné užití R⁻¹ v úvodu důkazu 4.100, s. 136. Karty obsahují správné argumenty; podrobnosti a hranice pokrytí jsou v `../coverage.md`. Důkaz tvrzení 3.4 není ve skriptech uveden a nebyl doplněn z jiného zdroje.
