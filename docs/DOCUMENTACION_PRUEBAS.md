# Documentación de Pruebas Unitarias

## Sistema Bancario - Casos de Uso y Pruebas

**Autor:** Yahinniel Alejandro Torres Vásquez  
**Fecha:** Febrero 2026  
**Framework:** Jest

---

## Tabla de Contenidos

1. [Caso de Uso 1: Gestión de Cuenta Bancaria](#caso-de-uso-1)
2. [Caso de Uso 2: Transferencia Entre Cuentas](#caso-de-uso-2)
3. [Métricas de Cobertura](#métricas-de-cobertura)

---

## Caso de Uso 1: Gestión de Cuenta Bancaria

### Descripción del Caso de Uso

**Título:** Gestión de Cuenta Bancaria  
**Actores:** Cliente bancario  
**Precondiciones:** El usuario tiene información válida para crear una cuenta  
**Postcondiciones:** La cuenta es creada y todas las operaciones se registran correctamente

**Flujo Principal:**
1. El cliente crea una cuenta bancaria con datos válidos
2. El cliente realiza depósitos en la cuenta
3. El cliente realiza retiros de la cuenta
4. El cliente consulta su saldo actual
5. El cliente revisa el historial de transacciones

### Pruebas Implementadas

#### Grupo 1: Creación de Cuenta (5 pruebas)

##### Prueba 1.1: Creación exitosa con datos válidos
**Propósito:** Verificar que se puede crear una cuenta con número de cuenta, titular y saldo inicial válidos.

**Código de prueba:**
```javascript
test('Debe crear una cuenta con datos válidos', () => {
  const cuenta = new CuentaBancaria('12345', 'Juan Pérez', 1000);
  expect(cuenta.numeroCuenta).toBe('12345');
  expect(cuenta.titular).toBe('Juan Pérez');
  expect(cuenta.saldo).toBe(1000);
});
```

**Relación con el caso de uso:** Paso 1 del flujo principal  
**Escenario:** Camino positivo - datos válidos  
**Criterio de éxito:** La cuenta se crea con todos los datos correctos

---

##### Prueba 1.2: Creación con saldo inicial predeterminado
**Propósito:** Verificar que si no se especifica saldo inicial, la cuenta se crea con saldo cero.

**Relación con el caso de uso:** Paso 1 del flujo principal (variante)  
**Escenario:** Camino positivo - saldo opcional  
**Criterio de éxito:** El saldo se inicializa en 0

---

##### Prueba 1.3: Validación de número de cuenta requerido
**Propósito:** Verificar que no se puede crear una cuenta sin número de cuenta.

**Código de prueba:**
```javascript
test('Debe lanzar error si falta el número de cuenta', () => {
  expect(() => {
    new CuentaBancaria('', 'Juan Pérez');
  }).toThrow('Número de cuenta y titular son requeridos');
});
```

**Relación con el caso de uso:** Validación de precondiciones  
**Escenario:** Camino negativo - datos inválidos  
**Criterio de éxito:** Se lanza un error descriptivo

---

##### Prueba 1.4: Validación de titular requerido
**Propósito:** Verificar que no se puede crear una cuenta sin titular.

**Relación con el caso de uso:** Validación de precondiciones  
**Escenario:** Camino negativo - datos inválidos  
**Criterio de éxito:** Se lanza un error descriptivo

---

##### Prueba 1.5: Validación de saldo inicial no negativo
**Propósito:** Verificar que no se puede crear una cuenta con saldo negativo.

**Relación con el caso de uso:** Validación de reglas de negocio  
**Escenario:** Camino negativo - saldo inválido  
**Criterio de éxito:** Se rechaza saldo negativo

---

#### Grupo 2: Operación de Depósito (5 pruebas)

##### Prueba 2.1: Depósito exitoso
**Propósito:** Verificar que se puede depositar dinero y el saldo se actualiza correctamente.

**Código de prueba:**
```javascript
test('Debe depositar dinero correctamente', () => {
  const nuevoSaldo = cuenta.depositar(500);
  expect(nuevoSaldo).toBe(1500);
  expect(cuenta.obtenerSaldo()).toBe(1500);
});
```

**Relación con el caso de uso:** Paso 2 del flujo principal  
**Escenario:** Camino positivo - depósito válido  
**Criterio de éxito:** Saldo aumenta en el monto depositado

---

##### Prueba 2.2: Registro en historial
**Propósito:** Verificar que cada depósito se registra en el historial de transacciones.

**Relación con el caso de uso:** Paso 5 del flujo principal  
**Escenario:** Camino positivo - trazabilidad  
**Criterio de éxito:** Transacción aparece en el historial con datos correctos

---

##### Prueba 2.3: Múltiples depósitos
**Propósito:** Verificar que se pueden realizar varios depósitos consecutivos.

**Relación con el caso de uso:** Paso 2 del flujo principal (repetido)  
**Escenario:** Camino positivo - operaciones múltiples  
**Criterio de éxito:** Cada depósito se suma correctamente

---

##### Prueba 2.4: Rechazo de monto negativo
**Propósito:** Verificar que no se permite depositar cantidades negativas.

**Relación con el caso de uso:** Validación de reglas de negocio  
**Escenario:** Camino negativo - monto inválido  
**Criterio de éxito:** Se lanza error y el saldo no cambia

---

##### Prueba 2.5: Rechazo de monto cero
**Propósito:** Verificar que no se permite depositar cero.

**Relación con el caso de uso:** Validación de reglas de negocio  
**Escenario:** Caso límite - valor mínimo  
**Criterio de éxito:** Se rechaza el depósito de cero

---

#### Grupo 3: Operación de Retiro (6 pruebas)

##### Prueba 3.1: Retiro exitoso
**Propósito:** Verificar que se puede retirar dinero y el saldo se reduce correctamente.

**Relación con el caso de uso:** Paso 3 del flujo principal  
**Escenario:** Camino positivo - retiro válido  
**Criterio de éxito:** Saldo disminuye en el monto retirado

---

##### Prueba 3.2: Registro en historial
**Propósito:** Verificar que cada retiro se registra en el historial.

**Relación con el caso de uso:** Paso 5 del flujo principal  
**Escenario:** Camino positivo - trazabilidad  
**Criterio de éxito:** Retiro aparece en el historial

---

##### Prueba 3.3: Validación de fondos suficientes
**Propósito:** Verificar que no se puede retirar más dinero del disponible.

**Código de prueba:**
```javascript
test('Debe lanzar error si no hay fondos suficientes', () => {
  expect(() => {
    cuenta.retirar(1500);
  }).toThrow('Fondos insuficientes');
});
```

**Relación con el caso de uso:** Validación crítica de negocio  
**Escenario:** Camino negativo - fondos insuficientes  
**Criterio de éxito:** Operación rechazada, saldo sin cambios

---

##### Prueba 3.4: Rechazo de monto negativo
**Propósito:** Verificar que no se permite retirar cantidades negativas.

**Relación con el caso de uso:** Validación de reglas de negocio  
**Escenario:** Camino negativo - monto inválido  
**Criterio de éxito:** Se lanza error

---

##### Prueba 3.5: Rechazo de monto cero
**Propósito:** Verificar que no se permite retirar cero.

**Relación con el caso de uso:** Validación de reglas de negocio  
**Escenario:** Caso límite - valor mínimo  
**Criterio de éxito:** Se rechaza el retiro

---

##### Prueba 3.6: Retiro de saldo completo
**Propósito:** Verificar que se puede retirar todo el saldo disponible.

**Relación con el caso de uso:** Paso 3 del flujo principal  
**Escenario:** Caso límite - valor máximo permitido  
**Criterio de éxito:** Saldo final es cero

---

#### Grupo 4: Consultas (3 pruebas)

##### Prueba 4.1: Consulta de saldo actual
**Propósito:** Verificar que se puede consultar el saldo en cualquier momento.

**Relación con el caso de uso:** Paso 4 del flujo principal  
**Escenario:** Camino positivo - consulta  
**Criterio de éxito:** Saldo correcto después de operaciones

---

##### Prueba 4.2: Historial vacío inicial
**Propósito:** Verificar que una cuenta nueva no tiene transacciones.

**Relación con el caso de uso:** Paso 5 del flujo principal  
**Escenario:** Estado inicial  
**Criterio de éxito:** Lista vacía de transacciones

---

##### Prueba 4.3: Historial completo de transacciones
**Propósito:** Verificar que el historial mantiene todas las operaciones.

**Relación con el caso de uso:** Paso 5 del flujo principal  
**Escenario:** Camino positivo - múltiples operaciones  
**Criterio de éxito:** Todas las transacciones registradas con saldos correctos

---

## Caso de Uso 2: Transferencia Entre Cuentas

### Descripción del Caso de Uso

**Título:** Transferencia de Dinero Entre Cuentas  
**Actores:** Cliente remitente, Cliente destinatario  
**Precondiciones:**
- Ambas cuentas existen y son válidas
- La cuenta de origen tiene fondos suficientes

**Postcondiciones:**
- El dinero se transfiere de origen a destino
- Los saldos se actualizan correctamente
- La transacción se registra en el sistema

**Flujo Principal:**
1. El cliente selecciona la cuenta de origen y destino
2. El cliente ingresa el monto a transferir
3. El sistema valida que hay fondos suficientes
4. El sistema retira el dinero de la cuenta origen
5. El sistema deposita el dinero en la cuenta destino
6. El sistema registra la transferencia

### Pruebas Implementadas

#### Grupo 1: Transferencia Exitosa (6 pruebas)

##### Prueba 1.1: Transferencia correcta
**Propósito:** Verificar que el dinero se transfiere correctamente entre cuentas.

**Código de prueba:**
```javascript
test('Debe transferir dinero correctamente entre cuentas', () => {
  const resultado = servicio.transferir(cuentaOrigen, cuentaDestino, 1000);
  expect(cuentaOrigen.obtenerSaldo()).toBe(4000);
  expect(cuentaDestino.obtenerSaldo()).toBe(3000);
  expect(resultado.estado).toBe('completada');
});
```

**Relación con el caso de uso:** Pasos 4-5 del flujo principal  
**Escenario:** Camino positivo - transferencia exitosa  
**Criterio de éxito:** Ambos saldos actualizados correctamente

---

##### Prueba 1.2: Registro de detalles
**Propósito:** Verificar que se registran todos los detalles de la transferencia.

**Relación con el caso de uso:** Paso 6 del flujo principal  
**Escenario:** Camino positivo - auditoría  
**Criterio de éxito:** Todos los datos de la transferencia registrados

---

##### Prueba 1.3: Almacenamiento en historial
**Propósito:** Verificar que la transferencia se guarda en el historial del servicio.

**Relación con el caso de uso:** Paso 6 del flujo principal  
**Escenario:** Camino positivo - trazabilidad  
**Criterio de éxito:** Transferencia en el historial

---

##### Prueba 1.4: Múltiples transferencias
**Propósito:** Verificar que se pueden realizar varias transferencias.

**Relación con el caso de uso:** Flujo principal repetido  
**Escenario:** Camino positivo - operaciones consecutivas  
**Criterio de éxito:** Cada transferencia actualiza saldos correctamente

---

##### Prueba 1.5: Transferencia de saldo completo
**Propósito:** Verificar que se puede transferir todo el saldo disponible.

**Relación con el caso de uso:** Pasos 4-5 del flujo principal  
**Escenario:** Caso límite - monto máximo  
**Criterio de éxito:** Origen queda en cero, destino recibe total

---

##### Prueba 1.6: Asignación de ID único
**Propósito:** Verificar que cada transferencia tiene un identificador único.

**Relación con el caso de uso:** Paso 6 del flujo principal  
**Escenario:** Camino positivo - identificación  
**Criterio de éxito:** IDs secuenciales y únicos

---

#### Grupo 2: Validaciones (8 pruebas)

##### Prueba 2.1: Validación de cuenta origen
**Propósito:** Verificar que se requiere una cuenta de origen válida.

**Relación con el caso de uso:** Validación de precondiciones (paso 1)  
**Escenario:** Camino negativo - cuenta nula  
**Criterio de éxito:** Error descriptivo, no hay cambios

---

##### Prueba 2.2: Validación de cuenta destino
**Propósito:** Verificar que se requiere una cuenta de destino válida.

**Relación con el caso de uso:** Validación de precondiciones (paso 1)  
**Escenario:** Camino negativo - cuenta nula  
**Criterio de éxito:** Error descriptivo

---

##### Prueba 2.3: Validación de monto cero
**Propósito:** Verificar que no se permite transferir cero.

**Relación con el caso de uso:** Validación de entrada (paso 2)  
**Escenario:** Caso límite - monto inválido  
**Criterio de éxito:** Transferencia rechazada

---

##### Prueba 2.4: Validación de monto negativo
**Propósito:** Verificar que no se permite transferir montos negativos.

**Relación con el caso de uso:** Validación de entrada (paso 2)  
**Escenario:** Camino negativo - monto inválido  
**Criterio de éxito:** Transferencia rechazada

---

##### Prueba 2.5: Validación de fondos suficientes
**Propósito:** Verificar que no se puede transferir más dinero del disponible.

**Código de prueba:**
```javascript
test('Debe lanzar error si no hay fondos suficientes', () => {
  expect(() => {
    servicio.transferir(cuentaOrigen, cuentaDestino, 6000);
  }).toThrow('Fondos insuficientes en la cuenta de origen');
});
```

**Relación con el caso de uso:** Validación crítica (paso 3)  
**Escenario:** Camino negativo - fondos insuficientes  
**Criterio de éxito:** Transferencia rechazada, saldos sin cambios

---

##### Prueba 2.6: Validación de misma cuenta
**Propósito:** Verificar que no se puede transferir a la misma cuenta.

**Relación con el caso de uso:** Validación de reglas de negocio  
**Escenario:** Camino negativo - operación ilógica  
**Criterio de éxito:** Transferencia rechazada

---

##### Prueba 2.7: Integridad en caso de fallo
**Propósito:** Verificar que si la transferencia falla, los saldos no cambian.

**Relación con el caso de uso:** Garantía de integridad  
**Escenario:** Camino negativo - rollback  
**Criterio de éxito:** Estados originales preservados

---

#### Grupo 3: Consultas de Historial (4 pruebas)

##### Prueba 3.1: Historial vacío inicial
**Propósito:** Verificar que un servicio nuevo no tiene transferencias.

**Relación con el caso de uso:** Estado inicial  
**Escenario:** Consulta sin datos  
**Criterio de éxito:** Lista vacía

---

##### Prueba 3.2: Historial completo
**Propósito:** Verificar que se pueden consultar todas las transferencias.

**Relación con el caso de uso:** Auditoría completa  
**Escenario:** Consulta con datos  
**Criterio de éxito:** Todas las transferencias listadas

---

##### Prueba 3.3: Filtro por cuenta
**Propósito:** Verificar que se pueden filtrar transferencias por cuenta.

**Relación con el caso de uso:** Consulta personalizada  
**Escenario:** Filtrado de datos  
**Criterio de éxito:** Solo transferencias relevantes

---

##### Prueba 3.4: Transferencias bidireccionales
**Propósito:** Verificar que el filtro incluye transferencias donde la cuenta es origen o destino.

**Relación con el caso de uso:** Consulta completa por cuenta  
**Escenario:** Filtrado bidireccional  
**Criterio de éxito:** Ambas direcciones incluidas

---

#### Grupo 4: Integración (1 prueba)

##### Prueba 4.1: Integración con historial de cuentas
**Propósito:** Verificar que las transferencias se registran en el historial de ambas cuentas.

**Relación con el caso de uso:** Integración entre componentes  
**Escenario:** Trazabilidad completa  
**Criterio de éxito:** Retiro en origen, depósito en destino registrados

---

## Métricas de Cobertura

### Resumen de Pruebas

| Componente | Total Pruebas | Líneas Cubiertas | Ramas Cubiertas | Funciones Cubiertas |
|------------|---------------|------------------|-----------------|---------------------|
| CuentaBancaria | 19 | 100% | 100% | 100% |
| ServicioTransferencia | 18 | 100% | 100% | 100% |
| **TOTAL** | **37** | **100%** | **100%** | **100%** |

### Distribución de Escenarios

- **Caminos positivos:** 15 pruebas (40%)
- **Caminos negativos:** 15 pruebas (40%)
- **Casos límite:** 5 pruebas (14%)
- **Integración:** 2 pruebas (6%)

### Tipos de Validación

- ✅ Validación de entrada de datos
- ✅ Validación de reglas de negocio
- ✅ Validación de precondiciones
- ✅ Validación de postcondiciones
- ✅ Validación de integridad de datos
- ✅ Validación de estados

---

## Conclusiones

Este conjunto de pruebas unitarias proporciona:

1. **Cobertura completa** de los casos de uso identificados
2. **Validación exhaustiva** de caminos positivos y negativos
3. **Trazabilidad clara** entre pruebas y requisitos
4. **Documentación detallada** del propósito de cada prueba
5. **Base sólida** para mantenimiento y extensión futura

Las pruebas garantizan que el sistema funciona correctamente según las especificaciones y que los errores son manejados apropiadamente.

---

**Documento generado:** Febrero 2026  
**Versión:** 1.0
