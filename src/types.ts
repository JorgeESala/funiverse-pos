export interface Mesa {
  id?: number;
  numero: number;
  tiempo: number; // segundos restantes
  comentarios: string;
  pagado: boolean;
}

export interface Venta {
  id?: number;
  producto: string;
  precio: number;
  fecha: string; // ISO string
}
