# Tarea27

Aplicación de consola en Node.js que envía preguntas a una IA local mediante Ollama o a una IA en la nube mediante Google Gen AI.

## Requisitos

- Node.js
- Ollama instalado para usar el proveedor local
- Una API key de Google Gen AI para usar el proveedor cloud

## Instalación

```bash
npm install
```

Crea un archivo `.env` en la raíz del proyecto con las siguientes variables:

```env
MODELO_IA_LOCAL=nombre-del-modelo-local
MODELO_IA_CLOUD=nombre-del-modelo-cloud
API_CLOUD=tu-api-key
CLOUD_LOCAL=LOCAL
```

## Uso

Consulta con el proveedor local:

```bash
node app.js --mensaje="¿Cuál es el resultado de 2 más 2?"
```

Consulta con el proveedor cloud:

```bash
node app.js --mensaje="¿Cuál es el resultado de 2 más 2?" --proveedor=CLOUD
```

También puedes iniciar la aplicación con:

```bash
npm run dev -- --mensaje="Quien fue Pitagoras?"
```

El `--` antes de `--mensaje` es necesario: indica a npm que reenvíe las opciones siguientes a `app.js`. Sin ese separador, npm interpreta `--mensaje` como una opción de configuración y muestra el aviso `Unknown cli config`.

Si no indicas un mensaje, la aplicación mostrará:

```text
Indica tu consulta
```

## Proveedores

- `LOCAL`: utiliza Ollama y conserva el contexto en `contexto.json`.
- `CLOUD`: utiliza Google Gen AI y conserva el contexto en `contexto.json`.

Si no se especifica `--proveedor=`, se utiliza el proveedor local.
