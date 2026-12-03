# SlapChop (`.coci`) — Plataforma Web y Compilador ANTLR4

**T4 Proyecto 2** · Lenguaje de programación temático culinario **SlapChop** (`.coci`), compuesto por un compilador/intérprete real en Java con **ANTLR 4.9.2** (`coci/`) y una plataforma web interactiva (`frontend/`) con página de inicio, tutorial paso a paso y editor/IDE conectado en vivo al backend mediante `POST http://localhost:8080/api/execute`.

---

## 1. Descripción General y Arquitectura

El sistema separa limpiamente la interfaz de usuario en el navegador del núcleo de análisis léxico, sintáctico y evaluación semántica en Java:

```mermaid
flowchart LR
    UI["Frontend (React 18 + Vite 6 + Tailwind CSS 4 + Framer Motion)<br/>http://localhost:5173"]
    API["SlapChopServer<br/>com.sun.net.httpserver.HttpServer<br/>POST http://localhost:8080/api/execute"]
    EXEC["SlapChopExecutor<br/>Captura System.out, redirección System.in<br/>y sincronización EXECUTION_LOCK"]
    ANTLR["slapchopLexer -> slapchopParser<br/>(SlapChopErrorListener)"]
    VIS["slapchopCustomVisitor<br/>Evaluación AST e I/O (servir / ponsarten)"]

    UI -- "JSON { code, input }" --> API
    API -- "invoca" --> EXEC
    EXEC --> ANTLR
    ANTLR -- "AST sin errores" --> VIS
    VIS -- "JSON { output, error }" --> UI
```

1. **Módulo 1 — Inicio (`LandingView`):** Presenta el lenguaje `.coci`, el flujo del compilador y tarjetas interactivas de recetas ejecutables.
2. **Módulo 2 — Tutorial interactivo (`TutorialView`):** Guía por capítulos de la sintaxis de SlapChop con un sandbox en vivo y el botón **Probar código**, que carga el ejemplo exacto en el Editor principal.
3. **Módulo 3 — Editor / IDE (`.coci`) (`EditorView`):** Incluye resaltado de sintaxis en tiempo real, inserción rápida de palabras reservadas, importación y exportación de archivos `.coci`, controles independientes de **Limpiar editor**, **Limpiar consola** y **Restaurar**, consola de salida/errores con latencia en milisegundos, resaltado de la línea con error y entrada estándar para `ponsarten()`.

---

## 2. Tecnologías Utilizadas

| Capa | Tecnología / Paquete | Versión exacta | Uso principal |
| :--- | :--- | :--- | :--- |
| **Backend** | Java (`pom.xml` configurado para Java 25; compatible con JDK 23 vía flags) | `25` / JDK `23` | Entorno de ejecución del compilador y servidor HTTP |
| **Backend** | Apache Maven | `3.9.x` | Construcción del proyecto y generación de clases ANTLR4 |
| **Backend** | ANTLR (`org.antlr:antlr4` y `antlr4-maven-plugin`) | `4.9.2` | Generación de `slapchopLexer`, `slapchopParser` y `slapchopBaseVisitor` |
| **Backend** | `com.sun.net.httpserver.HttpServer` | Integrado en el JDK | Servidor HTTP local en `localhost:8080` con soporte CORS |
| **Backend** | Gson (`com.google.code.gson:gson`) | `2.11.0` | Deserialización de `{ code, input }` y serialización de `{ output, error }` |
| **Frontend** | React (`react`, `react-dom`) | `18.3.1` (`^18.3.1`) | Interfaz modular (Inicio, Tutorial, Editor) |
| **Frontend** | Vite (`vite`, `@vitejs/plugin-react`) | `6.0.7` (`^6.0.7`) | Servidor de desarrollo y empaquetado de producción |
| **Frontend** | Tailwind CSS (`tailwindcss`, `@tailwindcss/vite`) | `4.0.0` (`^4.0.0`) | Sistema de diseño oscuro con bordes de 1px y tipografía monoespaciada |
| **Frontend** | Framer Motion (`framer-motion`) | `11.18.2` (`^11.18.2`) | Transiciones de vistas, indicadores animados y paleta de comandos (`Ctrl+K`) |
| **Frontend** | Lucide React (`lucide-react`) | `0.469.0` (`^0.469.0`) | Iconografía de controles en editor, tutorial y consola |

