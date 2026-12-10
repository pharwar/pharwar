const PROF_WU_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663490956302/cKNv2h4wx4kzgyQRdoGY9m/Dr.KouJueyWu_f20f239d.png";
const YI_MIN_TSENG_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663490956302/cKNv2h4wx4kzgyQRdoGY9m/YMT2_2a60c746.jpg";
const DR_SAMUEL_WANG_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663490956302/cKNv2h4wx4kzgyQRdoGY9m/Dr.SamuelWang_f7f8c3e7.jpg";
const DR_PEI_WEN_HSIEH_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663490956302/cKNv2h4wx4kzgyQRdoGY9m/SBLh2FUei3cV_e4449a8a.png";
const DR_YUEH_TE_LIN_IMG = "/team/dr-yueh-te-lin.png";
const PROF_ANN_SHYN_CHIANG_IMG = "/team/prof-ann-shyn-chiang.png";
const CEO_KARL_LEE_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663490956302/cKNv2h4wx4kzgyQRdoGY9m/KarlLee_b4729e25.jpg";

type Person = {
  name: string;
  role: string;
  image: string;
  bio: string;
  featured?: boolean;
  contain?: boolean;
};

const leadership: Person[] = [
  {
    name: "Kou-Juey (K.J.) Wu, MD, PhD",
    role: "Founder & Chief Scientific Officer",
    image: PROF_WU_IMG,
    bio: "Molecular biologist and translational researcher specializing in protein degradation pathways and neurobiology. Prof. Wu’s research led to the discovery of Anti-SIAH1 small-molecule inhibitors, forming the scientific foundation of Pharwar’s platform.",
    featured: true,
  },
  {
    name: "Yi Min Tseng",
    role: "President",
    image: YI_MIN_TSENG_IMG,
    bio: "Yi Min Tseng serves as Chairwoman of Pharwar Pharmaceuticals, overseeing corporate strategy and development with a focus on innovation and scientific integrity. She also leads Glyseng, specializing in Low GI and ketogenic nutrition.",
    contain: true,
  },
  {
    name: "Karl Lee",
    role: "Chief Executive Officer",
    image: CEO_KARL_LEE_IMG,
    bio: "Responsible for company operations with extensive biotech CEO experience and fundraising expertise. Prior role: President of HP Medical Division in Asia.",
  },
];

const scientificAdvisors: Person[] = [
  {
    name: "Dr. Samuel Wang",
    role: "Developmental & Stem Cell Biology",
    image: DR_SAMUEL_WANG_IMG,
    bio: "Dr. Samuel Wang is a specialist in developmental and stem cell biology with 14 years of experience in translational and applied biotechnology at A*STAR, Singapore. He is also specialized in small-molecule drug development.",
  },
  {
    name: "Dr. Pei-Wen Hsieh",
    role: "Medicinal Chemistry",
    image: DR_PEI_WEN_HSIEH_IMG,
    bio: "Dr. Pei-Wen Hsieh is a mature medicinal chemist at Chang Gung University. He is responsible for generation of new small-molecule entities and helps with patent applications.",
  },
  {
    name: "Dr. Yueh-Te Lin",
    role: "Animal Biology",
    image: DR_YUEH_TE_LIN_IMG,
    bio: "Dr. Yueh-Te Lin is an experienced animal biologist at Chang Gung Memorial Hospital at Linkou. He is responsible for mouse drug addiction and behavior experiments and helps with patent applications.",
  },
  {
    name: "Prof. Ann-Shyn Chiang",
    role: "Neuroscience",
    image: PROF_ANN_SHYN_CHIANG_IMG,
    bio: "Prof. Chiang is a world-renowned neuroscientist who is an expert in memory formation and brain imaging. He is responsible for consultation on neuroscience projects developed in Pharwar.",
  },
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <div className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.28em] text-[#0b7a75]"><span className="h-px w-9 bg-[#0b7a75]" />{children}</div>;
}

function PersonImage({ person, large = false }: { person: Person; large?: boolean }) {
  return <div className={`overflow-hidden rounded-2xl bg-[#dce9e3] ${large ? "aspect-[4/3] md:aspect-square" : "aspect-square"}`}><img src={person.image} alt={`${person.name} portrait`} loading="lazy" className={`h-full w-full ${person.contain ? "object-contain object-bottom" : "object-cover"} transition duration-500 hover:scale-105`} /></div>;
}

export default function CompleteTeamSection() {
  return (
    <section id="team" className="bg-[#edf4ef] px-4 py-24 sm:px-6 lg:py-32">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-[.7fr_1.3fr] lg:gap-24">
          <div>
            <SectionLabel>Leadership Team</SectionLabel>
            <h2 className="max-w-md text-4xl font-semibold leading-tight tracking-tight text-[#12383c] sm:text-5xl">Scientific, commercial, and partnership leadership.</h2>
            <p className="mt-6 max-w-md text-lg leading-8 text-[#57716f]">Pharwar brings together scientific leadership, corporate development, and operating experience to support evaluation and collaboration around the AL-series ALS research assets.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {leadership.map((person) => <article key={person.name} className={`overflow-hidden rounded-2xl border border-[#d6e1dc] bg-white ${person.featured ? "md:col-span-2 md:grid md:grid-cols-[.8fr_1.2fr]" : ""}`}><PersonImage person={person} large={person.featured} /><div className="p-6 sm:p-7"><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0b7a75]">{person.role}</p><h3 className={`${person.featured ? "text-2xl sm:text-3xl" : "text-xl"} mt-4 font-semibold leading-tight text-[#12383c]`}>{person.name}</h3><p className="mt-4 text-base leading-7 text-[#57716f]">{person.bio}</p></div></article>)}
          </div>
        </div>

        <div className="mt-24 border-t border-[#cbdcd4] pt-16 lg:mt-32">
          <div className="grid gap-10 lg:grid-cols-[.7fr_1.3fr] lg:gap-24">
            <div><SectionLabel>Scientific Advisory Team</SectionLabel><h2 className="max-w-md text-4xl font-semibold leading-tight tracking-tight text-[#12383c] sm:text-5xl">Specialized expertise for scientific evaluation.</h2><p className="mt-6 max-w-md text-lg leading-8 text-[#57716f]">Our scientific advisors contribute expertise across developmental biology, medicinal chemistry, animal biology, and neuroscience.</p></div>
            <div className="grid gap-5 sm:grid-cols-2">{scientificAdvisors.map((person) => <article key={person.name} className="rounded-2xl border border-[#d6e1dc] bg-white p-4 sm:p-5"><PersonImage person={person} /><div className="px-1 pb-1 pt-5"><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0b7a75]">{person.role}</p><h3 className="mt-3 text-lg font-semibold leading-tight text-[#12383c]">{person.name}</h3><p className="mt-3 text-sm leading-6 text-[#57716f]">{person.bio}</p></div></article>)}</div>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-2 gap-6 border-t border-[#cbdcd4] pt-10 md:grid-cols-4"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0b7a75]">Molecular Biology</p><p className="mt-2 text-sm leading-6 text-[#57716f]">Cell signaling pathway & neurobiology</p></div><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0b7a75]">Drug Chemistry</p><p className="mt-2 text-sm leading-6 text-[#57716f]">Small-molecule design & synthesis</p></div><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0b7a75]">Translational Research</p><p className="mt-2 text-sm leading-6 text-[#57716f]">Bench-to-bedside development</p></div><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0b7a75]">Neuroscience</p><p className="mt-2 text-sm leading-6 text-[#57716f]">Brain imaging & neural mechanisms</p></div></div>
      </div>
    </section>
  );
}
