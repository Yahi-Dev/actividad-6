/**
 * Clase que maneja transferencias entre cuentas bancarias
 */
class ServicioTransferencia {
  constructor() {
    this.historialTransferencias = [];
  }

  /**
   * Realiza una transferencia entre dos cuentas
   * @param {CuentaBancaria} cuentaOrigen - Cuenta de origen
   * @param {CuentaBancaria} cuentaDestino - Cuenta de destino
   * @param {number} monto - Cantidad a transferir
   * @returns {Object} Detalles de la transferencia
   */
  transferir(cuentaOrigen, cuentaDestino, monto) {
    if (!cuentaOrigen || !cuentaDestino) {
      throw new Error('Ambas cuentas son requeridas para realizar la transferencia');
    }

    if (monto <= 0) {
      throw new Error('El monto a transferir debe ser mayor a cero');
    }

    if (cuentaOrigen.numeroCuenta === cuentaDestino.numeroCuenta) {
      throw new Error('No se puede transferir a la misma cuenta');
    }

    // Verificar fondos suficientes
    if (cuentaOrigen.obtenerSaldo() < monto) {
      throw new Error('Fondos insuficientes en la cuenta de origen');
    }

    // Realizar la transferencia
    const saldoOrigenAntes = cuentaOrigen.obtenerSaldo();
    const saldoDestinoAntes = cuentaDestino.obtenerSaldo();

    cuentaOrigen.retirar(monto);
    cuentaDestino.depositar(monto);

    const transferencia = {
      id: this.historialTransferencias.length + 1,
      cuentaOrigen: cuentaOrigen.numeroCuenta,
      cuentaDestino: cuentaDestino.numeroCuenta,
      monto: monto,
      fecha: new Date(),
      saldoOrigenAntes: saldoOrigenAntes,
      saldoOrigenDespues: cuentaOrigen.obtenerSaldo(),
      saldoDestinoAntes: saldoDestinoAntes,
      saldoDestinoDespues: cuentaDestino.obtenerSaldo(),
      estado: 'completada'
    };

    this.historialTransferencias.push(transferencia);

    return transferencia;
  }

  /**
   * Obtiene el historial completo de transferencias
   * @returns {Array} Historial de transferencias
   */
  obtenerHistorialTransferencias() {
    return [...this.historialTransferencias];
  }

  /**
   * Obtiene transferencias realizadas desde una cuenta específica
   * @param {string} numeroCuenta - Número de cuenta
   * @returns {Array} Transferencias de la cuenta
   */
  obtenerTransferenciasPorCuenta(numeroCuenta) {
    return this.historialTransferencias.filter(
      t => t.cuentaOrigen === numeroCuenta || t.cuentaDestino === numeroCuenta
    );
  }
}

module.exports = ServicioTransferencia;
