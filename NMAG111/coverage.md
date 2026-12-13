# NMAG111 – pokrytí

Balíček obsahuje **151 karet**: 73 definic, 40 formulací vět a 38 důkazů. Výchozím zdrojem jsou skripta Barto–Tůma, verze 30. 9. 2025, `sources/LA_skripta.pdf`; konkrétní vazby jsou v `card_sources.csv`.

## Semestrální kontrola

Dne 12. 12. 2026 byl balíček porovnán s obsahem skript, jejich přehledy klíčových znalostí a [oficiálními požadavky ke zkoušce 2026/27](https://www.karlin.mff.cuni.cz/~stovicek/index.php/cs/2627zs-nmag111-pozadavky), naposledy aktualizovanými 7. 11. 2026. Posouzení důležitosti jednotlivých tvrzení je pedagogický úsudek; nejde o tvrzení, že každá věta či každý příklad ze skript má vlastní kartu.

- **Kapitola 1:** potřebné základní pojmy zobrazení; kapitola se samostatně nezkouší. Dříve odstraněné karty ke komplexním číslům nebyly obnoveny.
- **Kapitola 2:** soustavy, Gaussova eliminace, odstupňovaný tvar a řešitelnost soustav; samostatná karta k parametrizaci řešení a její důkaz byly na přání odstraněny.
- **Kapitola 3:** tělesa, charakteristika a vymezení modulárního počítání; samostatné tvrzení o složeném modulu a jeho důkaz byly na přání odstraněny. Dříve uživatelem odstraněná karta k větě 3.11 o tělesech \(\mathbb Z_p\) nebyla obnovena, a proto tato část zůstává bez samostatné karty. Důkaz věty je navíc ve skriptech drobným písmem a oficiální požadavky jej nezkoušejí.
- **Kapitola 4:** maticové operace, inverze a regularita, nově také pravá a levá invertovatelnost obdélníkové matice (4.74, 4.77). Dříve odstraněná karta k větě 4.50 nebyla obnovena.
- **Kapitola 5:** podprostory, obaly, nezávislost, báze, dimenze a hodnost včetně odhadu hodnosti součinu, Frobeniovy věty, dimenze jádra a obrazu a dimenze součtu a průniku.
- **Kapitola 6:** lineární zobrazení, jejich matice, skládání a inverze, změny bází včetně endomorfismů, jádro a obraz, izomorfismy, prostor zobrazení a duál. Věta 6.40 je bez důkazu podle oficiálních požadavků.
- **Kapitola 7:** permutace včetně rozkladu na nezávislé cykly a dobře definované parity, determinant a jeho vlastnosti, determinant součinu, Cramerovo pravidlo, rozvoj a adjungovaná matice.

Nezařazují se samostatně motivační a doplňkové části; §4.2.5–4.2.7 a §5.5.3, §5.7–5.8 a §7.5–7.6 nejsou podle uvedených požadavků běžnou zkoušenou látkou. Důkaz věty o LU rozkladu se nevyžaduje; tvrzení 4.100 se má pochopit; jeho samostatná karta a důkaz byly na přání odstraněny. §7.1 poskytuje základ pro výpočty malých reálných determinantů, které karty samy nenahrazují.

## Poznámky k výběru a zdrojům

Karta 088 zavádí matici přechodu podle §5.4.2 před obecnou maticí lineárního zobrazení; přechodová matice je tam definována přímo pomocí souřadnic. Její značení je na kartě vysvětleno; později ji lze chápat jako matici identity. Název karty 110 říká „lineární obal forem“, neboť pouhá závislost všech uvedených forem není ekvivalentní jejímu tvrzení.

Ve skriptech v úvodu důkazu tvrzení 4.100 stojí po zdůvodnění regularity \(R^T\) formulace o regularitě \(R^{-1}\), jejíž existence je v tom místě zatím dokazována. Samostatná karta s důkazem byla následně odstraněna.

## Identifikátory

Dílčí revize zpětné vazby 13. 12. 2026: doplněno schéma inverzního zobrazení (009), pojmenovány a symbolicky kvantifikovány jednotlivé axiomy tělesa (026), doplněno omezení rozměrů při levé invertovatelnosti (047), oddělen bod o řešitelnosti pro každou pravou stranu od surjektivity (139) a odpovídajícím způsobem upraven úplný důkaz (140). Počet karet ani jejich ID se nemění.

Řádky jsou seskupeny podle kapitol a důkazy následují po formulacích. ID jsou trvalá; poslední přidělené je `NMAG111-157`. Další nové ID určovat podle nejvyššího čísla v `card_sources.csv`, včetně případných položek `REMOVED`. Historické jednorázové přečíslování před tímto rozšířením již nelze z tohoto souboru zpětně napravit.
