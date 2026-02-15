# Guía para Grabación del Video

## Duración Recomendada: 3-5 minutos

---

## Script Sugerido para el Video

### Introducción (30 segundos)

**[Mostrar pantalla]**

"Hola, soy Yahinniel Torres y les voy a presentar mi proyecto de pruebas unitarias para el curso de Aseguramiento de la Calidad del Software.

He implementado un sistema bancario simple con dos casos de uso: gestión de cuentas bancarias y transferencias entre cuentas. Voy a demostrar cómo funcionan las pruebas unitarias utilizando Jest."

---

### Parte 1: Estructura del Proyecto (30 segundos)

**[Mostrar la estructura de carpetas]**

```bash
tree -L 2
# o
ls -R
```

"Como pueden ver, el proyecto está organizado en carpetas:
- **src/** contiene el código fuente con las clases CuentaBancaria y ServicioTransferencia
- **__tests__/** contiene las pruebas unitarias para cada componente
- **docs/** tiene la documentación detallada de todas las pruebas"

---

### Parte 2: Instalación (20 segundos)

**[Ejecutar el comando]**

```bash
npm install
```

"Primero instalamos las dependencias. Esto descargará Jest, que es el framework que usaremos para las pruebas."

---

### Parte 3: Ejecutar las Pruebas (60 segundos)

**[Ejecutar pruebas]**

```bash
npm test
```

"Ahora ejecuto todas las pruebas. Como pueden ver:

- Tenemos 37 pruebas en total
- Todas están pasando exitosamente (en verde)
- Las pruebas están agrupadas por caso de uso

**[Scroll por los resultados]**

Para el Caso de Uso 1 - Gestión de Cuenta Bancaria, tenemos pruebas para:
- Creación de cuenta con validaciones
- Depósitos de dinero
- Retiros con verificación de fondos
- Consultas de saldo e historial

Para el Caso de Uso 2 - Transferencias, probamos:
- Transferencias exitosas
- Validaciones de seguridad
- Registro de operaciones
- Consultas de historial"

---

### Parte 4: Explicar una Prueba Específica (60 segundos)

**[Abrir el archivo CuentaBancaria.test.js]**

```bash
cat __tests__/CuentaBancaria.test.js | head -50
```

"Déjenme mostrarles una prueba específica.

**[Scroll a la prueba de fondos insuficientes]**

Esta prueba verifica que no se puede retirar más dinero del que hay en la cuenta. 

Primero creamos una cuenta con 1000 pesos. Luego intentamos retirar 1500, que es más de lo disponible. La prueba verifica que se lanza un error con el mensaje 'Fondos insuficientes'.

Esto es importante porque protege el sistema de operaciones inválidas y garantiza la integridad de los datos."

---

### Parte 5: Cobertura de Código (30 segundos)

**[Ejecutar cobertura]**

```bash
npm run test:coverage
```

"Ahora vemos el reporte de cobertura.

**[Señalar los porcentajes]**

Como pueden ver, tenemos 100% de cobertura en:
- Sentencias (statements)
- Ramas (branches)
- Funciones (functions)
- Líneas (lines)

Esto significa que cada línea de código, cada función y cada condición está siendo probada."

---

### Parte 6: Documentación (20 segundos)

**[Mostrar el archivo DOCUMENTACION_PRUEBAS.md]**

```bash
cat docs/DOCUMENTACION_PRUEBAS.md | head -50
```

"El proyecto incluye documentación completa donde explico:
- El propósito de cada prueba
- Cómo se relaciona con los casos de uso
- Los escenarios que cubre
- Los criterios de éxito"

---

### Conclusión (20 segundos)

**[Volver a la pantalla principal]**

"En resumen, este proyecto demuestra:
- Diseño completo de pruebas unitarias para 2 casos de uso
- 37 pruebas que cubren caminos positivos, negativos y casos límite
- 100% de cobertura de código
- Documentación clara y detallada

Todo el código está disponible en mi repositorio de Git. Gracias por su atención."

---

## Comandos Rápidos para el Video

```bash
# 1. Mostrar estructura
tree -L 2
# o alternativamente:
ls -R

# 2. Instalar dependencias
npm install

# 3. Ejecutar pruebas
npm test

# 4. Ver una prueba específica
cat __tests__/CuentaBancaria.test.js | grep -A 10 "fondos insuficientes"

# 5. Ver cobertura
npm run test:coverage

# 6. Ver documentación
cat docs/DOCUMENTACION_PRUEBAS.md | head -100
```

---

## Tips para una Buena Grabación

### Antes de grabar:
- ✅ Asegúrate de que todas las pruebas pasen
- ✅ Cierra aplicaciones innecesarias
- ✅ Aumenta el tamaño de la fuente de la terminal
- ✅ Usa un fondo de pantalla limpio
- ✅ Ten el script a mano

### Durante la grabación:
- 🎤 Habla claro y a velocidad moderada
- 👀 Señala con el cursor lo que estás explicando
- ⏸️ Haz pausas breves entre secciones
- 🔍 Acerca el zoom si es necesario para ver detalles

### Después de grabar:
- 👁️ Revisa el video completo
- 🔊 Verifica que el audio se escuche bien
- ✂️ Edita si hay pausas muy largas o errores

---

## Estructura Alternativa (Video Corto - 2 minutos)

Si necesitas un video más corto:

1. **Introducción** (15 seg): Nombre, proyecto, tecnología
2. **Ejecutar pruebas** (45 seg): `npm test` y explicar resultados
3. **Una prueba ejemplo** (30 seg): Mostrar código de una prueba
4. **Cobertura** (20 seg): `npm run test:coverage`
5. **Conclusión** (10 seg): Resumen rápido

---

## Checklist Final

Antes de subir el video, verifica:

- [ ] El video muestra tu nombre/identificación
- [ ] Se ejecutan las pruebas y todas pasan
- [ ] Se explica al menos un caso de uso claramente
- [ ] Se muestra la cobertura de código
- [ ] El audio es claro y entendible
- [ ] El video tiene entre 2-5 minutos
- [ ] Se menciona que está en Git

---

**¡Mucha suerte con tu video!** 🎬🚀
