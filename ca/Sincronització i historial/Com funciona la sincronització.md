---
title: Com funciona la sincronització
translation-of: Sync and history/How sync works
aliases: [Sincronització, Sincronitzar]
---

Cada caixa és un repositori Git. Arbolog converteix els teus canvis en commits i els intercanvia
amb el repositori remot (normalment a GitHub), de manera que tots els dispositius acaben tenint
les mateixes notes. No has d'executar mai Git.

## Quan sincronitza Arbolog

- **Automàticament**, cada 5 minuts per defecte. Canvia l'interval a [[Ajustos]]
  (*Sincronitzar cada … minuts*); `0` desactiva la sincronització automàtica.
- **Quan ho demanes**, amb **Sincronitzar** a la part de baix de la barra lateral, `Cmd/Ctrl+S`
  o l'ordre *Sincronitza ara*.

Els canvis es desen al disc 600 ms després que deixis d'escriure, tant si després se sincronitza
com si no.

## Automàticament o a mà

**Pujar els canvis**, a [[Ajustos]], decideix quan surten els teus canvis d'aquest dispositiu:

- **Automàticament** (per defecte): cada sincronització els puja. Arbolog descriu cada versió
  segons el que ha canviat, com ara `Update Home, Glossary and 3 more`. Per marcar un moment
  important, tria **Posa nom a aquesta versió** (l'etiqueta de la part de baix de la barra
  lateral) i digues què has fet.
- **Quan premi el botó**: els canvis esperen fins que triïs **Puja els canvis**. Arbolog et
  pregunta *Què has fet?* i fa servir la resposta com a descripció; deixa-la buida perquè Arbolog
  descrigui els canvis. Els canvis dels teus altres dispositius continuen arribant sols, però
  només mentre no tinguis res pendent.

Les descripcions són el que veus a l'[[Historial de la nota]] i a GitHub.

## Què fa una sincronització

1. **Desa** els canvis pendents de totes les finestres obertes.
2. **Fa un commit** de tot el que ha canviat (fitxers nous, editats, amb el nom canviat i
   eliminats), amb la teva descripció o una de feta a partir dels canvis. A sota hi posa el nom
   del dispositiu. Els fitxers que surten al `.gitignore` en queden fora.
3. **Baixa** la branca del remot.
4. **Fusiona**: si només ha canviat un costat, Arbolog passa a la versió més nova. Si han canviat
   tots dos, els fusiona en un commit anomenat `Merge remote changes`. Quan tots dos costats han
   canviat la mateixa nota, Arbolog conserva les dues versions: consulta [[Conflictes]].
5. **Puja** el resultat. Si mentrestant un altre dispositiu ha pujat canvis, Arbolog torna al pas
   3, fins a tres vegades.
6. **Actualitza** totes les notes obertes que han canviat.

Les descripcions que escriu Arbolog i els noms dels fitxers en conflicte són sempre en anglès,
sigui quin sigui l'idioma de l'aplicació, perquè tots els dispositius escriguin els mateixos noms.

## L'estat de la sincronització

A la part de baix de la barra lateral:

- **N pendents**: fitxers canviats des de l'últim commit.
- **només local**: la caixa no té remot, així que les sincronitzacions només fan commits en
  aquest dispositiu.
- **Sense versionar**: la caixa encara no és un repositori Git.
- **Desar a GitHub**, en tots dos casos: consulta [[Caixes#Desar una caixa a GitHub]].
- **El nom de la branca**, per exemple *main*: la branca actual. Fes-hi clic per [[Branques|canviar de branca]].
- **Sincronitzant…** mentre dura una sincronització.

## Què no fa mai Arbolog

- No força mai la pujada, ni reescriu l'historial, ni reinicia o descarta els teus canvis.
- No escriu mai marcadors de conflicte `<<<<<<<` a les teves notes.
- No puja mai un fitxer de més de 100 MB (el límit de GitHub): la sincronització s'atura i diu
  quin fitxer és, perquè el puguis treure de la caixa.

## Errors

- Els errors d'**autenticació** (sense testimoni, testimoni rebutjat) aturen la sincronització de
  seguida: torna a iniciar la sessió o corregeix el testimoni
  ([[Iniciar la sessió amb GitHub]], [[Altres servidors Git i testimonis]]).
- Els errors de **xarxa** només fan fallar aquella sincronització. Arbolog ho torna a provar a
  l'interval següent, i mentrestant els teus canvis estan segurs al disc i en commits locals.

Consulta [[Resolució de problemes]] per veure tots els missatges.

## Notes canviades fora d'Arbolog

Arbolog vigila la carpeta de la caixa. Si una altra aplicació (o una sincronització) canvia una
nota oberta i no tens canvis sense desar, l'editor la torna a carregar. Si estaves escrivint,
guanyen els teus canvis i es desen a sobre del fitxer; l'altra versió continua a
l'[[Historial de la nota]] si ja se n'havia fet un commit.

## De qui són els commits

Arbolog fa servir la identitat de Git configurada per al repositori o per al teu usuari
(`git config user.name` i `user.email`). Si no n'hi ha cap, els commits se signen com a
`Arbolog <arbolog@localhost>`.
