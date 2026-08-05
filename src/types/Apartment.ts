export interface Bed {
    type: string;
    quantity: number;
}

export interface Apartment {
    id: number;
    name: string;
    slug: string;

    location: string;
    address?: string;

    capacity: number;

    bedrooms?: number;
    beds?: Bed[];
    bathrooms?: number;

    distanceFromBeach?: string;
    distanceFromCenter?: string;

    amenities: string[];

    hasParking?: boolean;
    hasGrill?: boolean;
    hasPatio?: boolean;
    hasBalcony?: boolean;
    acceptsPets?: boolean;

    bookingUrl?: string;

    mainImage: string;
    gallery: string[];

    shortDescription: string;
    importantInfo?: string[];
}