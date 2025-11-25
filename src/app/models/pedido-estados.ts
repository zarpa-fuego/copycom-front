/**
 * Estados disponibles para un Pedido
 */
export const PEDIDO_ESTADOS = {
  PENDIENTE: 'PENDIENTE',
  EN_PROCESO: 'EN_PROCESO',
  COMPLETADO: 'COMPLETADO',
  CANCELADO: 'CANCELADO'
} as const;

/**
 * Prioridades disponibles para un Pedido
 */
export const PEDIDO_PRIORIDADES = {
  NORMAL: 'NORMAL',
  URGENTE: 'URGENTE',
  MUY_URGENTE: 'MUY_URGENTE'
} as const;

/**
 * Opciones para selects de estado de pedido
 */
export const PEDIDO_ESTADO_OPTIONS = [
  { value: PEDIDO_ESTADOS.PENDIENTE, label: 'Pendiente' },
  { value: PEDIDO_ESTADOS.EN_PROCESO, label: 'En Proceso' },
  { value: PEDIDO_ESTADOS.COMPLETADO, label: 'Completado' },
  { value: PEDIDO_ESTADOS.CANCELADO, label: 'Cancelado' }
];

/**
 * Opciones para selects de prioridad de pedido
 */
export const PEDIDO_PRIORIDAD_OPTIONS = [
  { value: PEDIDO_PRIORIDADES.NORMAL, label: 'Normal' },
  { value: PEDIDO_PRIORIDADES.URGENTE, label: 'Urgente' },
  { value: PEDIDO_PRIORIDADES.MUY_URGENTE, label: 'Muy Urgente' }
];

