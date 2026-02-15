/**
 * Clase que representa una cuenta bancaria
 */
class CuentaBancaria {
  constructor(numeroCuenta, titular, saldoInicial = 0) {
    if (!numeroCuenta || !titular) {
      throw new Error('Número de cuenta y titular son requeridos');
    }
    
    if (saldoInicial < 0) {
      throw new Error('El saldo inicial no puede ser negativo');
    }

    this.numeroCuenta = numeroCuenta;
    this.titular = titular;
    this.saldo = saldoInicial;
    this.historialTransacciones = [];
  }

  /**
   * Deposita dinero en la cuenta
   * @param {number} monto - Cantidad a depositar
   * @returns {number} Nuevo saldo
   */
  depositar(monto) {
    if (monto <= 0) {
      throw new Error('El monto a depositar debe ser mayor a cero');
    }

    this.saldo += monto;
    this.historialTransacciones.push({
      tipo: 'deposito',
      monto: monto,
      fecha: new Date(),
      saldoResultante: this.saldo
    });

    return this.saldo;
  }

  /**
   * Retira dinero de la cuenta
   * @param {number} monto - Cantidad a retirar
   * @returns {number} Nuevo saldo
   */
  retirar(monto) {
    if (monto <= 0) {
      throw new Error('El monto a retirar debe ser mayor a cero');
    }

    if (monto > this.saldo) {
      throw new Error('Fondos insuficientes');
    }

    this.saldo -= monto;
    this.historialTransacciones.push({
      tipo: 'retiro',
      monto: monto,
      fecha: new Date(),
      saldoResultante: this.saldo
    });

    return this.saldo;
  }

  /**
   * Obtiene el saldo actual
   * @returns {number} Saldo actual
   */
  obtenerSaldo() {
    return this.saldo;
  }

  /**
   * Obtiene el historial de transacciones
   * @returns {Array} Historial completo
   */
  obtenerHistorial() {
    return [...this.historialTransacciones];
  }
}

module.exports = CuentaBancaria;