---

## 3. Instalación y Ejecución Local

### Requisitos previos
- **JDK 25** (o **JDK 23** indicando `-Dmaven.compiler.source=23` y `-Dmaven.compiler.target=23`).
- **Apache Maven 3.9+** (si no está en el `PATH`, puede invocarse el ejecutable `mvn.cmd` incluido con IntelliJ IDEA).
- **Node.js 18+** y **npm**.

### 3.1. Compilar y levantar el Backend Java (`coci/`)

En Windows PowerShell, desde la raíz del repositorio:

```powershell
cd coci

# 1. Compilar la gramática ANTLR4, las clases Java y generar target\cp.txt con el classpath
mvn clean compile dependency:build-classpath "-Dmdep.outputFile=target\cp.txt"
```

> **Nota para JDK 23:** El archivo `coci/pom.xml` declara `<maven.compiler.source>25</maven.compiler.source>` y `<maven.compiler.target>25</maven.compiler.target>`. Si ejecutas en **JDK 23**, agrega las propiedades de compilación entre comillas dobles (en PowerShell evita que el punto de `-D` se parta como argumento):
>
> ```powershell
> mvn clean compile dependency:build-classpath "-Dmdep.outputFile=target\cp.txt" "-Dmaven.compiler.source=23" "-Dmaven.compiler.target=23"
> ```

```powershell
# 2. Iniciar el servidor HTTP en http://localhost:8080/api/execute
$cp = "target\classes;" + (Get-Content -Raw "target\cp.txt").Trim()
java "-Dfile.encoding=UTF-8" -cp $cp com.slapchop.api.SlapChopServer
```

Salida esperada en terminal:
```text
SlapChop HTTP server listening on http://localhost:8080/api/execute
```

*(Opcional: puede pasarse un puerto alternativo como argumento o mediante la variable de entorno `PORT`.)*

### 3.2. Instalar dependencias y levantar el Frontend (`frontend/`)

En una segunda terminal, desde la raíz del repositorio:

```powershell
cd frontend
npm install
npm run dev
```

Abre en el navegador: **http://localhost:5173**

Para generar el build de producción del frontend:

```powershell
npm run build
```

---

## 4. Justificación Técnica de la Integración

La integración entre el frontend web y el compilador original se diseñó sin simular ni reimplementar la gramática en JavaScript:

1. **Capa HTTP minimalista (`com.slapchop.api`) y Gson `2.11.0`:**
   - Se incorporó el paquete `coci/src/main/java/com/slapchop/api/` (`SlapChopServer`, `SlapChopExecutor`, `SlapChopErrorListener`, `ExecuteRequest` y `ExecuteResponse`) junto con `com.google.code.gson:gson:2.11.0` en `coci/pom.xml`.
   - `SlapChopServer` utiliza `com.sun.net.httpserver.HttpServer` incluido en el JDK para exponer `POST http://localhost:8080/api/execute` con cabeceras CORS (`Access-Control-Allow-Origin: *`, `Access-Control-Allow-Methods: POST, OPTIONS`), sin introducir frameworks pesados.

2. **Redirección obligatoria de `System.in` antes de instanciar `slapchopCustomVisitor`:**
   - En `slapchopCustomVisitor.java`, el campo `private final Scanner entrada = new Scanner(System.in);` se inicializa en tiempo de construcción del objeto para atender la instrucción de lectura `ponsarten()`.
   - Por ello, `SlapChopExecutor.execute(String code, String input)` reemplaza `System.in` por un `ByteArrayInputStream` codificado en UTF-8 **antes** de ejecutar `new slapchopCustomVisitor()`. Aunque `input` venga vacío, se inyecta un flujo vacío para que `ponsarten()` nunca bloquee al servidor esperando teclado en consola.

