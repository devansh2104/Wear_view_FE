export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    categoryId: number;
    stock: number;
    imageUrl: string;
}

export interface ProductRequest {
    name: string;
    description: string;
    price: number;
    categoryId: number;
    stock: number;
    imageUrl: string;
}

export interface PaginatedResponse<T> {
    content: T[];
    totalElements: number;
    totalPages: number;
    size: number;
    number: number; // current page
}
