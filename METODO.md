# Cómo hacemos un video

Es la receta de la Novena UniverLab 2026: nueve videos cortos, narrados y dibujados con código. La puede seguir una persona, un agente o un grafo de [Canopy](https://univerlab.org/es/canopy/).

## Lo que hace que funcione

- **El dibujo explica la palabra que suena.** No decora. Si se dice «anonadado», la palabra se deshace hasta que queda «nada».
- **Una idea por escena, un solo foco, mucho aire.**
- **Siempre en movimiento, sin cortes.** Los mismos puntos forman una figura, se sueltan y forman la siguiente.
- **Un hilo conductor.** El punto granate está en todas las escenas y guía el ojo.

## Los pasos

1. **Guion.** Clips cortos, cada uno una frase completa. Todo dato lleva fuente.
2. **Tabla de metáforas.** Frase → qué se dibuja → qué afirma ese dibujo. Es la aprobación más barata: se cambia antes de dibujar.
3. **Voz**, con [facetMedia](https://github.com/UniverLab/facetmedia). Dos programas que transcriben la escuchan y avisan si una palabra no se entiende. Para corregir se cambia la escritura («slais» por «slice»), no se repite la toma.
4. **Tiempos por palabra.** Cada movimiento se ancla a una palabra, `at('clip','palabra')`, nunca a un segundo escrito a mano. Si cambia la voz, el dibujo se reajusta solo.
5. **Escena.** `render(t)` es una función pura: el mismo segundo da siempre el mismo cuadro. Por eso el video se puede partir y renderizar en paralelo.
6. **Hoja de contactos.** Veinticuatro cuadros en una imagen para ver de un vistazo si algo se monta, se corta o no se lee en miniatura.
7. **Sonido.** Una base suave y efectos atados a las palabras, sintetizados con código. −14 LUFS y pico de −1 dBTP o menos.
8. **Revisión automática** de duración, volumen, formatos y textos.
9. **Aprobación de una persona** y publicación.

## Quién decide qué

- **La máquina:** pronunciación, volumen, duración, choques en pantalla y formatos.
- **Una persona:** el guion, la tabla de metáforas y la pieza final. Tres momentos.

El concepto es lo que la máquina todavía no sabe juzgar. Un lobo como «animal interior» pasó todas las puertas y no servía: decía que la bestia es otro. Una metáfora se prueba escribiendo qué afirma y comparándolo con el texto.

## La voz

Las narraciones son síntesis de voz. La voz principal es un clon de la voz de su autor, hecho con su permiso. Ni las grabaciones ni el perfil de esa voz están en este repositorio.
