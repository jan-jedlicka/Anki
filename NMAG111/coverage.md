# NMAG111 – pokrytí

Stav k 8. 12. 2026: **237 záznamů** v `cards.csv`, pokrytí do konce kapitoly 4 v rozsahu místních požadavků ke zkoušce. Číslování odpovídá skriptům Barta–Tůmy, verze 30. 9. 2025. Každý záznam má konkrétní sekci a stranu v `card_sources.csv`.

| Rozsah | ID | Pokrytí |
| --- | --- | --- |
| Kapitola 1 – potřebné předpokládané znalosti | 001–055 | Geometrické vektory, přímky a roviny, komplexní čísla, zobrazení, injektivita, surjektivita, bijektivita, skládání a inverze. Samostatně se nezkouší, ale použití se předpokládá. |
| §2.2–2.5 – zásadní zkoušená látka | 057–088 | Lineární soustavy, aritmetické vektory, elementární úpravy, matice, odstupňovaný tvar a pivoty, Gaussova eliminace, hodnost a bázové sloupce, řešitelnost, substituce a parametry, geometrie řešení a lineární kombinace. |
| §3.2–3.3 a potřebná definice 3.1 | 094–121 | Binární operace, všechny axiomy tělesa, tvrzení 3.3 včetně všech deseti bodů, dělení se zbytkem, modulární operace, lemma 3.6, tvrzení 3.9–3.10, věta 3.11 a eliminace nad tělesem. |
| §3.4 – zkoušená látka | 122–127 | Charakteristika, věta 3.16, charakteristiky běžných těles a důsledky charakteristiky 2. |
| §4.1 – zásadní látka | 128–142 | Matice nad tělesem, speciální typy, součet, skalární násobek, transpozice a tvrzení 4.11, 4.14, 4.16. |
| §4.2.1–4.2.4 – zásadní látka | 143–173 | Součin s vektorem a součin matic, prvkový a řádkový pohled, nekomutativita, jednotky, distributivita, asociativita, mocniny, transpozice součinu, symetrie AAᵀ a AᵀA, součiny speciálních matic a elementární matice (4.17–4.37). |
| §4.3 – zásadní látka | 174–183 | Homogenní soustava, jádro, rozdíl a součet řešení, věta 4.50 a konstrukce směrových vektorů parametrického řešení. |
| §4.4.1–4.4.3 – zásadní látka | 184–199 | Zobrazení určené maticí, kanonické vektory, jednoznačnost matice, linearita, skládání, identita a obecné matice rotace, osové symetrie a ortogonální projekce v rovině. |
| §4.5.1–4.5.6 – zásadní látka | 200–241 | Pravá, levá a oboustranná inverze, jejich konstrukce a charakterizace, regularita, úplná věta 4.88, Gaussova–Jordanova metoda, inverze elementárních matic, inverzní maticové operace, rozklad na elementární matice a řádková ekvivalence (4.71–4.97). |
| Tvrzení 4.100 z §4.5.7 – výslovně požadované | 242–243 | Regularita trojúhelníkové matice s nenulovou diagonálou, trojúhelníkový tvar inverze a zachování jednotkové diagonály, včetně důkazu. |

Přidáno 150 záznamů: 34 ke kapitole 3 a 116 ke kapitole 4. Původních 87 karet i jejich zdrojových vazeb je zachováno beze změny. Celkem 67 definic, 90 formulací vět/tvrzení a 80 samostatných důkazových karet. Definice mají `Add reverse=true`, ostatní `false`; jde o řádky CSV, nikoli počet výsledných obousměrných karet v Anki. Tagy obsahují pouze typ a číslo kapitoly. Zkouškový význam je v `Extra`; důkazy mají strategii a sbalený formální důkaz, věty sbalené vysvětlení předpokladů.

## Rozsah a omezení

- Motivace §3.1 není přepisována; definice binární operace 3.1 je zahrnuta jako nutný předpoklad. §3.5 (další příklady těles a kvaterniony) je vynechán.
- Důkazy tvrzení 3.3, lemmatu 3.6 a věty 3.11 jsou ve skriptech malým písmem; osm odpovídajících důkazových karet je označeno jako doplňující, samostatně nezkoušené. Jejich formulace zůstávají zkoušené. Důkaz vlastností modulárních operací před tvrzením 3.9 je běžným písmem a není takto vyřazen.
- Úvodní aplikace kapitoly 4, §4.2.5 (dyadický rozvoj), §4.2.6 (aplikace), §4.2.7 (blokové násobení), doplňující §4.4.4 (duální zobrazení) a LU rozklad včetně věty 4.101 nejsou zařazeny. Z §4.5.7 je zahrnuto výslovně požadované tvrzení 4.100. Jednotlivé numerické příklady se nepřepisují; obecné geometrické vzorce §4.4 jsou zahrnuty.
- Pět úloh ke kapitolám 3–4 v `sources/testy/dukazove_ulohy.pdf` je pokryto obecnými tvrzeními a samostatnými důkazy: netělesovost Z₂₁, jednoznačnost matice zobrazení, inverze součinu, trojúhelníková inverze a tvar všech řešení. Speciální číselné varianty netvoří duplicitní karty. Tento zdroj sám uvádí, že nejde o vyčerpávající seznam; úplnost vůči neexistujícímu samostatnému seznamu zkouškových otázek nelze potvrdit.
- Důkazy jsou stručnými přepisy nebo přímými odvozeními podle postupu ve skriptech; některé skripta ponechávají jako cvičení. Základní věta algebry a tvrzení 3.4 nemají ve zdroji důkaz. Důkaz věty 2.20 a obecná nezávislost hodnosti a bázových sloupců na průběhu eliminace jsou odloženy na později. Nejsou vydávány za pokryté. Kapitoly 5 a vyšší dosud nemají karty.

## Nesrovnalosti

- `AGENTS.md` má nadpis NMIN105 a převzatý odkaz na číslování prezentací; soubor nebyl měněn, kapitoly se řídí skripty.
- Na s. 54 je ve druhém cyklu eliminace uveden „první“ místo druhého pivotního řádku; karta 070 používá správný postup. V úvodu důkazu 2.10 (s. 47) tvrzení o změně nejvýše jedné rovnice pomíjí prohození; karta 064 tento případ řeší zvlášť.
- V důkazu 3.3(1), s. 75, je komutativita sčítání omylem označena (S3), správně (S4). Karta 098 používá správnou vlastnost bez chybného čísla axiomu.
- V úvodu důkazu 4.100, s. 136, text z regularity Rᵀ přechází k regularitě R⁻¹ před doložením existence inverze. Karta 243 dokazuje existenci a tvar inverze přímo převodem na jednotku pomocí trojúhelníkových elementárních matic.

## ID a kontrola

Odstraněné zůstávají `NMAG111-056` (§2.1) a `NMAG111-089` až `NMAG111-093` (§2.6–2.7). Tato ID nesmějí být znovu přidělena. ID 001–055 byla dříve obnovena pro stejné původní karty; v tomto rozšíření se nemění. Další nové ID bude nejméně `NMAG111-244`.

Ověřeno: UTF-8 CSV se šesti poli, jedinečná ID, žádné shodné otázky ani osiřelé zdrojové vazby, vyvážené HTML a MathJax, správné přepínače obrácení a tagy. Nové karty byly porovnány s místním PDF a kontrolovány proti osnově číslovaných tvrzení. Import a vzhled přímo v Anki nebyly vyzkoušeny.
