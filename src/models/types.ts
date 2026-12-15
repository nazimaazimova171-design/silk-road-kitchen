// Types from the class diagram in docs/uml/class-diagram.png.
// The methods of the diagram are plain functions in src/models/ (see tech-stack.md).

export type Category = 'Plov' | 'Salads' | 'Soups' | 'Hot dishes' | 'Bread & drinks';

export type MenuItem = {
  id: string;
  name: string;
  category: Category;
  price: number; // UZS, whole sums
  prepTime: number; // minutes the kitchen needs
  description: string;
  photo: string; // an emoji for now; a real photo later
};

export type Customer = {
  name: string;
  phone: string;
};

export type Table = {
  number: number;
  seats: number;
};

export type OrderItem = {
  menuItemId: string;
  quantity: number;
};

// A pre-order cannot exist without its booking (composition),
// so it is stored inside the Booking object.
export type PreOrder = {
  items: OrderItem[];
  createdAt: string; // ISO date-time
};

export type BookingStatus = 'requested' | 'confirmed' | 'cancelled';

export type Booking = {
  id: string;
  confirmationNo: string; // e.g. SRK-1042
  customer: Customer;
  tableNumber: number;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  guests: number;
  status: BookingStatus;
  preOrder?: PreOrder;
};
