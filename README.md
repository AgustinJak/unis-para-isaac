# Universidades públicas para estudiar Ingeniería en Informática

Página comparativa de las opciones **gratuitas** para estudiar Ingeniería en Informática
en zona Ituzaingó, GBA Oeste y CABA. Hecha para que Isaac pueda elegir tranquilo.

Datos relevados el **9 de agosto de 2026**.

## Qué tiene

- **Cinco fichas completas** — UNLaM (CRUI Ituzaingó), UNAHUR, UTN.BA, UBA (FIUBA) y la
  TUTI a distancia. Cada una con costos, curso de ingreso, plan de estudios, requisitos,
  trámite paso a paso y links oficiales.
- **Agenda de lo urgente** con cuenta regresiva real en días hasta cada fecha de inscripción.
- **Comparativa lado a lado** de las cinco opciones.
- **Checklist de trámites** que se guarda en el navegador.
- **Descarga en CSV** para abrir en Excel.

## Correr el proyecto

```bash
npm install
npm run dev
```

Build de producción:

```bash
npm run build
```

## Actualizar los datos

Todo el contenido vive en un solo archivo: [`src/data/universidades.js`](src/data/universidades.js).
No hace falta tocar componentes para cambiar fechas, agregar una universidad o corregir un dato.

Cada universidad soporta estos tipos de bloque dentro de `secciones`:
`parrafo`, `subtitulo`, `lista`, `pasos`, `alerta` (tonos `warn` / `info` / `ok`) y `plan`.
El texto acepta `**negrita**` y `*cursiva*`.

## Aviso

Los calendarios de UNAHUR 2027 y CBC 2027 todavía no estaban publicados al momento del
relevamiento: esas fechas están marcadas como **estimadas** y son proyecciones del patrón
de años anteriores. Verificá siempre en los sitios oficiales.

---

Página desarrollada por **aguspium** · [@AgustinJak](https://github.com/AgustinJak)
