# TeXForge ahora se llama Letria

Publicada el 2026-12-10: [LinkedIn](https://www.linkedin.com/feed/update/urn:li:ugcPost:7536777995274035200)

## Textos de la publicación

### LinkedIn

> Dos días después de sacar la 1.0, le cambié el nombre a mi herramienta de LaTeX. TeXForge ahora se llama Letria.
>
> Me di cuenta grabando videos narrados con mi voz clonada. Ninguna grafía hacía que «TeXForge» sonara natural en español, y no era culpa del modelo: a mí también me cuesta decirlo.
>
> Ya lo había pensado antes. Lo mantuve porque era lo único con algo de presencia en internet. Pero si buscas «texforge latex» aparece otro montón de herramientas con el mismo nombre, y si buscas sin «latex» aparecen productos de Microsoft. Un nombre que no se puede decir ni buscar no está haciendo su trabajo.
>
> Estas fueron las decisiones:
>
> 1. Cambiarlo ahora y no «algún día». Cada usuario, enlace y cita nueva encarece el cambio. Dos días después de la 1.0, era lo más barato que iba a estar.
>
> 2. Letria. Se pronuncia natural en español y en inglés, está libre en crates.io, npm y PyPI, y no choca con ningún producto conocido. Tiene un riesgo: se puede leer como «LetrIA», otra herramienta de escritura con IA. Por eso se escribe siempre Letria, acompañado de lo que hace: documentos LaTeX.
>
> 3. Versión 1.0.1, no 2.0. Cambió el nombre, no la herramienta. Los comandos son los mismos, y SemVer versiona la API, no la marca.
>
> 4. No se rompe nada. El binario texforge sigue funcionando y avisa del nombre nuevo. Quien tenga la 1.0.0 y corra texforge update recibe ese alias, verificado con la misma firma. La configuración en ~/.texforge se sigue leyendo si no hay una de Letria. GitHub redirige los repos viejos, y el DOI de Zenodo es el mismo.
>
> 5. El renombre lo hizo un grafo de agentes, no yo a mano: 96 archivos, con pruebas de compatibilidad antes de aceptar cada cambio. Lo único que hubo que ajustar fue el workflow de publicación. Trusted Publishing de crates.io no puede crear un crate nuevo, así que ahora el workflow hace la primera publicación con el token de la organización y las siguientes por OIDC.
>
> Lección: el nombre también es interfaz. Si no lo puedes decir en voz alta, tarde o temprano te va a costar.
>
> ¿Han renombrado alguna herramienta ya publicada? ¿Qué se les rompió?
>
> https://github.com/UniverLab/letria
