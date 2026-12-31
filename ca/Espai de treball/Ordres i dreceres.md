---
title: Ordres i dreceres
translation-of: Workspace/Command palette and hotkeys
aliases: [Paleta d'ordres, Dreceres, Ordres amb barra, Ordres]
---

## Paleta d'ordres

Prem `Cmd/Ctrl+P`, o tria el botó de la paleta a la barra lateral, per veure totes les ordres
d'Arbolog. Escriu una part del nom d'una ordre per filtrar la llista; només cal que les lletres
surtin en ordre. Prem Retorn per executar l'ordre ressaltada.

Si no has escrit res, la paleta mostra primer les ordres **fixades**, després les que has fet
servir més recentment i després la resta pel nom. **Fixa** i **Deixa de fixar** mantenen una ordre
a dalt de tot o la'n treuen. Les ordres fixades es desen a `.obsidian/command-palette.json`, com a
Obsidian.

Cada ordre mostra la seva drecera, si en té. Les ordres que actuen sobre una nota (cercar, taules,
plegar, plantilles, diapositives…) només surten quan hi ha una nota oberta.

### Ordres amb barra

En una nota, escriu `/` al començament d'una paraula per tenir les mateixes ordres en un menú al
costat del cursor. Continua escrivint per filtrar i després prem Retorn.

## Dreceres

Obre [[Ajustos]] → **Dreceres de teclat**, o executa *Dreceres de teclat* des de la paleta, per
veure i canviar la tecla de cada ordre. Les ordres més habituals ja en tenen una.

- **Filtra les ordres** per trobar-ne una.
- Prem una drecera, o **Sense drecera** en una ordre que no en tingui, i després les tecles que
  vulguis.
- **+** afegeix una altra drecera a una ordre.
- La **×** del costat d'una drecera la treu.
- **Restaura** (↺) recupera les dreceres per defecte d'una ordre.
- Si una altra ordre té la mateixa drecera, Arbolog et diu quina.

Una drecera necessita `Ctrl`, `Alt` o `Cmd`, perquè una lletra sola és text. Les tecles de funció
(`F1`, `F2`…) serveixen soles.

Les dreceres es desen al fitxer `.obsidian/hotkeys.json` de la caixa, amb els identificadors
d'ordre d'Obsidian quan Obsidian té la mateixa ordre, de manera que les dreceres que defineixes a
Obsidian funcionen a Arbolog i a l'inrevés. `Mod` vol dir `Cmd` a macOS i `Ctrl` als altres
sistemes.

Consulta [[Dreceres de teclat]] per veure les predeterminades.

## Totes les ordres

| Ordre | Drecera per defecte |
|---|---|
| Obre una nota | `Mod+O` |
| Obre la paleta d'ordres | `Mod+P` |
| Cerca a tots els fitxers | `Mod+Maj+F` |
| Sincronitza ara | `Mod+S` |
| Tanca la pestanya actual | `Mod+W` |
| Vés a la pestanya següent / a la pestanya anterior | `Ctrl+Tab` / `Ctrl+Maj+Tab` |
| Nota nova | `Mod+N` |
| Carpeta nova | `Mod+Maj+N` |
| Nova base, Nou llenç |  |
| Obre la nota d'avui | `Mod+Maj+D` |
| Crea una nota única |  |
| Obre una nota aleatòria |  |
| Divideix a la dreta, Divideix cap avall |  |
| Tria la branca | `Mod+Maj+B` |
| Obre la vista de graf | `Mod+G` |
| Gestiona els espais de treball |  |
| Obre la recuperació de fitxers |  |
| Ajustos | `Mod+,` |
| Dreceres de teclat |  |
| Les meves caixes | `Mod+Maj+O` |
| Desar a GitHub |  |
| Posa nom a aquesta versió | `Mod+Maj+S` |
| Cerca a la nota | `Mod+F` |
| Cerca i substitueix | `Mod+Alt+F` |
| Marca o desmarca la tasca | `Mod+L` |
| Negreta | `Mod+B` |
| Cursiva | `Mod+I` |
| Ratllat | `Mod+Maj+X` |
| Ressaltat | `Mod+Maj+H` |
| Codi | `Mod+Maj+C` |
| Insereix un enllaç | `Mod+K` |
| Text normal; Títol 1 a 6 | `Mod+Alt+0`; `Mod+Alt+1` a `Mod+Alt+6` |
| Llista numerada | `Mod+Maj+7` |
| Llista amb pics | `Mod+Maj+8` |
| Citació | `Mod+Maj+9` |
| Insereix una taula, Suprimeix la taula |  |
| Afegir, moure, duplicar o suprimir una fila o una columna d'una taula; ordenar per una columna; alinear-la |  |
| Canvia entre editar i vista prèvia | `Mod+E` |
| Alterna la vista en viu i el mode font | `Mod+Maj+E` |
| Plega o desplega, Plega-ho tot, Desplega-ho tot |  |
| Fusiona el fitxer actual amb un altre…, Extreu la selecció actual… |  |
| Insereix una plantilla | `Mod+Alt+T` |
| Insereix una imatge | `Mod+Alt+I` |
| Inicia la presentació |  |
| Comença o atura l'enregistrament d'àudio | `Mod+Maj+R` |
| Mou a una finestra nova (ordinador) |  |
| Exporta a PDF (ordinador) | `Mod+Maj+P` |
