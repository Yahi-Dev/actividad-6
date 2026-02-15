const CuentaBancaria = require('../src/CuentaBancaria');

/**
 * CASO DE USO 1: Gestión de Cuenta Bancaria
 * 
 * Descripción: Como usuario bancario, quiero poder crear una cuenta,
 * depositar dinero, retirar dinero y consultar mi saldo para gestionar
 * mis finanzas personales.
 * 
 * Actores: Cliente bancario
 * Precondiciones: El usuario tiene datos válidos para crear una cuenta
 * Postcondiciones: La cuenta es creada y las operaciones se registran correctamente
 */

describe('Caso de Uso 1: Gestión de Cuenta Bancaria', () => {
  
  describe('Creación de cuenta', () => {
    test('Debe crear una cuenta con datos válidos', () => {
      const cuenta = new CuentaBancaria('12345', 'Juan Pérez', 1000);
      
      expect(cuenta.numeroCuenta).toBe('12345');
      expect(cuenta.titular).toBe('Juan Pérez');
      expect(cuenta.saldo).toBe(1200);
    });

    test('Debe crear una cuenta con saldo inicial cero si no se especifica', () => {
      const cuenta = new CuentaBancaria('12345', 'Juan Pérez');
      
      expect(cuenta.saldo).toBe(0);
    });

    test('Debe lanzar error si falta el número de cuenta', () => {
      expect(() => {
        new CuentaBancaria('', 'Juan Pérez');
      }).toThrow('Número de cuenta y titular son requeridos');
    });

    test('Debe lanzar error si falta el titular', () => {
      expect(() => {
        new CuentaBancaria('12345', '');
      }).toThrow('Número de cuenta y titular son requeridos');
    });

    test('Debe lanzar error si el saldo inicial es negativo', () => {
      expect(() => {
        new CuentaBancaria('12345', 'Juan Pérez', -100);
      }).toThrow('El saldo inicial no puede ser negativo');
    });
  });

  describe('Operación de depósito', () => {
    let cuenta;

    beforeEach(() => {
      cuenta = new CuentaBancaria('12345', 'Juan Pérez', 1000);
    });

    test('Debe depositar dinero correctamente', () => {
      const nuevoSaldo = cuenta.depositar(500);
      
      expect(nuevoSaldo).toBe(1500);
      expect(cuenta.obtenerSaldo()).toBe(1500);
    });

    test('Debe registrar el depósito en el historial', () => {
      cuenta.depositar(500);
      const historial = cuenta.obtenerHistorial();
      
      expect(historial).toHaveLength(1);
      expect(historial[0].tipo).toBe('deposito');
      expect(historial[0].monto).toBe(500);
      expect(historial[0].saldoResultante).toBe(1500);
    });

    test('Debe permitir múltiples depósitos', () => {
      cuenta.depositar(500);
      cuenta.depositar(300);
      
      expect(cuenta.obtenerSaldo()).toBe(1800);
      expect(cuenta.obtenerHistorial()).toHaveLength(2);
    });

    test('Debe lanzar error al intentar depositar cantidad negativa', () => {
      expect(() => {
        cuenta.depositar(-100);
      }).toThrow('El monto a depositar debe ser mayor a cero');
    });

    test('Debe lanzar error al intentar depositar cero', () => {
      expect(() => {
        cuenta.depositar(0);
      }).toThrow('El monto a depositar debe ser mayor a cero');
    });
  });

  describe('Operación de retiro', () => {
    let cuenta;

    beforeEach(() => {
      cuenta = new CuentaBancaria('12345', 'Juan Pérez', 1000);
    });

    test('Debe retirar dinero correctamente', () => {
      const nuevoSaldo = cuenta.retirar(300);
      
      expect(nuevoSaldo).toBe(700);
      expect(cuenta.obtenerSaldo()).toBe(700);
    });

    test('Debe registrar el retiro en el historial', () => {
      cuenta.retirar(300);
      const historial = cuenta.obtenerHistorial();
      
      expect(historial).toHaveLength(1);
      expect(historial[0].tipo).toBe('retiro');
      expect(historial[0].monto).toBe(300);
      expect(historial[0].saldoResultante).toBe(700);
    });

    test('Debe lanzar error si no hay fondos suficientes', () => {
      expect(() => {
        cuenta.retirar(1500);
      }).toThrow('Fondos insuficientes');
    });

    test('Debe lanzar error al intentar retirar cantidad negativa', () => {
      expect(() => {
        cuenta.retirar(-100);
      }).toThrow('El monto a retirar debe ser mayor a cero');
    });

    test('Debe lanzar error al intentar retirar cero', () => {
      expect(() => {
        cuenta.retirar(0);
      }).toThrow('El monto a retirar debe ser mayor a cero');
    });

    test('Debe permitir retirar el saldo completo', () => {
      cuenta.retirar(1000);
      
      expect(cuenta.obtenerSaldo()).toBe(0);
    });
  });

  describe('Consulta de saldo y historial', () => {
    let cuenta;

    beforeEach(() => {
      cuenta = new CuentaBancaria('12345', 'Juan Pérez', 1000);
    });

    test('Debe obtener el saldo actual correctamente', () => {
      expect(cuenta.obtenerSaldo()).toBe(1000);
      
      cuenta.depositar(500);
      expect(cuenta.obtenerSaldo()).toBe(1500);
      
      cuenta.retirar(200);
      expect(cuenta.obtenerSaldo()).toBe(1300);
    });

    test('Debe obtener historial vacío si no hay transacciones', () => {
      const historial = cuenta.obtenerHistorial();
      
      expect(historial).toHaveLength(0);
      expect(historial).toEqual([]);
    });

    test('Debe mantener registro completo de todas las transacciones', () => {
      cuenta.depositar(500);  // Saldo: 1500
      cuenta.retirar(200);    // Saldo: 1300
      cuenta.depositar(100);  // Saldo: 1400
      
      const historial = cuenta.obtenerHistorial();
      
      expect(historial).toHaveLength(3);
      expect(historial[0].saldoResultante).toBe(1500);
      expect(historial[1].saldoResultante).toBe(1300);
      expect(historial[2].saldoResultante).toBe(1400);
    });
  });
});
