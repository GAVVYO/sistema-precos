import type {
  AppointmentStatus,
  OrderStatus,
  PaymentMethod,
  StockMovementType,
} from "./types";

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  waiting: "Esperando começar",
  in_progress: "Sendo feito",
  done: "Pronto",
};

export const ORDER_STATUSES: OrderStatus[] = ["waiting", "in_progress", "done"];

export const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  cash: "Dinheiro",
  pix: "PIX",
  card: "Cartão",
  transfer: "Transferência",
};

export const PAYMENT_METHODS: PaymentMethod[] = ["cash", "pix", "card", "transfer"];

export const MOVEMENT_TYPE_LABELS: Record<StockMovementType, string> = {
  in: "Chegou",
  out: "Saiu",
  adjust: "Contei",
  order_out: "Usada em serviço",
  return: "Voltou ao estoque",
};

export const APPOINTMENT_STATUS_LABELS: Record<AppointmentStatus, string> = {
  scheduled: "Agendado",
  confirmed: "Confirmado",
  attended: "Atendido",
  cancelled: "Cancelado",
};

export const EXPENSE_CATEGORIES = [
  "Compra de peças",
  "Aluguel",
  "Energia",
  "Água",
  "Funcionários",
  "Ferramentas",
  "Outras despesas",
];

export const PART_CATEGORIES = [
  "Filtros",
  "Lubrificantes",
  "Freios",
  "Elétrica",
  "Suspensão",
  "Motor",
  "Outros",
];
