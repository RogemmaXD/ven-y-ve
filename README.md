# Ven y ve · Kit de evangelismo para iglesias

La portada (`index.html`) es la plataforma: cualquier iglesia elige una campaña, un diseño de tratado, cambia los textos y el versículo, y descarga sus impresos con QR y la página web que los recibe.

| Archivo | Qué es |
|---|---|
| `index.html` | Portada y estudio. También redirige los QR antiguos de IECA a `ieca/` |
| `data.js` | Campañas, emociones y banco de versículos (Reina-Valera 1909) |
| `formats.js` | Los diseños imprimibles (tratados, tarjetas, afiche) |
| `app.js` | Lógica del estudio: datos de la iglesia, personalización, vista previa y descargas |
| `img/` | Miniaturas reales de cada diseño |
| `ieca/` | La campaña original de IECA La Alborada |

**Los QR ya impresos siguen funcionando.** Cualquier enlace a la portada con `?q=`, `?e=`, `?para=`, `?nota=`, `?editor=` o `#estacion-…` se abre automáticamente en `ieca/` con los mismos parámetros.

---

# Campaña original: VEN Y VE · IECA "La Alborada" (carpeta `ieca/`)

Página de una sola pantalla para invitar a personas sin relación previa con la
iglesia. El recorrido imita un semáforo: **rojo** (pausa) → **amarillo** (qué
llevas encima hoy) → **verde** (lo que Dios sana) → **alba** (la invitación).

Publicada en <https://rogemmaxd.github.io/ven-y-ve/ieca/> (los QR antiguos de la portada llegan aquí solos).

---

## Lo único que falta y hay que hacer a mano: las fotos reales

Para alguien que nunca ha entrado a la iglesia, ver **el edificio de verdad y
la cara de la gente** pesa más que cualquier texto. Hoy esos dos huecos
muestran un dibujo de referencia.

Para cambiarlo basta con dejar dos archivos en `assets/`:

| Archivo | Qué debe mostrar | Medida sugerida |
|---|---|---|
| `assets/fachada.jpg` | La fachada desde la Av. Isidro Ayora, como la verá quien llegue | 1200 × 740 px |
| `assets/comunidad.jpg` | Gente real un domingo: rostros, saludos, nada posado | 1200 × 740 px |

En cuanto existan, la página las usa sola. Si falta alguna, vuelve al dibujo y
nada se rompe. Para probar una foto sin subirla al repositorio, abre la página
con `?editor=1` y aparecerá el botón "Montar foto" (solo es una vista previa en
tu navegador).

---

## Parámetros de la dirección

Los códigos QR impresos pueden apuntar a variantes del mismo enlace:

| Parámetro | Para qué sirve | Ejemplo |
|---|---|---|
| `?q=` | Adapta el titular al lugar donde está pegado el QR: `semaforo`, `alrededores`, `parada`, `jovenes`, `venyve` | `?q=parada` |
| `?e=` | Abre directo en una emoción: `cansancio`, `ansiedad`, `soledad`, `vacio`, `miedo`, `economia`, `culpa`, `desilusion`… | `?e=ansiedad` |
| `?para=` | Nombre de la persona a quien se le envía | `?para=Andrés` |
| `?nota=` | Mensaje personal de quien invita | `?nota=Pensé en ti hoy` |
| `?editor=1` | Habilita la carga de fotos de prueba (uso interno) | `?editor=1` |

El modal **"Envía Ven y ve a alguien"** arma estos enlaces solo, sin escribirlos
a mano.

---

## Cómo está hecha

Un único `index.html` sin dependencias ni compilación: se edita y se sube. Las
tipografías vienen de Google Fonts y se cargan sin bloquear el pintado.

```
index.html          Todo: estructura, estilos y lógica
404.html            Rescata un QR mal impreso y lo lleva a la portada
site.webmanifest    Permite instalarla en la pantalla de inicio
robots.txt          Permite la indexación
sitemap.xml         Indica la dirección a los buscadores
favicon.ico         Icono de la pestaña
assets/             Imagen para compartir, iconos y (pendiente) las fotos
```

### Datos que se cambian con frecuencia

Todos están juntos al inicio del bloque `<script>`, en el objeto `IGLESIA`:
dirección, coordenadas, número de WhatsApp y `agendaSemanal` (los horarios que
alimentan la tabla, el aviso de "próxima reunión" y los datos estructurados).

### Qué se guarda de quien visita

Nada sale del teléfono de la persona. Solo se recuerda en su propio navegador,
y por 30 días, en qué estación se quedó y qué eligió, para poder ofrecerle
retomar la pausa si el semáforo cambió a verde y tuvo que arrancar. No hay
analítica ni formularios: los pedidos de oración salen por WhatsApp desde su
propia aplicación.

---

## Si cambia la dirección de publicación

Las etiquetas para compartir y los datos estructurados llevan la dirección
completa escrita en el `<head>` de `index.html` y en `sitemap.xml`. Si el sitio
se muda a un dominio propio hay que actualizar ahí
`https://rogemmaxd.github.io/ven-y-ve/`, y en `404.html` la ruta `/ven-y-ve/`.
