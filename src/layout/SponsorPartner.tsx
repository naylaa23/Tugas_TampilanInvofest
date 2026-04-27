interface LogoItem {
  name: string;
  logo: string;
  href?: string;
}

interface StaticLogoProps {
  items: LogoItem[];
  cardW?: number;
  cardH?: number;
  gap?: number;
}

function StaticLogoGrid({ items, cardW = 170, cardH = 100, gap = 20 }: StaticLogoProps) {
  return (
    <div className="flex flex-wrap justify-center items-center py-4" style={{ gap: `${gap}px` }}>
      {items.map((item, idx) => (
        <a
          key={`${item.name}-${idx}`}
          href={item.href ?? "#"}
          target={item.href && item.href !== "#" ? "_blank" : undefined}
          rel="noreferrer"
          draggable={false}
          style={{ width: `${cardW}px`, height: `${cardH}px` }}
          className="flex-shrink-0 flex items-center justify-center bg-white border border-gray-100 rounded-xl shadow-sm px-4 hover:shadow-md transition-all duration-300"
        >
          <img
            src={item.logo}
            alt={item.name}
            className="max-w-full max-h-full object-contain opacity-80 hover:opacity-100 grayscale hover:grayscale-0 hover:scale-105 transition-all duration-300"
            style={{ maxHeight: `${cardH * 0.5}px` }} // logo diperkecil
            onError={(e) => {
              const img = e.target as HTMLImageElement;
              img.style.display = "none";
            }}
          />
        </a>
      ))}
    </div>
  );
}

function SectionHeading({ prefix, highlight }: { prefix: string; highlight: string }) {
  return (
    <div className="text-center mb-10">
      <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-gray-800">
        {prefix}{" "}
        <span className="text-[#C8102E] font-extrabold">{highlight}</span>
      </h2>
      <div className="mt-3 mx-auto w-12 h-1 rounded-full bg-gradient-to-r from-[#C8102E] to-[#e85d7a]" />
    </div>
  );
}

export default function Partner() {
  return (
    <section className="bg-white py-16 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto space-y-20">

        {/* Sponsor */}
        <div>
          <SectionHeading prefix="Sponsor" highlight="INVOFEST 2025" />
          <StaticLogoGrid
            items={sponsors}
            cardW={140}   // DIPERKECIL
            cardH={80}    // DIPERKECIL
            gap={20}
          />
        </div>

        {/* Divider */}
        <div className="border-t border-gray-100" />

        {/* Media Partner */}
        <div>
          <SectionHeading prefix="Media Partner" highlight="INVOFEST 2025" />
          <StaticLogoGrid
            items={mediaPartners}
            cardW={120}
            cardH={120}
            gap={18}
          />
        </div>

      </div>
    </section>
  );
}

const sponsors = [
  { name: "IndoPrint", logo: "https://www.invofest-harkatnegeri.com/assets/sponsor/indo_print.jpg", href: "#" },
  { name: "Plaza Tegal by Horison", logo: "https://www.invofest-harkatnegeri.com/assets/sponsor/bahari_inn.jpg", href: "https://plazategal.hoteltegal.com/" },
  { name: "Big Berry", logo: "https://www.invofest-harkatnegeri.com/assets/sponsor/big_berry.png", href: "#" },
  { name: "Domainesia", logo: "https://www.invofest-harkatnegeri.com/assets/sponsor/domainesia.png", href: "#" },
  { name: "Dicoding", logo: "https://www.invofest-harkatnegeri.com/assets/sponsor/dicoding_official.png", href: "https://www.dicoding.com/" },
];

const mediaPartners = [
  { name: "HMP D3 Teknik Mesin UHN", logo: "https://www.invofest-harkatnegeri.com/assets/media_partner/HMP%20D3%20TEKNIK%20MESIN%20UHN.png" },
  { name: "HMTIKA", logo: "https://www.invofest-harkatnegeri.com/assets/media_partner/LOGO%20HMTIKA.png" },
  { name: "Info Lomba IT", logo: "https://www.invofest-harkatnegeri.com/assets/media_partner/logo%20info%20lomba%20IT.png" },
  { name: "HMP Teknik Komputer", logo: "https://www.invofest-harkatnegeri.com/assets/media_partner/LOGO%20HMP%20TEKNIK%20KOMPUTER%20.png" },
  { name: "Permikomnas", logo: "https://www.invofest-harkatnegeri.com/assets/media_partner/permikomnas.png" },
  { name: "HMTI UMMUS", logo: "https://www.invofest-harkatnegeri.com/assets/media_partner/logo%20HMTI%20UMMUS.png" },
  { name: "HMP D3 Perhotelan", logo: "https://www.invofest-harkatnegeri.com/assets/media_partner/LOGO%20HMP%20D3%20PERHOTELAN.png" },
];