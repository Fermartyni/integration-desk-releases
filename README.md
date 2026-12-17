# Integration Desk

Aplicación local para explorar datos y relaciones con OData, Boomi y Salesforce. Las conexiones se guardan cifradas en el perfil de tu navegador.

**[Descargar la última versión para Windows, macOS o Linux](https://github.com/Fermartyni/integration-desk-releases/releases/latest)**

## Abrir Integration Desk

Descarga el ZIP que corresponda a tu equipo. A partir de la versión 1.11.0, verifícalo antes de extraer la carpeta completa. Cada paquete incluye Node.js y la aplicación. Conserva la carpeta del lanzador.

| Equipo                                        | ZIP             | Archivo que abre la aplicación   |
| --------------------------------------------- | --------------- | -------------------------------- |
| Windows con procesador Intel o AMD de 64 bits | `windows-x64`   | `Abrir Integration Desk.cmd`     |
| Windows con procesador ARM de 64 bits         | `windows-arm64` | `Abrir Integration Desk.cmd`     |
| Mac con chip de Apple (serie M)               | `macos-arm64`   | `Abrir Integration Desk.command` |
| Mac con procesador Intel                      | `macos-x64`     | `Abrir Integration Desk.command` |
| Linux con procesador Intel o AMD de 64 bits   | `linux-x64`     | `./abrir-integration-desk.sh`    |
| Linux con procesador ARM de 64 bits           | `linux-arm64`   | `./abrir-integration-desk.sh`    |

El runtime incluido requiere Windows 10 o posterior, macOS 13.5 o posterior, o Linux con kernel 4.18 o posterior, glibc 2.28 y libstdc++ con GLIBCXX_3.4.25 o posteriores. Para las conexiones necesitas un navegador con Web Crypto e IndexedDB. [Plataformas compatibles de Node.js 24.24.0](https://github.com/nodejs/node/blob/v24.24.0/BUILDING.md#platform-list)

El lanzador abre Integration Desk en tu navegador. Mantenlo abierto mientras trabajas. Para salir, pulsa Ctrl+C en la terminal del lanzador.

Si ya tienes conexiones, cierra el lanzador anterior y utiliza el mismo navegador, perfil y dirección que antes (por defecto, `http://127.0.0.1:4310`). Tu bóveda cifrada, idioma y tema pertenecen a ese perfil.

## Cambiar de versión

Desde la **versión 1.12.0** las actualizaciones son manuales. El lanzador ejecuta la versión del ZIP. Puedes abrir la aplicación y explorar un XML local sin conexión a Internet. La aplicación no busca actualizaciones al arrancar ni durante la sesión. Los conectores acceden a los servicios que configures al utilizarlos.

1. Descarga el ZIP de la versión que quieras instalar y verifica la descarga como se indica abajo.
2. Cierra la terminal del lanzador anterior con Ctrl+C y extrae el ZIP en una carpeta nueva.
3. Abre el nuevo lanzador y actualiza tus accesos directos. Conserva el mismo navegador, perfil, dirección y puerto.

Los lanzadores de la versión 1.11.0 y anteriores pueden seguir consultando GitHub si los vuelves a abrir. Recargar la pestaña no cambia el lanzador. Repite la instalación manual para aplicar futuros parches de seguridad.

## Verificar la descarga antes de abrirla

Desde la versión 1.11.0, descarga el ZIP y los archivos `integration-desk-installers.json` e `integration-desk-installers.json.sig` de la misma versión. Conserva los nombres de archivo. Solicita a TI una copia verificada de [Verificar-Integration-Desk.html](Verificar-Integration-Desk.html) por un canal independiente. Ábrela en un navegador actualizado y selecciona los tres archivos juntos. Se verifican localmente la firma del índice, el nombre, el tamaño y el SHA-256 del ZIP. Comprueba que la versión es la esperada. Si falla, no abras el instalador.

Para la comprobación por consola, usa una instalación independiente de Node y copias de confianza de `verify-zip.mjs` y `update-public.pem` en la misma carpeta. El índice y su firma deben estar junto al ZIP.

```sh
node verify-zip.mjs Integration-Desk-1.12.0-windows-x64.zip
```

Para añadir un bloqueo por frase de paso, entra en Conexiones y guarda la frase de forma segura. La aplicación no puede recuperarla.