3. **Captura segura de `System.out` y errores ANTLR4 (`BaseErrorListener`):**
   - Toda la ejecución está protegida con un bloqueo estático `synchronized (EXECUTION_LOCK)` y un bloque `try / finally` que restaura `System.out` y `System.in` originales al terminar o fallar.
   - `System.out` se redirige a un `PrintStream` UTF-8 sobre `ByteArrayOutputStream` para recoger la salida de `servir #> ... $`.
   - `SlapChopErrorListener` extiende `org.antlr.v4.runtime.BaseErrorListener` y se registra tanto en `slapchopLexer` como en `slapchopParser`, registrando errores léxicos y sintácticos en formato `line <linea>:<columna> <mensaje>`.
   - Las excepciones semánticas o de ejecución (`RuntimeException` y `StackOverflowError`) también se capturan en el formato `ClaseDeExcepcion[: detalle]` y se devuelven junto con la salida en el payload JSON `{ "output": "...", "error": "..." }`.

4. **Integridad del compilador original garantizada:**
   - Se confirma explícitamente que se realizaron **cero modificaciones** sobre la gramática `coci/src/main/antlr4/com/slapchop/slapchop.g4`, las clases generadas por ANTLR4, `coci/src/main/java/com/slapchop/Main.java`, `coci/src/main/java/com/slapchop/slapchopCustomVisitor.java` y `coci/src/test/resources/test.coci`.

---

## 5. Casos de Prueba

Los siguientes 5 casos de prueba reproducibles fueron verificados directamente contra el servidor Java en ejecución (`http://localhost:8080/api/execute`) y la interfaz React:

### Caso 1: Ejecución válida completa y entrada estándar (`ponsarten()`)
- **Objetivo:** Verificar que el backend ejecuta programas válidos usando `slapchopLexer`, `slapchopParser` y `slapchopCustomVisitor`, devolviendo la salida estándar capturada y soportando entrada por `System.in`.
- **Entrada / Pasos:**
  1. **Subcaso 1A (archivo base `test.coci`):** Cargar el contenido de `coci/src/test/resources/test.coci` en el Editor (o enviarlo con `"input": ""`) y pulsar **Ejecutar**.
  2. **Subcaso 1B (`ponsarten()`):** Ejecutar el código:
     ```text
     porcion edad --> 0 $
     edad <# ponsarten() $
     servir #> edad $
     ```
     ingresando `21` en el cuadro **Entrada Estándar (`ponsarten()`)**.
- **Resultado esperado:** Estado HTTP `200 OK`, campo `error` vacío y salida exacta en consola (`200 OK`).
- **Resultado verificado:**
  - **Subcaso 1A:** HTTP `200` → `{"output":"30\n1\n0\n1\n","error":""}` (la consola muestra `30`, `1`, `0`, `1` en verde).
  - **Subcaso 1B:** HTTP `200` → `{"output":"21\n","error":""}`.

### Caso 2: Detección de errores léxicos, sintácticos y semánticos/de ejecución
- **Objetivo:** Comprobar que los errores capturados por `SlapChopErrorListener` y por `slapchopCustomVisitor` se reportan claramente en la consola sin caídas del servidor, y que el editor resalta el número de línea cuando el mensaje incluye `line <n>:<col>`.
- **Entrada / Pasos:** Ejecutar individualmente cada caso en el Editor o mediante `POST /api/execute`:
  1. **Error léxico:** `porcion x --> 10 @ $`
  2. **Error sintáctico:** `porcion x --> 10` (falta terminador `$`)
  3. **Error de ejecución:** `porcion err --> 10 / 0 $`
  4. **Error semántico (variable duplicada):**
     ```text
     porcion a --> 1 $
     porcion a --> 2 $
     ```
- **Resultado esperado:** HTTP `200` con `output: ""` y `error` descriptivo mostrado en el bloque de diagnóstico de la consola (y resaltado de línea `1` en los casos léxico/sintáctico).
- **Resultado verificado:**
  - **Léxico:** `{"output":"","error":"line 1:17 token recognition error at: '@'"}`
  - **Sintáctico:** `{"output":"","error":"line 1:16 missing '$' at '<EOF>'"}`
  - **Ejecución:** `{"output":"","error":"ArithmeticException: / by zero"}`
  - **Semántico:** `{"output":"","error":"IllegalStateException"}`

