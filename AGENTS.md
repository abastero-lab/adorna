# ADORNA · instrucións para axentes

Estas instrucións valen para calquera axente de IA que traballe neste repositorio (Claude Code, Codex, Gemini…).

## Que é
ADORNA é un simulador docente de FP Confección e Moda (Confección industrial, UD3) para organizar a produción dun lote: operacións, postos, persoas, tempos e custo. Úsao o alumnado no navegador, en ordenador, tableta e móbil.

## Ficheiros
- `index.html` — a app enteira nun só ficheiro: HTML, CSS e JavaScript en liña.
- `miniguia-alumnado.pdf` — guía para o alumnado; ten que corresponder coa versión da app.
- `formulario/` — capturas e mapa das partes da mesa para o formulario de suxestións.
- `README.md`, `LICENSE` — presentación e licenza CC BY-NC-SA 4.0.

## Regras
- **Todo en galego**: textos da app, comentarios, mensaxes de commit e respostas.
- **Un só ficheiro, sen dependencias**: nada de librarías, CDN, fontes externas nin paso de compilación. A app ten que funcionar sen conexión, aberta directamente ou dende Moodle.
- **`main` é o que ve o alumnado**: GitHub Pages publica `main` en https://abastero-lab.github.io/adorna/. Traballa noutra rama e non subas a `main` sen permiso.
- **Datos do alumnado**: o traballo gárdase só no `localStorage` do navegador e expórtase/impórtase como `.json`. Non cambies o formato gardado sen manter a compatibilidade cos casos xa descargados.
- **Versión**: a versión actual (p. ex. `v5.4`) vese na cabeceira de `index.html` (`ADORNA · v5.4`). Os comentarios do CSS tipo `/* v5.3 … */` marcan en que versión se engadiu ese bloque: non os cambies. Ao subir de versión, revisa a cabeceira e o README, e avisa se a miniguía queda desfasada.

## Antes de dar un cambio por bo
1. O JavaScript ten que compilar. En Claude Code faino soa a comprobación de `.claude/hooks/`; noutros axentes, extrae o `<script>` e compróbao (por exemplo con `node --check`).
2. Proba a app en tres anchos: móbil (~390 px), tableta (~820 px) e ordenador (~1440 px). Os solapamentos en pantallas estreitas foron o fallo máis repetido. As regras para pantallas estreitas van ao final do CSS para gañar ás de arriba.
3. Comproba que o modo claro e o escuro se ven ben, e que a impresión non se rompe (`@media print`).
