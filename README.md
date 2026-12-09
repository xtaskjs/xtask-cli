<p align="center">
  <a href="https://xtaskjs.io/"><img src="https://raw.githubusercontent.com/xtaskjs/xtask/main/docs/assets/xtask-mark.svg" width="72" height="72" alt="Logotipo de xTaskJS"></a>
</p>

<h1 align="center">xTaskJS CLI</h1>

<p align="center">Crea proyectos TypeScript, genera componentes e instala módulos de xTaskJS desde la terminal.</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@xtaskjs/cli"><img src="https://img.shields.io/npm/v/%40xtaskjs%2Fcli?label=npm" alt="Versión publicada en npm"></a>
  <a href="#licencia"><img src="https://img.shields.io/badge/license-MIT-blue" alt="Licencia MIT"></a>
</p>

<p align="center">
  <a href="#inicio-rápido">Inicio rápido</a> ·
  <a href="#comandos">Comandos</a> ·
  <a href="https://xtaskjs.io/documentation/cli">Documentación</a> ·
  <a href="https://github.com/xtaskjs/typescript-starter">Plantilla TypeScript</a>
</p>

## Inicio rápido

Los ejemplos usan **Node.js 22** y **pnpm 10.0.0**, la versión fijada por el starter. En Windows, puedes ejecutarlos desde WSL.

```bash
npm install --global @xtaskjs/cli
xtask create mi-api
cd mi-api
pnpm start
```

Abre [http://127.0.0.1:3000](http://127.0.0.1:3000). En otra terminal, comprueba que la API responde:

```bash
curl -fsS http://127.0.0.1:3000/health
```

Si solo quieres probar el CLI, no hace falta instalarlo globalmente:

```bash
npx --yes --package=@xtaskjs/cli -- xtask --help
```

`xtask create` descarga la [plantilla oficial](https://github.com/xtaskjs/typescript-starter) desde su rama `main` e instala sus dependencias con pnpm. Usa `--skip-install` para dejar la instalación para más tarde.

## Comandos

| Comando | Para qué sirve |
| --- | --- |
| `xtask create mi-api` | Crea una aplicación con Express, una ruta de salud y pruebas. |
| `xtask generate controller users` | Genera un controlador. `xtask g` es un alias de `generate`. |
| `xtask generate resource billing --crud` | Genera controlador, servicio, repositorio y DTO para un recurso CRUD. |
| `xtask add --list` | Consulta los módulos oficiales y sus versiones publicadas en npm. |
| `xtask cache models` | Consulta los modelos de caché de una aplicación en marcha que exponga el controlador de gestión. |

Usa `xtask <comando> --help` para consultar las opciones de la versión que tienes instalada.

### Generar código

Ejecuta estos comandos desde el proyecto que quieras ampliar:

```bash
xtask generate service users
xtask generate module billing --path src/modules --with-guard
xtask generate resource-tests billing --path src/modules/billing --run
```

También puedes generar DTO, middleware, guards, gateways de Socket.IO, objetos de valor y componentes de event sourcing. `--flat` escribe directamente en la carpeta indicada. Los generadores de pruebas pueden detectar un controlador CRUD en la ruta elegida; `--run` añade mocks básicos para ejecutar las pruebas. Configura Vitest y `@xtaskjs/testing` en la aplicación que las vaya a usar.

Para limitar peticiones en rutas normales, usa el decorador `@Throttle`. El generador `throttle-guard` de la rama `main` está pensado para un flujo personalizado con `@xtaskjs/throttler` 2. Usa `throttle-config` para generar la configuración y aplícala antes de iniciar la app.

### Añadir módulos

```bash
xtask add cache queues socket-io
```

En la raíz de la plantilla pnpm, usa `pnpm add -w @xtaskjs/cache` si tu versión del CLI aún no ofrece `--workspace-root`. La versión del repositorio permite `xtask add cache --workspace-root`; sin esa opción, `add` instala en el paquete actual.

### Consultar la caché

```bash
xtask cache models --server http://127.0.0.1:3000 --management-path /ops/cache
xtask cache --help
```

Ajusta `--management-path` a la ruta del controlador de gestión de tu aplicación. Habilítalo solo donde corresponda y protege su acceso, especialmente si permite borrar entradas.

## Desarrollar el CLI

```bash
git clone https://github.com/xtaskjs/xtask-cli.git
cd xtask-cli
pnpm install --frozen-lockfile
pnpm --filter @xtaskjs/cli run start help
pnpm check
pnpm build
```

El paquete publicable vive en [`packages/cli/`](packages/cli/). Consulta el [`package.json` del workspace](package.json) para ver los requisitos y scripts de desarrollo. Si `xtask` no aparece tras instalarlo globalmente, comprueba qué versión de Node tienes activa con `node -v`; con `nvm`, los paquetes globales se instalan por separado para cada versión.

## Recursos

- [Guía del CLI](https://xtaskjs.io/documentation/cli)
- [Framework y ejemplos](https://github.com/xtaskjs/xtask)
- [Incidencias del CLI](https://github.com/xtaskjs/xtask-cli/issues)

## Licencia

MIT, según el [manifiesto del paquete](packages/cli/package.json).
