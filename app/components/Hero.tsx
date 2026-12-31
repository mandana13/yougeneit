import Image from "next/image";
import Link from "next/link";

const people = [
  { name: "Mandana AmeliMojarad", photo: "/gallery/mandana.jpg", link: "/mandana", label: "Read Mandana’s story",
    text: "With a background in biology, genetics, medical genetics and oncology, I want to help people find their hidden strengths." },
  { name: "Melika AmeliMojarad", photo: "/gallery/melika.jpg", link: "/melika", label: "Read Melika’s story",
    text: "A researcher interested in cancer biology, molecular mechanisms of disease and computational approaches in biomedical research." },
];

export default function Hero() {
  return (
    <>
      <section className="relative flex min-h-screen items-end overflow-hidden bg-[#10231f] px-6 pb-20 pt-32 text-white">
        <video autoPlay muted loop playsInline src="/intro.mp4" poster="/gallery/dna-background.jpg" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#10231f] via-[#10231f]/60 to-transparent" />
        <div className="relative mx-auto w-full max-w-6xl">
          <h1 className="max-w-3xl text-5xl sm:text-7xl">What is yougeneit?</h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed">
            A place built on one idea: we all carry potential, and our genes and environment shape our talents together.
          </p>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-4xl">The people behind it</h2>
          {people.map((p) => (
            <div key={p.name} className="mt-12 flex flex-col items-center gap-8 border-t border-[#10231f]/20 pt-12 sm:flex-row">
              <Image src={p.photo} alt={p.name} width={240} height={240} className="h-56 w-56 shrink-0 rounded-full object-cover" />
              <div>
                <h3 className="text-3xl">{p.name}</h3>
                <p className="mt-3 max-w-xl leading-relaxed">{p.text}</p>
                <Link href={p.link} className="mt-4 inline-block font-semibold underline underline-offset-4">{p.label}</Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
