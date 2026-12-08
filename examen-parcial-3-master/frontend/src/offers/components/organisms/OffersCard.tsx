import type { Offer } from "../../../features/offers/services/types"

export function OfferCard({ offer }: { offer: Offer }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-stone-200 bg-white">
      <div className="flex flex-1 flex-col gap-3 p-4">
        <h2 className="break-words text-lg font-semibold">{offer.name}</h2>
        <p className="break-words text-sm text-slate-600">{offer.code}</p>
        <dl className="mt-auto grid grid-cols-2 gap-3 border-t border-stone-100 pt-3 text-sm">
          <div>
            <dt className="text-slate-600">Descuento</dt>
            <dd className="font-semibold text-teal-900">(offer.discountPercentage)</dd>
          </div>
        </dl>
      </div>
    </article>
  )
}
