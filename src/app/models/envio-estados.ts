/**
 * Estados disponibles para un Envío
 */
export const ENVIO_ESTADOS = {
  EN_PREPARACION: 'EN_PREPARACION',
  EN_TRANSITO: 'EN_TRANSITO',
  EN_REPARTO: 'EN_REPARTO',
  ENTREGADO: 'ENTREGADO',
  CANCELADO: 'CANCELADO'
} as const;

/**
 * Opciones para selects de estado de envío
 */
export const ENVIO_ESTADO_OPTIONS = [
  { value: ENVIO_ESTADOS.EN_PREPARACION, label: 'En Preparación' },
  { value: ENVIO_ESTADOS.EN_TRANSITO, label: 'En Tránsito' },
  { value: ENVIO_ESTADOS.EN_REPARTO, label: 'En Reparto' },
  { value: ENVIO_ESTADOS.ENTREGADO, label: 'Entregado' },
  { value: ENVIO_ESTADOS.CANCELADO, label: 'Cancelado' }
];

