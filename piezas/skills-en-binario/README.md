# Las skills van en el binario

Publicada el 2026-12-11: [X](https://x.com/i/status/2131402261213405284) · [Bluesky](https://bsky.app/profile/univerlab.bsky.social/post/3n4fjek2oqe2e) · [LinkedIn](https://www.linkedin.com/feed/update/urn:li:ugcPost:7537167907638693888)

## Textos de la publicación

### X

> Si el skill vive fuera del binario, tarde o temprano miente sobre la herramienta. En UniverLab cada skill viaja dentro de su binario: canopy skill, facet skill, letria skill. Como --help, pero para agentes.

> El detalle: en Rust va embebido con include_str! y sellado con la versión; en Python viaja como dato del wheel. Nada de copias regadas en repos donde la herramienta no vive.

### Bluesky

> Si el skill vive fuera del binario, tarde o temprano miente sobre la herramienta. Por eso en UniverLab cada skill viaja dentro de su propio binario.

> canopy skill, facet skill y letria skill: siempre la versión exacta instalada, bajo demanda y sin copias regadas.

### LinkedIn

> Si el skill vive fuera del binario, tarde o temprano miente sobre la herramienta.
>
> Lo vimos al distribuir agent skills por separado, por ejemplo vía npx skills: el binario avanza, el skill queda atrás y el agente termina invocando comandos que ya cambiaron. Además hay que sincronizar a mano y se terminan regando copias en proyectos donde esa herramienta ni se usa.
>
> En UniverLab lo resolvimos empaquetando cada skill dentro de su propio binario: canopy skill, facet skill y letria skill. En Rust va embebido con include_str! y sellado con la versión del paquete; en Python viaja como dato del wheel y se imprime desde el registro en uso, sin escribir nada en carpetas de agentes. Es el mismo patrón que --help, pero pensado para agentes: el skill impreso siempre corresponde a la versión exacta instalada y solo aparece donde corre la herramienta.
>
> ¿Cómo versionan ustedes las instrucciones de sus agentes para que nunca mientan sobre la herramienta?
>
> https://univerlab.org/
