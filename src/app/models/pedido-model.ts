export interface PedidoModel {
  id?: number;
  numeroPedido: string;
  estadoPedido: string; // PENDIENTE, EN_PROCESO, COMPLETADO, CANCELADO
  prioridad: string; // NORMAL, URGENTE, MUY_URGENTE
  subtotal: string;
  descuento: string;
  total: string;
  idCliente: string;
  fechaPedido?: string | Date;
  fechaEntregaEstimada?: string | Date;
  observaciones?: string;
  creadoEn?: string | Date;
  actualizadoEn?: string | Date;
}

