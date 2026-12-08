import { api } from '../../../conf/Api'
import type { OffersResponse } from './types'

export async function getAllOffers(page: number, limit: number): Promise<OffersResponse> {
  const { data } = await api.get<OffersResponse>('/products', {
    params: { page, limit },
  })

  return data
}
