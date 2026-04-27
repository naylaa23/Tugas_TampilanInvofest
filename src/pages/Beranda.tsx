export default function Beranda() {
  const faqItems = [
    {
      title: "Apa itu INVOFEST?",
      description:
        "Invofest (Informatics Vocational Festival) adalah festival tahunan yang bertujuan untuk menginspirasi dan memberdayakan generasi muda Indonesia dalam menghadapi era digital. Dengan mengusung tema “Beyond Limits, Beyond Intelligence: Innovate for a Smarter Tomorrow ”.",
    },
    {
      title: "Bagaimana saya mengetahui pemenang kompetisi?",
      description:
        "Pemenang akan diinformasikan melalui media sosial Instagram INVOFEST @invofest_harkatnegeri.",
    },
    {
      title: "Kapan dan dimana INVOFEST dilaksanakan?",
      description:
        "INVOFEST diselenggarakan mulai tanggal 21 Oktober 2025 sampai dengan 27 November 2025.",
    },
    {
      title: "Apa yang didapat pemenang dalam kompetisi?",
      description:
        "Pemenang kompetisi akan mendapatkan trophy, uang pembinaan, dan e-sertifikat.",
    },
    {
      title: "Apakah ada biaya pendaftaran di INVOFEST?",
      description: "Semua kegiatan dipastikan berbayar ya teman-teman.",
    },
    {
      title: "Bagaimana cara mendaftar event?",
      description:
        "Buka https://www.invofest-harkatnegeri.com lalu pergi ke halaman event untuk melihat detail pendaftaran.",
    },
  ];

  const categorySummary = [
    {
      title: "IT Seminar",
      description:
        "Seminar nasional membahas Human-AI Integration untuk mengembangkan potensi diri dan wawasan teknologi.",
    },
    {
      title: "IT Talkshow",
      description:
        "Talkshow membahas kolaborasi manusia dan AI di masa depan dengan pendekatan yang humanis.",
    },
    {
      title: "IT Competition",
      description:
        "Kompetisi IT yang mengajak generasi muda mengembangkan kreativitas menjadi inovasi nyata.",
    },
    {
      title: "IT Workshop",
      description:
        "Workshop AI yang membekali Gen Z dengan keterampilan praktis untuk menciptakan solusi digital.",
    },
  ];

  const eventSections = [
    {
      title: "IT Seminar",
      desc: `Seminar Nasional Teknologi Informasi ini mengangkat tema "Human-AI Integration: Merancang Arsitektur Kolaboratif, Bukan Kompetitif.”Kami bertujuan untuk menggeser fokus dari ketakutan akan kompetisi menjadi eksplorasi peluang kolaborasi. Seminar ini akan mengupas tuntas bagaimana kita dapat merancang sistem, etika, dan lingkungan kerja di mana AI berfungsi sebagai mitra yang memperkuat kecerdasan, kreativitas, dan produktivitas manusia—bukan sebagai pengganti.`,
      mascot: "https://www.invofest-harkatnegeri.com/assets/Maskot-Hero.png",
    },
    {
      title: "IT Talkshow",
      desc: `Talkshow berskala nasional: “Humanizing Technology: Kolaborasi Manusia dan AI di Masa Depan.” Acara ini dirancang bukan untuk membahas teknologi sebagai entitas yang dingin dan terpisah, melainkan untuk menggali bagaimana kita dapat menanamkan nilai-nilai kemanusiaan—seperti empati, etika, dan kreativitas—ke dalam inti pengembangan AI. Kami akan mengupas tuntas visi masa depan di mana AI tidak menjadi pesaing, tetapi menjadi mitra kolaboratif yang memperkuat potensi unik manusia. Talkshow ini bertujuan untuk menginspirasi generasi muda dan para penggiat teknologi untuk tidak hanya menjadi pengguna, tetapi juga menjadi arsitek masa depan digital yang lebih manusiawi. Mari bergabung untuk meningkatkan pengetahuan, mengembangkan potensi diri, dan menjadi bagian dari dialog penting dalam membentuk era kolaborasi manusia dan AI.`,
      mascot: "https://www.invofest-harkatnegeri.com/assets/Maskot-Lomba.png",
    },
    {
      title: "IT Workshop",
      desc: `Workshop "AI for a Sustainable Future: The Role of Z Generation in the Digital Era” ini menjembatani antara potensi Generasi Z dan kekuatan AI untuk menciptakan masa depan yang berkelanjutan. Peserta akan dibekali wawasan dan alat untuk mentransformasi ide-ide inovatif menjadi solusi lingkungan yang nyata dan terukur di era digital.`,
      mascot: "https://www.invofest-harkatnegeri.com/assets/Maskot-Lomba.png",
    },
    {
      title: "IT Competition",
      desc: `"From Creation to Innovation" adalah sebuah kompetisi IT yang dirancang untuk menjembatani jurang antara ide kreatif dan inovasi nyata. Ajang ini menantang para talenta digital untuk tidak hanya menciptakan sesuatu yang baru, tetapi juga mengembangkannya menjadi solusi yang berdampak, berkelanjutan, dan bernilai guna tinggi.`,
      mascot: "https://www.invofest-harkatnegeri.com/assets/Maskot-Lomba.png",
    },
  ];

  return (
    <div className="min-h-screen bg-[#fff9fb] font-sans text-gray-800">

      {/* HERO */}
      <section className="px-6 py-20 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <img src="https://www.invofest-harkatnegeri.com/assets/text-image.png" className="w-72 mb-6" />
          <p className="text-gray-700 mb-6">
            Invofest (Informatics Vocational Festival) adalah festival tahunan yang bertujuan untuk menginspirasi dan memberdayakan generasi muda Indonesia dalam menghadapi era digital. Dengan mengusung tema “Beyond Limits, Beyond Intelligence: Innovate for a Smarter Tomorrow ”.
          </p>
          <div className="flex gap-4">
            <button className="bg-[#7B1D3F] text-white px-6 py-3 rounded-full">
              Info Selengkapnya
            </button>
            <button className="border border-[#7B1D3F] text-[#7B1D3F] px-6 py-3 rounded-full">
              Hubungi Panitia
            </button>
          </div>
        </div>

        <img
          src="https://www.invofest-harkatnegeri.com/assets/Maskot-Hero.png"
          className="w-80 mx-auto"
        />
      </section>

      {/* TENTANG */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-[#7B1D3F] mb-10">
          Tentang INVOFEST
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categorySummary.map((item, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow">
              <h3 className="font-bold text-[#7B1D3F] mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* EVENT */}
      <section className="py-10 px-6 max-w-6xl mx-auto space-y-8">
        {eventSections.map((ev, i) => (
          <div
            key={i}
            className="bg-white p-6 rounded-2xl shadow flex flex-col md:flex-row gap-6 items-center"
          >
            <img src={ev.mascot} className="w-40" />
            <div>
              <h3 className="text-2xl font-bold text-[#7B1D3F] mb-2">
                {ev.title}
              </h3>
              <p className="text-gray-600 text-sm">{ev.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* FAQ (1 KOLOM) */}
      <section className="py-20 px-6">
        <h2 className="text-3xl font-bold text-center text-[#7B1D3F] mb-10">
          Punya Pertanyaan?
        </h2>

        <div className="max-w-2xl mx-auto space-y-4 text-left">
          {faqItems.map((item, i) => (
            <details
              key={i}
              className="bg-white border rounded-xl px-5 py-4 shadow-sm"
            >
              <summary className="font-semibold cursor-pointer">
                {item.title}
              </summary>
              <p className="mt-3 text-sm text-gray-600">
                {item.description}
              </p>
            </details>
          ))}
        </div>
      </section>

    </div>
  );
}