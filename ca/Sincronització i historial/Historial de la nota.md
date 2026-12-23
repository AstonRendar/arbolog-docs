---
title: Historial de la nota
translation-of: Sync and history/Note history
aliases: [Historial, Historial de versions, Recuperació de fitxers]
---

Arbolog guarda dos tipus d'historial de cada nota.

## Historial (de Git)

Cada sincronització fa un commit dels teus canvis, així que totes les versions sincronitzades
d'una nota són al repositori. Obre la pestanya **Historial** del panell lateral per veure la llista
de versions de la nota oberta, la més nova primer. Cadascuna mostra la descripció (la teva, o una
com ara `Update Home and Glossary`: consulta
[[Com funciona la sincronització#Automàticament o a mà]]), la data i l'autor.

- Selecciona una versió per llegir-la.
- Tria **Restaurar aquesta versió** per recuperar-la. El text restaurat es converteix en un canvi
  nou, així que la versió que has substituït també es queda a l'historial.

L'historial apareix després de la primera sincronització, i només a les caixes versionades. És el
mateix a tots els dispositius, perquè viu al repositori.

### Notes eliminades

Una nota eliminada es queda a l'historial del repositori un cop s'ha sincronitzat l'eliminació.
Per recuperar-la, fes servir la *Recuperació de fitxers*, explicada a continuació, mentre en durin
les instantànies, o recupera-la amb Git o a GitHub.

## Recuperació de fitxers (instantànies en aquest dispositiu)

Com el connector principal *File recovery* d'Obsidian, Arbolog fa una instantània local d'una nota
cada vegada que la deses, com a màxim una cada cinc minuts per nota, i conserva les instantànies
set dies. Això cobreix els canvis fets entre sincronitzacions i els de les caixes que no estan
versionades.

Executa **Obre la recuperació de fitxers** des de la [[Ordres i dreceres|paleta d'ordres]]:

1. Filtra i tria una nota. Les notes que ja no existeixen surten marcades com a *eliminada*.
2. Tria una instantània per llegir-la.
3. Tria **Restaura** per tornar-la a escriure al fitxer.

Les instantànies es desen a la carpeta de dades d'Arbolog, fora de la caixa. No se sincronitzen
mai ni entren mai en cap commit.
