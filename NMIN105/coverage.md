# Pokrytí NMIN105

Aktualizováno 27. 11. 2026.

V `cards.csv` je 198 kartiček v češtině: 98 definic, 51 vět/tvrzení a 49 samostatných důkazů. Na výslovné přání uživatele byly všechny kartičky přečíslovány podle aktuálního pořadí řádků na `NMIN105-001` až `NMIN105-198`. Pořadí kapitol, obsah kartiček i přiřazení zdrojů zůstaly zachovány; nic nebylo smazáno.

Každá kartička má referenci v `card_sources.csv` (`ID,Source`), včetně fyzických stran PDF počítaných od 1. Značky tvoří pouze typ (`Definice`, `Věta`, `Důkaz_věty`) a číslo kapitoly podle první číslice prezentace. Pole `Extra` nových kartiček rozlišuje výslovné zkouškové otázky od doplňujících tvrzení přednášek a uvádí upřesnění. „Doplňující“ neznamená vyloučené ze zkoušky: oficiální seznam sám není vyčerpávající.

| Kapitola | Nové věty/tvrzení | Nové důkazy | Pokrytí novými kartičkami |
| --- | ---: | ---: | --- |
| 1 | 2 | 1 | Dirichletův princip; znění malé Fermatovy věty |
| 2 | 17 | 17 | Vlastnosti zobrazení; počty n-tic, zobrazení, permutací a podmnožin; odhady faktoriálu; Pascalova identita; binomická věta; sudé/liché podmnožiny; výběry s opakováním; inkluze a exkluze; surjekce; šatnářka; Eulerova funkce |
| 3 | 5 | 5 | Narozeninová úloha s obecným řešením; úplná pravděpodobnost; Bayesův vzorec; linearita střední hodnoty; indikátorová metoda |
| 4 | 15 | 15 | Princip sudosti; Havel–Hakimi; sudý případ odhadu pro graf bez trojúhelníků; převod sledu na cestu; uzavřené i otevřené eulerovské tahy; mocniny matice sousednosti; listy; charakterizace stromů i pro nekonečné grafy; počet hran stromu; rekurence počtu koster; orientované stupně; vyváženost a souvislost; problém kotouče |
| 5 | 12 | 11 | Skládání a inverze relací; třídy ekvivalence a rozklady; odhad počtu neizomorfních grafů; reprezentace uspořádání inkluzí; minimální prvek; konečné lineární rozšíření; dlouhé a široké; rozklady na antiřetězce; znění Dilworthovy věty; Erdős–Szekeres |

Důkazy mají zvlášť strategii a formální argument; jejich přední strana opakuje předpoklady a závěr, takže jsou použitelné samostatně. K větným kartičkám není připojen důkaz ve stejném poli. Důkazy nejsou přidány k malé Fermatově větě a Dilworthově větě, protože je dodané prezentace neuvádějí. U Eulerovy funkce je důkaz v přednášce zadán jako úloha; kartička obsahuje rozepsané odvození z již doloženého principu inkluze a exkluze. U poznámky o otevřeném eulerovském tahu je obdobně rozepsáno odvození z věty o uzavřeném tahu.

## Oficiální zkouškové otázky

- Pokryty věty a důkazové otázky z dostupných prezentací: binomická věta, oba odhady faktoriálu, inkluze a exkluze, šatnářka, Eulerova funkce, narozeniny, úplná pravděpodobnost a Bayes, linearita střední hodnoty, skóre grafu, eulerovské grafy, orientovaná souvislost, kotouč, charakterizace stromů, třídy ekvivalence, reprezentace uspořádání inkluzí, dlouhé a široké, Erdős–Szekeres.
- Doplněna rekurence počtu koster požadovaná společně s definicí kontrakce a vztahy potřebné pro přehledové otázky o zobrazeních, binomických koeficientech, stupních, stromech a uspořádáních. Přehledy lze sestavit ze stávajících definičních a nových větných kartiček; nejsou zavedeny další typy kartiček.
- Kvůli chybějícím prezentacím zůstávají přeskočeny otázky o rovinnosti (včetně Eulerovy formule, obou odhadů hran a platónských těles), barvení (včetně věty o pěti barvách) a Ramseyově teorii. Platí také pro příslušné definice a přehledové otázky. Celý seznam zkoušky proto dosud není pokryt.
- Supremum a infimum jsou uvedeny v sylabu, ale dostupná prezentace je nedefinuje; zůstávají nepokryty. Nekonečné lineární rozšíření je v prezentaci zmíněno s axiomem výběru, ale bez rozvedeného důkazu; nové kartičky dokazují konečnou verzi.

## Upřesnění a kontrola

Konvence pro skládání relací a eulerovské grafy zůstávají zachovány. Doplněné předpoklady a nepřesné formulace prezentací jsou popsány v `sources/README.md` a u dotčených kartiček. Zejména jsou ošetřeny nulové jmenovatele, krajní případy redukce skóre, konečnost orientované eulerovské věty a minimální počet bloků v rozkladech uspořádání.

Ověřeno: striktní čtení obou CSV v UTF-8, správné počty polí, 198 unikátních ID i předních stran, reference právě pro každé ID, existence zdrojů a rozsahy jejich stran, pouze povolené značky, oddělovače a závorky MathJax, struktura všech 49 nových důkazů. Nové formulace a argumenty byly zkontrolovány vůči dodaným přednáškám a oficiálním otázkám. Obsah původních 98 definic nebyl upravován; změnila se pouze jejich ID podle převodní tabulky.

## Obrácené kartičky

Schéma `cards.csv`: `ID,Front,Back,Reversible?,Extra,Tags`. Sloupec `Reversible?` obsahuje `true` u 98 definic (rozpoznání pojmu z definice) a `false` u 51 vět a 49 důkazů. Jde o logickou značku vhodnosti obráceného zkoušení, nikoli o další typ nebo značku kartičky. Při přidání sloupce byly zachovány všechny původní hodnoty, pořadí, ID a reference. Ověřeno šest polí na řádek, unikátní ID a nezměněné přiřazení zdrojů.
