export interface Offer{
    id: number,
    name: string,
    code: string,
    discountPercentage: number,
    isUsed: boolean
}

export interface OffersResponse {
    data: Offer[]
    page: number
    limit: number
    count: number
}