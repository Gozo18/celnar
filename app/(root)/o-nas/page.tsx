import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CONTACT } from "@/lib/constants/contact"

const title = "O vinařství"
const description =
  "Vinařství Celnar je rodinné vinařství z Vranovic. Bílá, červená a růžová vína přímo od vinaře."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/o-nas" },
  openGraph: {
    title: `${title} | Vinařství Celnar`,
    description,
    url: "/o-nas",
    locale: "cs_CZ",
    type: "website",
    images: ["/images/logo_only.png"],
  },
}

const sections = [
  {
    heading: "Co u nás ochutnáte",
    text: "V nabídce najdete bílá, červená i růžová vína, mezi nimi Pálavu, Müller Thurgau, Tramín červený nebo Solaris, od suchých až po sladká.",
  },
  {
    heading: "Přímo od vinaře",
    text: "Víno si objednáte přímo u nás. Vyzvednout si ho můžete osobně, nebo vám ho přivezeme kurýrem.",
  },
]

const AboutPage = () => {
  return (
    <article className="max-w-3xl mx-auto py-8 px-4 space-y-8">
      <div className="space-y-3">
        <h1 className="text-3xl font-bold font-cairo">
          Rodinné vinařství z Vranovic
        </h1>
        <p className="text-muted-foreground">
          Vinařství Celnar je rodinné vinařství z Vranovic na jižní Moravě.
          Rádi vás přivítáme v našem vinařství.
        </p>
      </div>
      {sections.map((s) => (
        <section key={s.heading} className="space-y-2">
          <h2 className="text-xl font-bold font-cairo">{s.heading}</h2>
          <p className="text-muted-foreground">{s.text}</p>
        </section>
      ))}
      <Button asChild>
        <Link href="/hledat">Prohlédnout naše vína</Link>
      </Button>
      <section className="rounded-lg border p-5 space-y-3">
        <h2 className="text-xl font-bold font-cairo">Zastavte se za námi</h2>
        <address className="not-italic text-muted-foreground space-y-1">
          <p>
            {CONTACT.street}, {CONTACT.city}
          </p>
          <p>
            <a href={CONTACT.phoneHref} className="hover:text-foreground">
              {CONTACT.phone}
            </a>
          </p>
          <p>
            <a
              href={`mailto:${CONTACT.email}`}
              className="hover:text-foreground"
            >
              {CONTACT.email}
            </a>
          </p>
        </address>
        <Button asChild variant="outline">
          <Link href="/kontakt">Jak nás najdete</Link>
        </Button>
      </section>
    </article>
  )
}

export default AboutPage
