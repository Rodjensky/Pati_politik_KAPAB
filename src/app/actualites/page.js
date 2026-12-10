import Image from "next/image";

export const metadata = { title: "Actualités | KAPAB" };

const publications = [
  {
    category: "Prise de parole",
    title: "Une parole engagée pour l’avenir d’Haïti",
    excerpt:
      "La vision de KAPAB place le dialogue public, la responsabilité et l’intérêt collectif au cœur du débat national.",
    image: "/images/actualites-prise-de-parole.png",
    imageAlt: "Représentant de KAPAB prenant la parole devant le drapeau haïtien",
    position: "object-center",
  },
  {
    category: "Mobilisation citoyenne",
    title: "L’engagement citoyen au cœur du changement",
    excerpt:
      "La participation de la population est essentielle pour faire entendre les besoins des communautés et contribuer à la vie publique.",
    image: "/images/actualites-mobilisation.png",
    imageAlt: "Citoyennes et citoyens réunis avec des drapeaux haïtiens",
    position: "object-center",
  },
  {
    category: "Concertation nationale",
    title: "Construire des solutions avec les communautés",
    excerpt:
      "Les échanges avec les communautés aident à mieux comprendre les réalités locales et à réfléchir à des réponses adaptées aux territoires.",
    image: "/images/actualites-concertation.png",
    imageAlt: "Groupe de personnes réunies autour d’une carte pour planifier des actions locales",
    position: "object-center",
  },
];

export default function ActualitesPage() {
  return (
    <section className="bg-viktwa-surface pb-20 pt-20 sm:pb-24 sm:pt-24">
      <div className="w-full px-5 sm:px-8 lg:px-12 2xl:px-16">
        <header className="mb-10 max-w-3xl sm:mb-14">
          <h1 className="mt-0 text-4xl font-bold tracking-tight text-viktwa-dark sm:text-5xl lg:text-6xl">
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
