# NMAG111 – pokrytí

Balíček obsahuje **135 karet**: 72 definic, 32 formulací vět a 31 důkazů. Podkladem jsou skripta Barto–Tůma, verze 30. 9. 2025, `sources/LA_skripta.pdf`; vazby na konkrétní místa jsou v `card_sources.csv`.

## Rozsah

Karty pokrývají vybrané definice a výsledky z kapitol 1–7. Doplněny byly zejména existence a doplnění báze, dimenze podprostoru, rovnost řádkové a sloupcové hodnosti, Frobeniova věta, součty a průniky, direktní součet, maticový popis lineárních zobrazení, izomorfismy, duální prostor a základní vlastnosti determinantů. Věta 6.40 je bez důkazu podle místního přehledu zkouškových požadavků.

Tento soupis není dokladem úplného pokrytí všech zkoušených výsledků: zejména ještě zbývá jednotlivě posoudit další tvrzení o hodnosti a výsledky o permutacích. Karta parametrizace řešení má nový samostatný důkaz. Dříve uživatelem odstraněné karty ke komplexním číslům, větě 3.11 a větě 4.50 zůstávají vynechány. Motivace, drobný tisk a části mimo zkoušku nejsou automaticky zařazovány. Podle místního přehledu jsou §5.7 a §5.5.3 informativní, §5.8 a §7.5–7.6 mimo zkoušku.

## Posouzení pokrytí semestru

Balíček zasahuje do všech kapitol 1–7, ale nepokrývá celé zkoušené učivo. Kontrola je porovnáním existujících karet s lokálními skripty a místním přehledem požadavků, nikoli novým ověřením webu kurzu.

- **Kapitola 2:** základní definice, eliminace a parametrizace řešení jsou zastoupeny.
- **Kapitola 3:** chybí cílené pokrytí modulární aritmetiky a těles \(\mathbb Z_p\) (§3.3). Věta 3.11 byla dříve uživatelem odstraněna; neobnovovat ji automaticky. Důkaz této věty je ve skriptech drobným tiskem.
- **Kapitola 4:** definice jednostranných inverzí jsou zahrnuty, ale charakterizace levé a pravé invertovatelnosti pro obdélníkové matice (tvrzení 4.74 a 4.77) samostatně chybějí; karta 050 řeší čtvercový případ. Explicitní výsledek o inverzi trojúhelníkové matice (4.100) také chybí; požadavky žádají mu porozumět. Věta 4.50 byla dříve uživatelem odstraněna; karta 023 pokrývá příbuznou parametrizaci nad reálnými čísly.
- **Kapitola 5:** hlavní témata jsou zastoupena včetně Steinitzovy, Frobeniovy a dimenzních vět. Nerovnosti pro hodnost součinu (tvrzení 5.92) nemají samostatnou kartu a užívají se nepřímo v souvisejících argumentech. Úplnost ostatních výsledků závisí na posouzení, co lze snadno odvodit.
- **Kapitola 6:** jsou zahrnuty definice, matice zobrazení, skládání a inverze, jádro a obraz, izomorfismy i duální prostor; důkaz věty 6.40 je vynechán podle požadavků. Ne každé dílčí tvrzení skript je samostatně testováno.
- **Kapitola 7:** definice permutace a parity jsou zahrnuty, ale rozklad na nezávislé cykly a jeho jednoznačnost (tvrzení 7.3) a odůvodnění dobře definované parity v balíčku samostatně chybějí. Základní determinantové výsledky jsou zastoupeny. §7.5 a §7.6 nejsou podle místních požadavků zkoušeny.

## Pořadí a identifikátory

Řádky jsou seskupeny podle kapitol a důkazy následují po formulacích; ID jsou trvalá a nově přidaná ID jsou `NMAG111-083` až `NMAG111-135`. Historické jednorázové přečíslování před tímto rozšířením již nelze z tohoto souboru zpětně napravit. Při dalším přidávání určovat nové ID podle nejvyššího čísla v registru `card_sources.csv`, včetně položek `REMOVED`.
