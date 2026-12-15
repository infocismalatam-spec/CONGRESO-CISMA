# Congreso STEAM · proyecto React (Vite)

## Cómo correrlo
    npm install
    npm run dev        # ver la página en http://localhost:5173
    npm run build      # genera la carpeta dist/ para subir a tu hosting

## Dónde se edita cada cosa  (src/data/)
| Archivo                              | Qué controla |
|--------------------------------------|--------------|
| sitio.json                           | Encabezado, menú y pie de página (se repiten en TODAS las páginas) |
| inicio.json                          | Página de Inicio |
| congreso-2026.json … congreso-2020.json | Una página por congreso |

Cada JSON está dividido en secciones con nombre claro, en el mismo orden en que aparecen en pantalla
(ej.: portada, resumen, conferencistas, programa, ponencias, talleres, galeria, documentos).
- `_que_es` te dice qué parte de la pantalla es esa sección.
- `_tarjeta`, `_foto`, `_cifra`... te dicen a qué cuadro pertenece cada texto.
- Las claves que empiezan con `_` son solo notas: no se muestran.
- Edita únicamente lo que está entre comillas a la derecha de los dos puntos.

## Imágenes (public/imagenes/)
- logos/ → logos con fondo transparente (versión color y versión blanca).
- decoracion/ → adornos de colores del encabezado y del pie.
- Las fotos de relleno son URLs de internet (picsum.photos / pravatar.cc). Cámbialas por tu URL
  o por una ruta como `imagenes/mi-foto.jpg` (guarda el archivo en public/imagenes/).

## Agregar un congreso nuevo
1. Copia congreso-2026.json como congreso-2027.json y edítalo.
2. Agrégalo en sitio.json (menu > Congresos > desplegable) y en inicio.json (memorias_por_anio > congresos).
