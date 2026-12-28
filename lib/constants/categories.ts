// Čisté URL pro kategorie vín (/vina/bila …). `category` musí přesně
// odpovídat hodnotě product.category v databázi.
export type WineCategoryPage = {
  slug: string
  category: string
  label: string
  title: string
  description: string
  intro: string
}

export const WINE_CATEGORIES: WineCategoryPage[] = [
  {
    slug: "bila",
    category: "bílé víno",
    label: "Bílá vína",
    title: "Bílá vína z Moravy",
    description:
      "Moravská bílá vína přímo od rodinného vinaře z Vranovic. Pálava, Müller Thurgau, Tramín červený, Solaris. Objednejte online.",
    intro:
      "Bílá vína z Vinařství Celnar z Vranovic, od suchých až po sladká z výběru z hroznů.",
  },
  {
    slug: "cervena",
    category: "červené víno",
    label: "Červená vína",
    title: "Červená vína z Moravy",
    description:
      "Moravská červená vína přímo od rodinného vinaře z Vranovic. Objednejte online.",
    intro:
      "Červená vína z Vinařství Celnar z Vranovic.",
  },
  {
    slug: "ruzova",
    category: "růžové víno",
    label: "Růžová vína",
    title: "Růžová vína z Moravy",
    description:
      "Moravská růžová vína přímo od rodinného vinaře z Vranovic. Objednejte online.",
    intro:
      "Růžová vína z Vinařství Celnar z Vranovic.",
  },
]

export const getWineCategoryBySlug = (slug: string) =>
  WINE_CATEGORIES.find((c) => c.slug === slug)

export const getWineCategoryByName = (category: string) =>
  WINE_CATEGORIES.find((c) => c.category === category)
