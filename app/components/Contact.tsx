const team = [
  { name: "Mandana AmeliMojarad", links: [
    ["LinkedIn", "https://www.linkedin.com/in/mandana-amelimojarad-604807123/"],
    ["GitHub", "https://github.com/mandana13"],
    ["Email", "mailto:mandanalee13@gmail.com"] ] },
  { name: "Melika AmeliMojarad", links: [
    ["LinkedIn", "https://www.linkedin.com/in/melika-ameli-mojarad-08344b1b7/"],
    ["Email", "mailto:melikaamelimojarad@gmail.com"] ] },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-[#10231f] px-6 py-24 text-white" style={{ background: "#10231f" }}>
      <div className="mx-auto max-w-5xl">
        <h2 className="text-4xl">Let’s work together</h2>
        <p className="mt-4 max-w-2xl">We welcome research collaborations on sleep disorders, mobile health, clinical decision support, genomics and cancer biology.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {team.map((m) => (
            <div key={m.name} className="rounded-3xl bg-white/10 p-8">
              <h3 className="text-2xl">{m.name}</h3>
              <div className="mt-6 flex flex-wrap gap-3">
                {m.links.map(([label, url]) => (
                  <a key={label} href={url} target="_blank" rel="noreferrer" className="rounded-full bg-white px-5 py-2 font-semibold text-[#10231f]">{label}</a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
