# Rule proposals

## P-001: Zachovat uživatelské formulace a strukturu

- Problém: Při přenosu úprav z Anki byly uživatelovy formulace nahrazeny formálnějšími a samostatné poznámky sloučeny; byla také odstraněna uživatelem přidaná podmínka.
- Původ: NMAG111-008, NMAG111-013, NMAG111-026 a NMAG111-139.
- Rozsah: všechny předměty.
- Cíl: `AGENTS.md`, sekce Learning from user feedback.
- Navržené přesné znění: „Zachovávej uživatelské úpravy, jejich intuitivní formulaci a členění. Pokud se zdají matematicky chybné nebo nejasné, upozorni na konkrétní problém a navrhni opravu; úpravu svévolně nenahrazuj.“

## P-002: Pojmenované axiomy se symbolickými kvantifikátory

- Problém: U definice tělesa byly některé axiomy sloučeny a jiné neměly název; slovní kvantifikace znesnadňovala přehledné porovnání podmínek.
- Původ: NMAG111-026; uživatel požaduje názvy typu „Asociativita sčítání“, samostatné pojmenované položky a zápis pomocí `\forall`, `\exists` a dvojtečky.
- Rozsah: definice soustavami axiomů v NMAG111; obdobný problém se může týkat zejména axiomatické definice vektorového prostoru (NMAG111-052). Přímá oprava NMAG111-026 byla výslovně vyžádána; obecné pravidlo zatím není schváleno.
- Cíl: `NMAG111/AGENTS.md`, sekce Formatting.
- Navržené přesné znění: „U definic zadaných soustavou axiomů uveď každý axiom v samostatné položce s názvem používaným ve zdroji. Kvantifikaci zapisuj pomocí `\forall` a `\exists`, s dvojtečkou před vlastní podmínkou, místo slovních formulací ‚pro každé‘ a ‚existuje‘. Zachovej pořadí a matematický obsah axiomů podle zdroje.“
