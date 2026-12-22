# studio

El taller de contenido de [UniverLab](https://univerlab.org): los guiones, los dibujos hechos con código y las herramientas con las que hacemos nuestros videos. Aquí queda el rastro de cada pieza: qué dice, de dónde sale y dónde se publicó.

*The content workshop of UniverLab: scripts, code-drawn scenes and the tools behind our videos. Pieces are in Spanish.*

## Qué hay

| Carpeta | Qué contiene |
|---|---|
| [`METODO.md`](METODO.md) | La receta, paso a paso |
| [`motor/`](motor) | El motor que dibuja, sincroniza con la voz, pone el sonido y renderiza |
| [`piezas/`](piezas) | Cada pieza publicada: guion, textos y, si está dibujada con código, sus escenas |
| [`catalogo.json`](catalogo.json) | Lo mismo en datos: fechas y enlaces |

Una pieza entra aquí después de publicarse, nunca antes.

## Piezas publicadas

| Fecha | Pieza | Dónde |
|---|---|---|
| 2026-12-10 | [TeXForge ahora se llama Letria](piezas/letria-renombre) | [LinkedIn](https://www.linkedin.com/feed/update/urn:li:ugcPost:7536777995274035200) |
| 2026-12-11 | [Las skills van en el binario](piezas/skills-en-binario) | [X](https://x.com/i/status/2131402261213405284) · [Bluesky](https://bsky.app/profile/univerlab.bsky.social/post/3n4fjek2oqe2e) · [LinkedIn](https://www.linkedin.com/feed/update/urn:li:ugcPost:7537167907638693888) |
| 2026-12-16 | [Novena, día 1: ¿Qué significa «el Verbo» en la Novena?](piezas/novena/dia-1) | [YouTube](https://www.youtube.com/watch?v=rX7mKegiBZM) · [X](https://x.com/i/status/2133193599944638970) · [Bluesky](https://bsky.app/profile/univerlab.bsky.social/post/3n4s3ahfqp32x) · [LinkedIn](https://www.linkedin.com/feed/update/urn:li:ugcPost:7538959442109726720) |
| 2026-12-17 | [Canopy 3.3](piezas/canopy-33) | [X](https://x.com/i/status/2133609132301103542) · [Bluesky](https://bsky.app/profile/univerlab.bsky.social/post/3n4uxkelwwv2h) |
| 2026-12-17 | [Novena, día 2: «Potestativo el rehusar»: María podía decir que no](piezas/novena/dia-2) | [YouTube](https://www.youtube.com/watch?v=P5eICPSGTsM) · [X](https://x.com/i/status/2133556179095707741) · [Bluesky](https://bsky.app/profile/univerlab.bsky.social/post/3n4ulq6hdec2z) · [LinkedIn](https://www.linkedin.com/feed/update/urn:li:ugcPost:7539321785754894337) |
| 2026-12-18 | [GitKit y ghScaff 1.0](piezas/gitkit-ghscaff-1.0) | [YouTube](https://www.youtube.com/watch?v=ZWZkDBdQkb8) · [X](https://x.com/i/status/2133938537904877870) · [Bluesky](https://bsky.app/profile/univerlab.bsky.social/post/3n4xamqnfkw2i) · [LinkedIn](https://www.linkedin.com/feed/update/urn:li:ugcPost:7539704080059887616) |
| 2026-12-18 | [Novena, día 3: ¿Qué traemos de fábrica? «Por infusión»](piezas/novena/dia-3) | [YouTube](https://www.youtube.com/watch?v=tkrVyKLj-io) · [X](https://x.com/i/status/2133918559688352116) · [Bluesky](https://bsky.app/profile/univerlab.bsky.social/post/3n4x46x7rha2x) · [LinkedIn](https://www.linkedin.com/feed/update/urn:li:ugcPost:7539684172538241026) |
| 2026-12-19 | [Novena, día 4: «Anonadado» no significa sorprendido](piezas/novena/dia-4) | [YouTube](https://www.youtube.com/watch?v=4BkQSKH0fJI) · [X](https://x.com/i/status/2134299073071005980) · [Bluesky](https://bsky.app/profile/univerlab.bsky.social/post/3n4zqnilfqo2t) · [LinkedIn](https://www.linkedin.com/feed/update/urn:li:ugcPost:7540064465560440832) |
| 2026-12-20 | [Novena, día 5: ¿Qué es una «visión beatífica terrestre»?](piezas/novena/dia-5) | [YouTube](https://www.youtube.com/watch?v=XIdqpjdDI_k) · [X](https://x.com/i/status/2134665033984463282) · [Bluesky](https://bsky.app/profile/univerlab.bsky.social/post/3n54by6tn222g) · [LinkedIn](https://www.linkedin.com/feed/update/urn:li:ugcPost:7540430894721855488) |
| 2026-12-21 | [Novena, día 6: El detalle terrenal de la Novena que pasamos por alto](piezas/novena/dia-6) | [YouTube](https://www.youtube.com/watch?v=dXoEMvs15uA) · [X](https://x.com/i/status/2135005954600996975) · [Bluesky](https://bsky.app/profile/univerlab.bsky.social/post/3n56nm5p62c2z) · [LinkedIn](https://www.linkedin.com/feed/update/urn:li:ugcPost:7540771350441930752) |

## Ver una escena

Necesitas Node 20 o superior.

```bash
npm install
npx playwright install chromium
node piezas/novena/motor/grabar.mjs 3 1x1 10,20,30 0 cuadros   # tres cuadros del día 3
```

Para el video completo hace falta `ffmpeg`; sale sin sonido, porque las voces no se publican.

## Licencias

- **Código** (`motor/` y las escenas): MIT o Apache-2.0, a tu elección.
- **Guiones y textos**: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es). Úsalos citando a UniverLab.
- **Tipografías**: SIL Open Font License 1.1, ver [`FONTS.md`](FONTS.md).
- **Nombre y logo de UniverLab**: no están incluidos en esas licencias.
