import { permanentRedirect } from "next/navigation"
import SearchResults, {
  type SearchFilters,
} from "@/components/shared/search-results"
import { getWineCategoryByName } from "@/lib/constants/categories"

export async function generateMetadata(props: {
  searchParams: Promise<{
    q: string
    category: string
    price: string
    rating: string
  }>
}) {
  const {
    q = "all",
    category = "all",
    price = "all",
    rating = "all",
  } = await props.searchParams

  const isQuerySet = q && q !== "all" && q.trim() !== ""
  const isCategorySet = category && category !== "all" && category.trim() !== ""
  const isPriceSet = price && price !== "all" && price.trim() !== ""
  const isRatingSet = rating && rating !== "all" && rating.trim() !== ""

  if (isQuerySet || isCategorySet || isPriceSet || isRatingSet) {
    return {
      title: `
      Hledat ${isQuerySet ? q : ""} 
      ${isCategorySet ? `: Kategorie ${category}` : ""}
      ${isPriceSet ? `: Cena ${price}` : ""}
      ${isRatingSet ? `: Hodnocení ${rating}` : ""}`,
    }
  } else {
    return {
      title: "Naše vína",
      description:
        "Všechna vína z Vinařství Celnar z Vranovic. Bílá, červená a růžová moravská vína přímo od vinaře. Objednejte online.",
      alternates: { canonical: "/hledat" },
    }
  }
}

const SearchPage = async (props: {
  searchParams: Promise<SearchFilters>
}) => {
  const filters = await props.searchParams
  const { q = "all", category = "all" } = filters

  // Kategorie bez fulltextu má čistou URL /vina/<slug> (filtry se přenesou)
  const clean = getWineCategoryByName(category)
  if (clean && (q === "all" || q === "")) {
    const rest = new URLSearchParams()
    for (const key of ["price", "rating", "sort", "page"] as const) {
      const v = filters[key]
      if (v && v !== "all" && v !== "newest" && !(key === "page" && v === "1"))
        rest.set(key, v)
    }
    const qs = rest.toString()
    permanentRedirect(`/vina/${clean.slug}${qs ? `?${qs}` : ""}`)
  }

  const { q: query = "all" } = filters
  const isSearch = query !== "all" && query.trim() !== ""

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <h1 className="text-2xl md:text-3xl font-bold font-cairo">
          {isSearch ? `Hledání: ${query}` : "Naše vína z Moravy"}
        </h1>
        <p className="text-muted-foreground max-w-3xl">
          {isSearch
            ? "Výsledky hledání v nabídce Vinařství Celnar z Vranovic."
            : "Všechna vína z Vinařství Celnar z Vranovic. Bílá, červená i růžová vína přímo od vinaře."}
        </p>
      </div>
      <SearchResults filters={filters} />
    </div>
  )
}

export default SearchPage
