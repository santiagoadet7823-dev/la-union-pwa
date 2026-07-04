# Modelo de Datos — Demo LA UNIÓN

## Fuente de verdad: CSV reales (no mocks inventados)
- `public/data/productos.csv` — catálogo (`id_producto, descripcion, precio_unitario, peso_kg`)
- `public/data/clientes.csv` — cartera (`id_cliente, nombre_comercio, latitud, longitud, localidad`)

Se leen en runtime con PapaParse (`src/lib/csv.js`) vía `CatalogContext`. Si editás
los `.csv` originales, copiá la versión nueva a `public/data/` (o pasámela y la
sincronizo) — ese es el archivo que la app realmente lee.

`productos.csv` no trae columna de categoría; `src/lib/categoria.js` la infiere
por palabras clave en la descripción, solo para agrupar visualmente el catálogo.

## Identidad del vendedor de la demo
Fija en `VENDEDOR_DEMO` (`src/context/VentasContext.jsx`): `{ id: 1, nombre: 'Miguel Santiago A.' }`
— la misma persona que ya aparece en `vendedores.json` y en tu `index.html`.

## localStorage — contrato para Repartidor / Admin (domingo)

**`launion:pedidos`** → array de pedidos confirmados:
```json
{
  "id_pedido": "PED-201",
  "id_vendedor": 1,
  "nombre_vendedor": "Miguel Santiago A.",
  "id_cliente": "CLI-001",
  "nombre_comercio": "Kiosco EBEN-EZER",
  "items": [{ "id_producto": "PROD-01", "descripcion": "...", "cantidad": 12, "precio_unitario": 8500, "peso_kg": 9.5, "subtotalMonto": 102000, "subtotalPeso": 114 }],
  "monto_total": 102000,
  "peso_total": 114,
  "timestamp_entrada": "2026-07-03T12:04:11.000Z",
  "timestamp_salida": "2026-07-03T12:09:42.000Z",
  "minutos_permanencia": 6,
  "estado": "Entregado",
  "timestamp_en_camino": "2026-07-03T12:15:00.000Z",
  "timestamp_entregado": "2026-07-03T12:40:00.000Z",
  "firma_dataurl": "data:image/png;base64,..."
}
```
`estado` viaja `"Pendiente"` → `"En camino"` → `"Entregado"`, seteado por el
módulo Repartidor (`marcarEnCamino` / `confirmarEntrega` en `VentasContext`).
`timestamp_en_camino`, `timestamp_entregado` y `firma_dataurl` solo existen
una vez que ese pedido pasó por esa transición (no están presentes en
`"Pendiente"`).

**`launion:visitaEnCurso`** → visita activa o `null`:
```json
{ "cliente": { "id_cliente": "CLI-001", "...": "..." }, "timestamp_entrada": "ISO", "carrito": { "PROD-01": 12 } }
```
Persistida para sobrevivir un refresh accidental en plena demo.

## Pendiente para el domingo (ya guardado, no se pierde)
- `pedidos.csv` (16 líneas / 4 pedidos históricos) y `vendedores_ubicacion.csv`:
  quedan reservados como **datos semilla** para precargar `launion:pedidos` la
  mañana del domingo, así el Admin no arranca vacío en la demo. Todavía no están
  cargados en la app.
- Tu `index.html` (mapa Leaflet + ruteo OSRM real): se porta como componente
  React dentro de `AdminView`, reemplazando el fetch en vivo a OSRM por una ruta
  precalculada una sola vez y guardada como JSON estático (evita depender de
  internet/OSRM el día de la demo).

## Ya resuelto
- ✅ Módulo Vendedor (catálogo real + check-in/check-out + carrito).
- ✅ Módulo Repartidor (`marcarEnCamino`, `confirmarEntrega` en `VentasContext`;
  firma capturada en canvas y guardada como PNG en `firma_dataurl`).
- ⏳ Módulo Admin — el único que falta antes de Despliegue.
