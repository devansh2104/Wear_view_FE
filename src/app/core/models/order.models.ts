import { Product } from './inventory.models';

export interface PlaceOrderRequest {
    productId: number;
    quantity: number;
}

export interface Order {
    id: number;
    userId: number;
    productId: number; // or Product
    product?: Product;
    quantity: number;
    totalAmount: number;
    status: 'PENDING' | 'CONFIRMED' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
    createdAt: string;
}

export interface CreatePaymentRequest {
    orderId: number;
    amount: number;
    currency: string;
    userId: number;
}

export interface PaymentResponse {
    id: string; // razorpay order id usually
    amount: number;
    currency: string;
    description?: string;
}
