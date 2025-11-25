export interface EnvioModel {
  id?: number;
  idPedido: number;
  direccionOrigen: string;
  direccionDestino: string;
  transportista: string;
  numeroGuia: string;
  estadoEnvio: string; // EN_PREPARACION, EN_TRANSITO, EN_REPARTO, ENTREGADO, CANCELADO
  fechaEnvio?: string | Date;
  fechaEstimadaEntrega?: string | Date;
  fechaRealEntrega?: string | Date;
  observaciones?: string;
  creadoEn?: string | Date;
  actualizadoEn?: string | Date;
}

