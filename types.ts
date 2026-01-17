export enum ProductCategory {
    YACHT = 'YACHT',
    JETSKI = 'JETSKI'
}

export interface Product {
    id: string;
    name: string;
    category: ProductCategory;
    description: string;
    priceRange: string;
    imageUrl: string;
    features: string[];
    specs: {
        length?: string;
        capacity?: string;
        speed?: string;
        power?: string;
    };
}

export interface NavLink {
    name: string;
    path: string;
}