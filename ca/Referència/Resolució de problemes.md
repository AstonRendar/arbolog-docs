---
title: Resolució de problemes
translation-of: Reference/Troubleshooting
aliases: [Errors, Preguntes freqüents, Problemes]
---

## Missatges d'error

| Missatge | Què cal fer |
|---|---|
| *El repositori necessita un token. Afegeix-lo a Ajustos.* | [[Iniciar la sessió amb GitHub]], o enganxa un token ([[Altres servidors Git i tokens]]). |
| *El repositori no ha deixat entrar Arbolog. …* | Tria **Dona accés a GitHub** i afegeix el repositori a la llista d'*Arbolog Notes Sync*. Si ja hi és, l'accés ha caducat o s'ha revocat: torna a iniciar la sessió ([[Iniciar la sessió amb GitHub#Triar quins repositoris pot fer servir Arbolog]]). |
| *No es pot accedir al repositori. Revisa la connexió.* | No tens connexió o el servidor no funciona. Els teus canvis estan segurs; Arbolog ho torna a provar a la sincronització següent. |
| *Un altre dispositiu no ha parat de modificar el repositori. Torna-ho a provar.* | Diversos dispositius han pujat canvis alhora. Torna a triar **Sincronitzar**. |
| *«…» ocupa més de 100 MB i no es pot sincronitzar.* | Treu aquest fitxer de la caixa, o afegeix-lo al `.gitignore`. GitHub rebutja els fitxers de més de 100 MB. |
| *Aquesta caixa encara no està versionada.* | [[Caixes#Desar una caixa a GitHub\|Desa-la a GitHub]], o fes servir **Versionar aquesta carpeta** a [[Ajustos]]. |
| *«…» no és una adreça de repositori que Arbolog pugui fer servir.* | Fes servir l'adreça HTTPS del repositori, com ara `https://github.com/jo/notes.git`. |
| *El clauer del sistema no està disponible.* | A Linux, instal·la i desbloqueja un clauer compatible amb el Secret Service (GNOME Keyring o KWallet). |
| *El codi d’inici de sessió ha caducat. Torna a començar.* | Torna a triar **Inicia la sessió amb GitHub** i introdueix el codi nou més aviat. |
| *S’ha cancel·lat l’inici de sessió a GitHub.* | L'autorització s'ha rebutjat a GitHub. Torna a començar i tria *Authorize*. |
| *La carpeta de la caixa ja no existeix.* | La carpeta s'ha mogut o eliminat. Obre-la des del lloc nou, o torna a clonar-la. |
| *Aquesta base no és vàlida: …* | El fitxer `.base` té un error de YAML o en una expressió; el missatge diu on. Tria **Edita el fitxer** per corregir-ho ([[Les bases]], [[Fórmules i filtres de les bases]]). |
| *El bloc de propietats no és YAML vàlid; edita’l com a text.* | Corregeix el YAML del començament de la nota, per exemple un espai que falta després de `:` o unes cometes sense tancar. |

## Preguntes

### No veig el meu repositori quan clono

Arbolog només veu els repositoris als quals has deixat accedir *Arbolog Notes Sync*. Tria **Tria
repositoris a GitHub**, afegeix-lo i després tria **Torna a carregar**.

### Ha aparegut una nota amb «(conflict …)» al nom

Dos dispositius han canviat la mateixa nota. No s'ha perdut res: consulta [[Conflictes]] per
fusionar-les.

### Els meus canvis no són a l'altre dispositiu

Mira l'estat de la sincronització a la part de baix de la barra lateral de tots dos dispositius. Si
diu *pendents*, tria **Sincronitzar**. Si diu *només local*, la caixa no té remot:
[[Caixes#Desar una caixa a GitHub|desa-la a GitHub]]. Si la pujada està configurada com a *Quan
premi el botó*, els canvis esperen fins que triïs **Puja els canvis**
([[Com funciona la sincronització#Automàticament o a mà]]).

### macOS diu que Arbolog està malmès

L'aplicació encara no està signada. Executa `xattr -cr /Applications/Arbolog.app` al Terminal i
torna a obrir-la ([[Instal·lar Arbolog]]).

### Els enllaços s'han trencat després de moure notes

Els enllaços només s'actualitzen quan canvies el nom de les notes o les mous dins d'Arbolog (o
d'Obsidian). Per arreglar-los, torna a posar a les notes el nom d'abans i després mou-les a
Arbolog.

### He eliminat una nota per error

Mira a la paperera del sistema o a la carpeta `.trash` de la caixa, segons l'ajust
[[Fitxers i carpetes#Fitxers eliminats|Fitxers eliminats]]. Les versions recents també són a la
**Recuperació de fitxers**, i les versions sincronitzades, al repositori
([[Historial de la nota]]).

## Informar d'un problema

Quan Arbolog falla d'una manera que no pots resoldre, el missatge té un botó **Informa de l'error**.
Obre una incidència a GitHub ja emplenada amb la versió d'Arbolog, el teu sistema i el codi tècnic
de l'error. Explica què estaves fent, revisa-la i envia-la: necessites un compte de GitHub, i la
incidència és pública.

Arbolog no envia res pel seu compte, i l'informe no inclou mai les teves notes, ni els seus noms, ni
les teves carpetes.

Per a qualsevol altra cosa, [obre una incidència](https://github.com/AstonRendar/arbolog/issues) amb
el teu sistema, la versió d'Arbolog i els passos per reproduir-ho.