### Caso 3: Importación de archivo `.coci` en el Editor
- **Objetivo:** Validar que un archivo `.coci` local puede cargarse en el Editor, aparecer en el explorador lateral de recetas y ejecutarse contra el backend real.
- **Entrada / Pasos:**
  1. En **Editor**, hacer clic en **Importar .coci**.
  2. Seleccionar el archivo de muestra [examples/ejemplo_importar.coci](examples/ejemplo_importar.coci).
  3. Hacer clic en **Ejecutar (Ctrl+Enter)**.
- **Resultado esperado:** El editor muestra el contenido de `ejemplo_importar.coci`, la barra superior y el explorador muestran el nombre `ejemplo_importar.coci` (etiqueta `Importado`) y la consola imprime las raciones calculadas, la rama `servilleta` y el ciclo `guisar`.
- **Resultado verificado:** HTTP `200` →
  ```json
  {
    "output": "Total de raciones preparadas:\n12\nCocina en capacidad alta\nSecuencia de emplatado:\n1\n2\n3\n",
    "error": ""
  }
  ```

### Caso 4: Exportación de código conservando el nombre y la extensión `.coci`
- **Objetivo:** Verificar que **Exportar .coci** descarga exactamente el código actual del buffer conservando el nombre del archivo activo con extensión `.coci`.
- **Entrada / Pasos:**
  1. Cargar `examples/ejemplo_importar.coci` (o editar cualquiera de las recetas del explorador, por ejemplo `test.coci`, o usar **Limpiar editor** y escribir código nuevo).
  2. Pulsar **Exportar .coci** en la barra superior del Editor.
  3. Opcionalmente probar también **Limpiar consola** y **Limpiar editor** para comprobar que operan de forma independiente sin perder la capacidad de **Restaurar**.
- **Resultado esperado:** El navegador inicia la descarga con el nombre del archivo activo conservando la extensión `.coci` (por ejemplo `ejemplo_importar.coci` o `test.coci`, usando `programa.coci` como respaldo si no hay nombre) y el contenido coincide byte a byte con el editor.
- **Resultado verificado:** `handleExportFile` normaliza `activeFile.name` asegurando el sufijo `.coci` y dispara la descarga UTF-8 del buffer actual (`currentBuffer.code`).

### Caso 5: Comunicación HTTP y CORS con el backend Java
- **Objetivo:** Validar el contrato HTTP completo de `SlapChopServer` frente a preflight CORS, solicitudes válidas, JSON malformado y métodos HTTP no permitidos.
- **Entrada / Pasos:** Enviar peticiones directas a `http://localhost:8080/api/execute`:
  1. `OPTIONS /api/execute` con cabeceras `Origin: http://localhost:5173` y `Access-Control-Request-Method: POST`.
  2. `POST /api/execute` con cuerpo JSON válido `{"code": "servir #> 42 $", "input": ""}`.
  3. `POST /api/execute` con JSON inválido `{bad`.
  4. `GET /api/execute`.
- **Resultado esperado:** `204 No Content` con cabeceras CORS en `OPTIONS`; `200 OK` en `POST` válido; `400 Bad Request` ante JSON malformado; `405 Method Not Allowed` ante `GET`.
- **Resultado verificado:**
  - `OPTIONS`: HTTP `204` (`Access-Control-Allow-Origin: *`, `Access-Control-Allow-Methods: POST, OPTIONS`).
  - `POST` válido: HTTP `200` con payload JSON `{ "output", "error" }`.
  - `POST` con `{bad`: HTTP `400` → `{"output":"","error":"Invalid JSON payload: java.io.EOFException: End of input at line 1 column 5 path $.bad"}`.
  - `GET`: HTTP `405` → `{"output":"","error":"Method not allowed. Use POST."}`.
