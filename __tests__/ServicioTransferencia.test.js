const CuentaBancaria = require('../src/CuentaBancaria');
const ServicioTransferencia = require('../src/ServicioTransferencia');

/**
 * CASO DE USO 2: Transferencia de Dinero Entre Cuentas
 * 
 * Descripción: Como usuario bancario, quiero poder transferir dinero
 * desde mi cuenta a otra cuenta para realizar pagos o envíos de dinero.
 * 
 * Actores: Cliente bancario (remitente y destinatario)
 * Precondiciones: 
 *   - Ambas cuentas existen y son válidas
 *   - La cuenta de origen tiene fondos suficientes
 * Postcondiciones: 
 *   - El dinero se transfiere correctamente
 *   - Los saldos se actualizan
 *   - La transacción se registra
 */

describe('Caso de Uso 2: Transferencia de Dinero Entre Cuentas', () => {
  
  let servicio;
  let cuentaOrigen;
  let cuentaDestino;

  beforeEach(() => {
    servicio = new ServicioTransferencia();
    cuentaOrigen = new CuentaBancaria('001', 'María González', 5000);
    cuentaDestino = new CuentaBancaria('002', 'Carlos Rodríguez', 2000);
  });

  describe('Transferencia exitosa', () => {
    test('Debe transferir dinero correctamente entre cuentas', () => {
      const resultado = servicio.transferir(cuentaOrigen, cuentaDestino, 1000);
      
      expect(cuentaOrigen.obtenerSaldo()).toBe(4000);
      expect(cuentaDestino.obtenerSaldo()).toBe(3000);
      expect(resultado.estado).toBe('completada');
    });

    test('Debe registrar los detalles de la transferencia', () => {
      const resultado = servicio.transferir(cuentaOrigen, cuentaDestino, 1000);
      
      expect(resultado.cuentaOrigen).toBe('001');
      expect(resultado.cuentaDestino).toBe('002');
      expect(resultado.monto).toBe(1000);
      expect(resultado.saldoOrigenAntes).toBe(5000);
      expect(resultado.saldoOrigenDespues).toBe(4000);
      expect(resultado.saldoDestinoAntes).toBe(2000);
      expect(resultado.saldoDestinoDespues).toBe(3000);
    });

    test('Debe almacenar la transferencia en el historial', () => {
      servicio.transferir(cuentaOrigen, cuentaDestino, 1000);
      const historial = servicio.obtenerHistorialTransferencias();
      
      expect(historial).toHaveLength(1);
      expect(historial[0].monto).toBe(1000);
    });

    test('Debe permitir múltiples transferencias', () => {
      servicio.transferir(cuentaOrigen, cuentaDestino, 1000);
      servicio.transferir(cuentaOrigen, cuentaDestino, 500);
      
      expect(cuentaOrigen.obtenerSaldo()).toBe(3500);
      expect(cuentaDestino.obtenerSaldo()).toBe(3500);
      expect(servicio.obtenerHistorialTransferencias()).toHaveLength(2);
    });

    test('Debe permitir transferir todo el saldo disponible', () => {
      servicio.transferir(cuentaOrigen, cuentaDestino, 5000);
      
      expect(cuentaOrigen.obtenerSaldo()).toBe(0);
      expect(cuentaDestino.obtenerSaldo()).toBe(7000);
    });

    test('Debe asignar ID único a cada transferencia', () => {
      const transferencia1 = servicio.transferir(cuentaOrigen, cuentaDestino, 500);
      const transferencia2 = servicio.transferir(cuentaOrigen, cuentaDestino, 300);
      
      expect(transferencia1.id).toBe(1);
      expect(transferencia2.id).toBe(2);
    });
  });

  describe('Validaciones de transferencia', () => {
    test('Debe lanzar error si la cuenta de origen no existe', () => {
      expect(() => {
        servicio.transferir(null, cuentaDestino, 1000);
      }).toThrow('Ambas cuentas son requeridas para realizar la transferencia');
    });

    test('Debe lanzar error si la cuenta de destino no existe', () => {
      expect(() => {
        servicio.transferir(cuentaOrigen, null, 1000);
      }).toThrow('Ambas cuentas son requeridas para realizar la transferencia');
    });

    test('Debe lanzar error si el monto es cero', () => {
      expect(() => {
        servicio.transferir(cuentaOrigen, cuentaDestino, 0);
      }).toThrow('El monto a transferir debe ser mayor a cero');
    });

    test('Debe lanzar error si el monto es negativo', () => {
      expect(() => {
        servicio.transferir(cuentaOrigen, cuentaDestino, -500);
      }).toThrow('El monto a transferir debe ser mayor a cero');
    });

    test('Debe lanzar error si no hay fondos suficientes', () => {
      expect(() => {
        servicio.transferir(cuentaOrigen, cuentaDestino, 6000);
      }).toThrow('Fondos insuficientes en la cuenta de origen');
    });

    test('Debe lanzar error al intentar transferir a la misma cuenta', () => {
      expect(() => {
        servicio.transferir(cuentaOrigen, cuentaOrigen, 1000);
      }).toThrow('No se puede transferir a la misma cuenta');
    });

    test('No debe modificar saldos si la transferencia falla', () => {
      const saldoOrigenInicial = cuentaOrigen.obtenerSaldo();
      const saldoDestinoInicial = cuentaDestino.obtenerSaldo();
      
      try {
        servicio.transferir(cuentaOrigen, cuentaDestino, 10000);
      } catch (error) {
        // Se espera el error
      }
      
      expect(cuentaOrigen.obtenerSaldo()).toBe(saldoOrigenInicial);
      expect(cuentaDestino.obtenerSaldo()).toBe(saldoDestinoInicial);
    });
  });

  describe('Consulta de historial de transferencias', () => {
    test('Debe obtener historial vacío si no hay transferencias', () => {
      const historial = servicio.obtenerHistorialTransferencias();
      
      expect(historial).toHaveLength(0);
      expect(historial).toEqual([]);
    });

    test('Debe obtener todas las transferencias realizadas', () => {
      servicio.transferir(cuentaOrigen, cuentaDestino, 1000);
      servicio.transferir(cuentaOrigen, cuentaDestino, 500);
      servicio.transferir(cuentaDestino, cuentaOrigen, 300);
      
      const historial = servicio.obtenerHistorialTransferencias();
      
      expect(historial).toHaveLength(3);
    });

    test('Debe obtener transferencias por cuenta específica', () => {
      const cuenta3 = new CuentaBancaria('003', 'Ana López', 3000);
      
      servicio.transferir(cuentaOrigen, cuentaDestino, 1000);
      servicio.transferir(cuentaOrigen, cuenta3, 500);
      servicio.transferir(cuenta3, cuentaDestino, 200);
      
      const transferencias001 = servicio.obtenerTransferenciasPorCuenta('001');
      
      expect(transferencias001).toHaveLength(2);
    });

    test('Debe incluir transferencias como origen y destino', () => {
      servicio.transferir(cuentaOrigen, cuentaDestino, 1000);
      servicio.transferir(cuentaDestino, cuentaOrigen, 500);
      
      const transferencias002 = servicio.obtenerTransferenciasPorCuenta('002');
      
      expect(transferencias002).toHaveLength(2);
    });
  });

  describe('Integración con historial de cuentas', () => {
    test('Debe registrar retiro en cuenta origen y depósito en cuenta destino', () => {
      servicio.transferir(cuentaOrigen, cuentaDestino, 1000);
      
      const historialOrigen = cuentaOrigen.obtenerHistorial();
      const historialDestino = cuentaDestino.obtenerHistorial();
      
      expect(historialOrigen).toHaveLength(1);
      expect(historialOrigen[0].tipo).toBe('retiro');
      expect(historialOrigen[0].monto).toBe(1000);
      
      expect(historialDestino).toHaveLength(1);
      expect(historialDestino[0].tipo).toBe('deposito');
      expect(historialDestino[0].monto).toBe(1000);
    });
  });
});
