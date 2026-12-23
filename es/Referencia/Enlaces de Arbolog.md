---
title: Enlaces de Arbolog
translation-of: Reference/Arbolog links
aliases: [URI, Enlaces profundos]
---

Otras aplicaciones pueden abrir Arbolog con enlaces `arbolog://`, como los enlaces `obsidian://` de Obsidian. Úsalos en un
lanzador, un acceso directo, un gestor de tareas o una página web.

## Abrir una nota

```
arbolog://open?vault=Notas&file=Proyectos/Plan
```

- **`vault`**: el nombre de la carpeta de la bóveda. Tiene que ser la bóveda abierta o una de
  [[Bóvedas#Mis bóvedas|Mis bóvedas]].
- **`path`**: en lugar de `vault`, la ruta completa de la carpeta de la bóveda:
  `arbolog://open?path=/Users/me/Notas&file=Plan`.
- **`file`**: la nota, por nombre o por ruta, con o sin `.md`. Sin él, se abre solo la bóveda.

## Buscar

```
arbolog://search?vault=Notas&query=tag:%23pendiente
```

Abre la bóveda y ejecuta la [[Buscar|búsqueda]] indicada en `query`.

## Codificación

Los valores tienen que ir codificados para URL: un espacio es `%20`, `#` es `%23` y `/` puede quedarse como está.
`Proyectos/Lista de tareas` se convierte en `file=Proyectos/Lista%20de%20tareas`.

En Linux y Windows, Arbolog registra el esquema `arbolog://` al arrancar; abre Arbolog una vez después de instalarlo.
