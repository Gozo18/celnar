import Link from "next/link"
import ProductList from "@/components/shared/product/product-list"
import {
  getLatestProducts,
  getFeaturedProducts,
} from "@/lib/actions/product.actions"
import ProductCarousel from "@/components/shared/product/product-carousel"
import ViewAllProductsButton from "@/components/view-all-products-button"
import HomepageLinks from "@/components/shared/homepage-links"
import { APP_NAME } from "@/lib/constants"
import IconBoxes from "@/components/icon-boxes"
import DealCountdown from "@/components/deal-countdown"
import type { Metadata } from "next"

const title = "Moravská vína přímo od vinaře z Vranovic | Vinařství Celnar"

export const metadata: Metadata = {
  title: { absolute: title },
  description:
    "Rodinné vinařství z Vranovic. Bílá, červená a růžová moravská vína přímo od vinaře – Pálava, Müller Thurgau, Tramín červený. Objednejte online.",
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description:
      "Rodinné vinařství z Vranovic. Moravská vína přímo od vinaře.",
    url: "/",
    locale: "cs_CZ",
    type: "website",
    images: ["/images/logo_only.png"],
  },
}

const Homepage = async () => {
  const latestProducts = await getLatestProducts()
  const featuredProducts = await getFeaturedProducts()
  // Propagovaný produkt bez banneru nemá v karuselu co zobrazit.
  const banners = featuredProducts.filter((product) => product.banner)

  return (
    <>
      {banners.length > 0 && (
        <ProductCarousel data={banners} />
      )}
      <h1 className="mt-4 md:mt-10 text-center">
        <span className="font-arizonia text-4xl">{APP_NAME}</span> - rodinné
        vinařství z Vranovic
      </h1>
      <p className="mt-3 mx-auto max-w-3xl text-center text-muted-foreground">
        Vinařství Celnar je rodinné vinařství z Vranovic. V nabídce najdete bílá, červená i růžová vína, mezi nimi Pálavu, Müller Thurgau, Tramín červený nebo Solaris.{" "}
        <Link href="/o-nas" className="underline text-foreground">
          Více o vinařství
        </Link>
      </p>
      <HomepageLinks />
      <ProductList
        data={latestProducts}
        title="Nejnovější produkty"
        limit={4}
      />
      <ViewAllProductsButton />
      <IconBoxes />
      <DealCountdown />
    </>
  )
}

export default Homepage
