import Image from "next/image";

export const metadata = { title: "Notre vision | KAPAB" };

export default function VisionPage() {
  return (
    <section className="relative h-[100svh] min-h-[480px] w-full overflow-hidden bg-white">
      <Image
        src="/images/vision-workers.png"
        alt="Travailleurs agricoles travaillant ensemble dans un champ en Haïti"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[38%_center]"
      />
      <div className="absolute inset-y-0 right-0 flex w-full items-center justify-end bg-gradient-to-l from-white/95 via-white/80 to-transparent px-6 text-right sm:w-[72%] sm:px-10 lg:w-[58%] lg:px-16">
        <div className="max-w-xl">
          <h1 className="text-4xl font-bold tracking-tight text-viktwa-navy-dark sm:text-5xl lg:text-7xl">
            Notre Vision
          </h1>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-viktwa-dark sm:text-base sm:leading-7 lg:text-lg">
            <p>
              KAPAB porte une vision d’une Haïti plus forte, unie et juste, où chaque citoyenne et
              chaque citoyen peut participer à la vie du pays et contribuer à son avenir. L’unité
              nationale, le dialogue et le respect des droits doivent guider l’action publique.
            </p>
            <p>
              Notre vision place le développement durable, l’accès aux services essentiels et la
              création d’opportunités au cœur des priorités. Elle défend des institutions
              responsables, une justice accessible à toutes et à tous, ainsi qu’un développement
              qui profite aux communautés dans toutes les régions d’Haïti.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
