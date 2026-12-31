import Image from "next/image";
import Navbar from "../components/Navbar";

export const metadata = { title: "Mandana AmeliMojarad | yougeneit" };

export default function Mandana() {
  return (
    <main className="min-h-screen bg-[#fffdf7] pt-24 text-gray-900">
      <Navbar />
<section id="about" className="px-6 py-24">

  <div className="mx-auto max-w-6xl">

    {/* Mandana Profile */}
    <div className="grid items-center gap-12 md:grid-cols-2">


      {/* Photo */}
      <div className="flex justify-center">

        <Image
          src="/gallery/mandana.jpg"
          alt="Mandana AmeliMojarad"
          width={420}
          height={520}
          className="rounded-3xl object-cover shadow-xl"
        />

      </div>



      {/* Text */}
      <div>

        <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
          About the Researcher
        </p>


        <h2 className="mt-4 text-4xl font-bold tracking-tight">
          Bridging genomics, biology, and computation to understand disease.
        </h2>


        <p className="mt-6 text-lg leading-relaxed text-gray-700">
          Mandana AmeliMojarad is a researcher working at the intersection
          of cancer biology, genomics, microbiome science, and computational
          approaches to uncover molecular mechanisms underlying human disease.
        </p>


        <p className="mt-4 text-lg leading-relaxed text-gray-700">
          Her research focuses on understanding how genetic variation,
          microbial ecosystems, environmental factors, and molecular pathways
          interact to influence disease progression and therapeutic responses.
        </p>


        <p className="mt-4 text-lg leading-relaxed text-gray-700">
          By integrating multi-omics data, single-cell technologies,
          and computational biology, her work aims to identify novel
          biological mechanisms and potential therapeutic opportunities.
        </p>

      </div>


    </div>

  </div>

</section>
    </main>
  );
}
