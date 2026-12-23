---
title: Enllaços i incrustacions
translation-of: Writing/Links and embeds
aliases: [Wikilinks, Enllaços interns, Incrustacions, Referències a blocs]
---

Els enllaços converteixen una carpeta de notes en una xarxa d'idees. Arbolog entén tant els
wikilinks d'Obsidian com els enllaços Markdown normals, i fa que continuïn funcionant quan canvies
el nom de les notes o les mous.

## Wikilinks

| Escrius | Enllaça amb |
|---|---|
| `[[Pla]]` | la nota *Pla* |
| `[[Pla\|el pla]]` | *Pla*, que es mostra com a «el pla» |
| `[[Pla#Pressupost]]` | l'encapçalament *Pressupost* de *Pla* |
| `[[Pla#^a1b2c3]]` | un bloc (paràgraf, element de llista…) de *Pla* |
| `[[#Pressupost]]` | un encapçalament de la nota actual |
| `[[Projectes/Pla]]` | *Pla* a la carpeta *Projectes*, quan el nom sol és ambigu |

Escriu `[[` i Arbolog suggereix notes mentre escrius (`![[` suggereix qualsevol fitxer). L'enllaç
s'escriu en el format definit a Fitxers i enllaços. Després del nom, escriu `#` per triar un
encapçalament, o `#^` per triar un bloc: quan el bloc encara no té identificador, Arbolog n'hi
afegeix un (`^a1b2c3`) al final.

Un enllaç només necessita el nom de la nota, no la carpeta. Quan diverses notes tenen el mateix
nom, Arbolog tria la que té el camí més curt; afegeix-hi una part de la carpeta per triar-ne una
altra.

## Enllaços Markdown

```markdown
[el pla](Projectes/Pla.md)
[pressupost](Projectes/Pla.md#Pressupost)
[nota germana](./Una%20altra%20nota.md)
[pàgina web](https://example.com)
```

Els camins poden ser relatius a la nota (`./`, `../`). Els espais s'escriuen com a `%20`.

Si Arbolog escriu els enllaços nous com a wikilinks o com a enllaços Markdown, i amb el camí més
curt, relatiu o absolut, es defineix a
[[Fitxers i carpetes#Ajustos de fitxers i enllaços|Fitxers i enllaços]].

## Seguir enllaços

- A l'editor, fes `Cmd/Ctrl+clic` en un enllaç. `Cmd/Ctrl+Maj+clic` l'obre en una pestanya nova i
  `Cmd/Ctrl+Alt+clic` en un panell dividit.
- A **Previsualització**, fes-hi clic. `Cmd/Ctrl+clic` o un clic amb el botó del mig l'obre en una
  pestanya nova.
- Mantén premut `Cmd/Ctrl` i assenyala un enllaç per previsualitzar la nota en una finestra
  emergent. `Esc` la tanca.

Si segueixes un enllaç a una nota que no existeix, es crea on van les notes noves (o a la carpeta
que diu l'enllaç).

## Incrustacions

Posa `!` davant d'un enllaç per mostrar-ne el contingut dins de la nota:

| Escrius | Mostra |
|---|---|
| `![[Pla]]` | la nota sencera |
| `![[Pla#Pressupost]]` | una secció |
| `![[Pla#^a1b2c3]]` | un bloc |
| `![[foto.png]]` | una imatge |
| `![[xerrada.mp3]]`, `![[demo.mp4]]`, `![[article.pdf]]` | un reproductor d'àudio, un reproductor de vídeo, un PDF |
| `![[Projectes.base]]` | una [[Les bases\|base]] |

Les notes incrustades poden incrustar altres notes, fins a tres nivells. Per obrir un PDF en una
pàgina concreta, afegeix `#page=N`: `![[article.pdf#page=3]]`. Consulta
[[Imatges, multimèdia i adjunts]] per a les mides i els tipus de fitxer. Quan no es troba el
fitxer, la incrustació ho diu.

## Els enllaços funcionen encara que canviïs noms

Quan canvies el nom d'una nota, una carpeta o un adjunt a Arbolog, o els mous, s'actualitzen tots
els enllaços de la caixa que hi apunten: wikilinks i enllaços Markdown, amb encapçalaments, àlies i
incrustacions inclosos. Consulta [[Fitxers i carpetes#Canviar el nom i moure]].

## On es veuen els enllaços

- [[Enllaços entrants i sortints]]: què enllaça la nota i què enllaça ella, més les mencions del
  seu títol que encara no són enllaços.
- [[Vista de graf]]: totes les notes i tots els enllaços com un mapa.
