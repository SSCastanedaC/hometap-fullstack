export interface ProviderData {
    'Normalized Address': string;
    'Square Footage': number;
    'Lot Size Acres': number;
    'Year Built': number;
    'Property Type': string;
    'Bedrooms': number;
    'Bathrooms': number;
    'Room Count': number;
    'Septic System': boolean;
    'Valuation': number;
}

export interface ApiResponse {
    providers: {
        [key: string]: ProviderData;
    };
    error?: string;
}
