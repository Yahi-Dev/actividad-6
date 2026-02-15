# Sistema Bancario - Proyecto de Pruebas Unitarias

## Descripción del Proyecto

Este proyecto implementa un sistema bancario simple para demostrar el diseño e implementación de pruebas unitarias utilizando Jest. El sistema permite la gestión de cuentas bancarias y transferencias entre cuentas.

**Autor:** Yahinniel Alejandro Torres Vásquez  
**Propósito:** Tarea de Diseño e Implementación de Pruebas Unitarias  
**Framework de Testing:** Jest

---

## Casos de Uso Implementados

### Caso de Uso 1: Gestión de Cuenta Bancaria

**Descripción:** Como usuario bancario, quiero poder crear una cuenta, depositar dinero, retirar dinero y consultar mi saldo para gestionar mis finanzas personales.

**Actores:** Cliente bancario

**Funcionalidades cubiertas:**
- ✅ Creación de cuenta bancaria con validación de datos
- ✅ Depósito de dinero con validaciones
- ✅ Retiro de dinero con verificación de fondos
- ✅ Consulta de saldo actual
- ✅ Historial de transacciones

### Caso de Uso 2: Transferencia de Dinero Entre Cuentas

**Descripción:** Como usuario bancario, quiero poder transferir dinero desde mi cuenta a otra cuenta para realizar pagos o envíos de dinero.

**Actores:** Cliente bancario (remitente y destinatario)

**Funcionalidades cubiertas:**
- ✅ Transferencia exitosa entre cuentas
- ✅ Validación de fondos suficientes
- ✅ Registro de transacciones
- ✅ Historial de transferencias
- ✅ Validaciones de seguridad (misma cuenta, datos válidos)

---

## Estructura del Proyecto

```
proyecto-pruebas-unitarias/
├── src/
│   ├── CuentaBancaria.js          # Clase principal de cuenta bancaria
│   └── ServicioTransferencia.js   # Servicio de transferencias
├── __tests__/
│   ├── CuentaBancaria.test.js     # Pruebas del Caso de Uso 1
│   └── ServicioTransferencia.test.js # Pruebas del Caso de Uso 2
├── docs/
│   └── DOCUMENTACION_PRUEBAS.md   # Documentación detallada
├── package.json                    # Configuración del proyecto
└── README.md                       # Este archivo
```

---

## Requisitos Previos

- Node.js versión 14 o superior
- npm (incluido con Node.js)

---

## Instrucciones de Instalación

### 1. Clonar o descargar el proyecto

```bash
# Si usas Git
git clone <URL_DEL_REPOSITORIO>
cd proyecto-pruebas-unitarias

# O simplemente descarga y extrae el ZIP
```

### 2. Instalar dependencias

```bash
npm install
```

Este comando instalará Jest y todas las dependencias necesarias.

---

## Comandos Disponibles

### Ejecutar todas las pruebas

```bash
npm test
```

Este comando ejecuta todas las pruebas unitarias.

### Ejecutar pruebas con modo watch (observación continua)

```bash
npm run test:watch
```

Las pruebas se ejecutarán automáticamente cada vez que guardes cambios.

### Ejecutar pruebas con reporte de cobertura

```bash
npm run test:coverage
```

Este comando muestra el porcentaje de código cubierto por las pruebas.

---

## Resultados Esperados

Al ejecutar `npm test`, deberías ver algo similar a:

```
PASS  __tests__/CuentaBancaria.test.js
PASS  __tests__/ServicioTransferencia.test.js

Test Suites: 2 passed, 2 total
Tests:       XX passed, XX total
Snapshots:   0 total
Time:        X.XXXs
```

### Cobertura de Código

Al ejecutar `npm run test:coverage`, verás un reporte detallado:

```
--------------------|---------|----------|---------|---------|-------------------
File                | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s
--------------------|---------|----------|---------|---------|-------------------
All files           |     100 |      100 |     100 |     100 |
 CuentaBancaria.js  |     100 |      100 |     100 |     100 |
 ServicioTransferencia.js | 100 | 100  |     100 |     100 |
--------------------|---------|----------|---------|---------|-------------------
```

---

## Documentación de Pruebas

Para información detallada sobre cada prueba unitaria, consulta:

📄 **[DOCUMENTACION_PRUEBAS.md](./docs/DOCUMENTACION_PRUEBAS.md)**

Este documento incluye:
- Propósito de cada prueba
- Relación con los casos de uso
- Escenarios cubiertos
- Condiciones de éxito/fallo

---

## Características de las Pruebas

### Cobertura Completa
- ✅ **27 pruebas unitarias** en total
- ✅ **Caminos positivos:** Escenarios exitosos
- ✅ **Caminos negativos:** Manejo de errores
- ✅ **Casos límite:** Valores extremos (cero, saldo completo)
- ✅ **Validaciones:** Entrada de datos

### Buenas Prácticas Implementadas
- ✅ Uso de `describe` para agrupar pruebas relacionadas
- ✅ Uso de `beforeEach` para preparar datos de prueba
- ✅ Nombres descriptivos de pruebas
- ✅ Pruebas independientes entre sí
- ✅ Verificación de múltiples escenarios por funcionalidad

---

## Grabación del Video

### Puntos a cubrir en el video:

1. **Mostrar la estructura del proyecto**
   ```bash
   tree -L 2
   # o
   ls -R
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Ejecutar las pruebas**
   ```bash
   npm test
   ```

4. **Explicar los resultados:**
   - Número de pruebas ejecutadas
   - Pruebas exitosas
   - Cobertura de código

5. **Mostrar el código de una prueba específica** y explicar:
   - Qué funcionalidad está probando
   - Qué se espera que ocurra
   - Cómo se relaciona con el caso de uso

6. **Ejecutar reporte de cobertura**
   ```bash
   npm run test:coverage
   ```

---

## Subir a Git

### Comandos para subir el proyecto:

```bash
# Inicializar repositorio (si no existe)
git init

# Agregar todos los archivos
git add .

# Hacer commit
git commit -m "Implementación de pruebas unitarias para sistema bancario"

# Agregar repositorio remoto
git remote add origin <URL_TU_REPOSITORIO>

# Subir cambios
git push -u origin main
```

---

## Contacto y Soporte

**Estudiante:** Yahinniel Alejandro Torres Vásquez  
**Curso:** Aseguramiento de la Calidad del Software (SQA)  
**Institución:** [Tu institución]

---

## Licencia

Este proyecto es para fines educativos.

---

## Notas Adicionales

- Las pruebas están diseñadas para ser fáciles de entender y modificar
- Cada prueba es independiente y no afecta a las demás
- El proyecto usa las mejores prácticas de Jest y pruebas unitarias
- La cobertura de código debe ser cercana al 100%

**¡Éxito con tu entrega!** 🚀
