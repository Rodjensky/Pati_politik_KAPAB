import Image from "next/image";

export const metadata = { title: "Actualités | KAPAB" };

const publications = [
  {
    category: "Vie du parti",
    title: "Le dialogue au cœur de l’action collective",
    excerpt:
      "KAPAB défend une démarche de concertation et de participation citoyenne pour construire des orientations au service de toutes les communautés.",
    image: "/images/kapab-leader.png",
    imageAlt: "Portrait officiel du représentant de KAPAB",
    position: "object-[center_28%]",
  },
  {
    category: "Nos priorités",
    title: "Des priorités tournées vers l’avenir",
    excerpt:
      "Développement durable, justice sociale et accès aux services essentiels sont au centre de la vision portée par le mouvement.",
    image: "/images/vision-workers.png",
    imageAlt: "Travailleurs agricoles œuvrant ensemble en Haïti",
    position: "object-[center_58%]",
  },
  {
    category: "Communiqués",
    title: "Les nouvelles et annonces de KAPAB",
    excerpt:
      "Retrouvez dans cet espace les communiqués officiels, les prises de parole et les annonces du parti.",
    image: "/images/haiti-flag-drapeau.png",
    imageAlt: "Drapeau haïtien",
    position: "object-center",
  },
];

export default function ActualitesPage() {
  return (
    <section className="bg-viktwa-surface pb-20 pt-28 sm:pb-24 sm:pt-32">
      <div className="w-full px-5 sm:px-8 lg:px-12 2xl:px-16">
        <header className="mb-10 max-w-3xl sm:mb-14">
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-viktwa-dark sm:text-5xl lg:text-6xl">
            Actualités
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-viktwa-muted sm:text-lg">
            Les communiqués, les prises de position et les nouvelles du mouvement KAPAB.
          </p>
        </header>

        <article className="grid overflow-hidden bg-white lg:grid-cols-[1.12fr_0.88fr]">
          <div className="relative min-h-[260px] sm:min-h-[380px] lg:min-h-[470px]">
            <Image
              src="/images/vision-workers.png"
              alt="Travailleurs agricoles avançant ensemble au soleil levant"
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 58vw"
              className="object-cover object-[center_48%]"
            />
          </div>
          <div className="flex flex-col justify-center px-6 py-8 sm:px-10 sm:py-12 lg:px-12 xl:px-16">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-viktwa-royal">
              À la une · KAPAB
            </p>
            <h2 className="mt-4 text-2xl font-bold leading-tight text-viktwa-dark sm:text-3xl lg:text-4xl">
              Une ambition commune pour l’avenir d’Haïti
            </h2>
            <p className="mt-5 text-sm leading-7 text-viktwa-muted sm:text-base">
              KAPAB rassemble les énergies autour d’une Haïti plus forte et unie. À travers le
              dialogue, l’engagement citoyen et une vision de développement durable, le parti
              souhaite contribuer à bâtir un avenir plus juste pour toutes et tous.
            </p>
            <div className="mt-7 h-px w-full bg-viktwa-border" />
            <p className="mt-4 text-xs font-medium uppercase tracking-wider text-viktwa-navy">
              Konbit ak Aksyon pou Ayiti Bèl
            </p>
          </div>
        </article>

        <div className="mt-14 sm:mt-20">
          <div className="mb-7 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-viktwa-royal">
                Presse &amp; publications
              </p>
              <h2 className="mt-2 text-2xl font-bold text-viktwa-dark sm:text-3xl">
                Les nouvelles du mouvement
              </h2>
            </div>
            <span className="hidden text-sm text-viktwa-muted sm:block">KAPAB</span>
          </div>

          <div className="grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {publications.map((publication) => (
              <article key={publication.title} className="group">
                <div className="relative aspect-[1.55] overflow-hidden bg-viktwa-gray">
                  <Image
                    src={publication.image}
                    alt={publication.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className={`object-cover transition-transform duration-500 group-hover:scale-[1.03] ${publication.position}`}
                  />
                </div>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-viktwa-royal">
                  {publication.category}
                </p>
                <h3 className="mt-2 text-xl font-semibold leading-snug text-viktwa-dark">
                  {publication.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-viktwa-muted">{publication.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
