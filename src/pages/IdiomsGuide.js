import React, { useState, useMemo } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { ArrowLeft, Search, Sparkles, ArrowRight } from "lucide-react";
import CountryFlag from "../components/CountryFlag";
import { useLanguage } from "../context/LanguageContext";

const IDIOMS = [
  { code: "IT", country: "Italy", phrase: "In bocca al lupo!", literal: "Into the wolf's mouth!", meaningTr: "Bol şans!", meaningEn: "Good luck!", noteTr: "Sınav, uçuş veya önemli bir an öncesi söylenen sıcak iyi şans dileği.", noteEn: "Warm Italian wish spoken before an exam, flight, or big moment." },
  { code: "JP", country: "Japan", phrase: "頑張って (Ganbatte)", literal: "Hold on firmly!", meaningTr: "Elinden gelenin en iyisini yap!", meaningEn: "Do your very best!", noteTr: "Sadece sonucu değil kişinin çabasını destekler.", noteEn: "Cheers on someone's effort and perseverance." },
  { code: "JP", country: "Japan", phrase: "木漏れ日 (Komorebi)", literal: "Sunlight leaking through trees", meaningTr: "Ağaç yaprakları arasından süzülen güneş ışığı", meaningEn: "Sunlight filtering through tree leaves", noteTr: "Doğanın huzurunu tek kelimede anlatan eşsiz Japonca ifade.", noteEn: "A poetic Japanese word with no single-word English equivalent." },
  { code: "FR", country: "France", phrase: "C'est la vie.", literal: "That is life.", meaningTr: "Hayat bu, olur böyle şeyler.", meaningEn: "That's just how life goes.", noteTr: "Plan dışı durumları zarafetle kabullenmek için kullanılır.", noteEn: "Used with calm acceptance when plans shift." },
  { code: "FR", country: "France", phrase: "Déjà vu", literal: "Already seen", meaningTr: "Bu anı daha önce yaşamış gibi hissetmek", meaningEn: "Feeling you have lived this moment before", noteTr: "Dünya dillerine geçmiş klasik Fransızca ifade.", noteEn: "Classic French expression adopted worldwide." },
  { code: "DE", country: "Germany", phrase: "Ich drücke dir die Daumen", literal: "I press my thumbs for you", meaningTr: "Senin için şans diliyorum!", meaningEn: "Keeping my fingers crossed for you!", noteTr: "Almanya'da iyi şans dilemenin geleneksel jesti.", noteEn: "Traditional German good luck wish." },
  { code: "DE", country: "Germany", phrase: "Fernweh", literal: "Far-sickness", meaningTr: "Hiç görmediğin uzak diyarlara duyulan özlem", meaningEn: "Longing for faraway places you've never been", noteTr: "Ev özleminin (Heimweh) tam tersi olan gezgin duygusu.", noteEn: "The opposite of homesickness — a deep pull to explore." },
  { code: "BR", country: "Brazil", phrase: "Saudade", literal: "Untranslatable longing", meaningTr: "Tatlı-hüzünlü derin özlem", meaningEn: "Tender, bittersweet longing", noteTr: "Brezilya ve Portekiz kültürünün en bilinen duygusu.", noteEn: "One of the most iconic emotional words in Portuguese." },
  { code: "BR", country: "Brazil", phrase: "Quebrar o galho", literal: "To break the branch", meaningTr: "Pratik bir çözüm bulup işi halletmek", meaningEn: "To make a quick, clever fix", noteTr: "Günlük hayatta yardımseverlik ve pratiklik için kullanılır.", noteEn: "Everyday Brazilian phrase for helping out resourcefully." },
  { code: "ES", country: "LATAM / Spain", phrase: "No pasa nada", literal: "Nothing happens", meaningTr: "Hiç sorun değil, takma kafana!", meaningEn: "No worries at all!", noteTr: "Ortamı yumuşatan samimi günlük ifade.", noteEn: "Warm phrase that puts people at ease instantly." },
  { code: "ES", country: "LATAM / Spain", phrase: "Sobremesa", literal: "Over the table", meaningTr: "Yemek sonrası masada uzayan keyifli sohbet", meaningEn: "Lingering conversation around the table after a meal", noteTr: "Aile ve dostlarla geçirilen en değerli zaman dilimi.", noteEn: "A cherished social tradition across Spanish-speaking cultures." },
  { code: "KR", country: "South Korea", phrase: "파이팅! (Hwaiting)", literal: "Fighting!", meaningTr: "Yapabilirsin, tam destek!", meaningEn: "You've got this! Go for it!", noteTr: "Kore'de sınav, maç veya iş öncesi enerji vermek için söylenir.", noteEn: "Energetic cheer spoken before challenges." },
  { code: "CN", country: "China", phrase: "加油 (Jiāyóu)", literal: "Add oil!", meaningTr: "Devam et, pes etme!", meaningEn: "Keep going, don't give up!", noteTr: "Arabaya yakıt koymak gibi motivasyon yükleme anlamı taşır.", noteEn: "Literally fueling someone up with encouragement." },
  { code: "SA", country: "Arabic", phrase: "أهلاً وسهلاً (Ahlan wa Sahlan)", literal: "Family and ease", meaningTr: "Kendini evinde ve rahat hisset, hoş geldin", meaningEn: "Welcome — you are among family", noteTr: "Arap misafirperverliğinin en köklü selamlaşması.", noteEn: "A deeply welcoming traditional Arabic greeting." },
  { code: "TR", country: "Türkiye", phrase: "Kolay gelsin", literal: "May it come easy", meaningTr: "Çalışan birine içten kolaylık dileği", meaningEn: "May your work go smoothly", noteTr: "Türkiye'de gün içinde tanımadığın insanlara bile söylenen eşsiz nezaket.", noteEn: "Unique Turkish courtesy offered to anyone working." },
  { code: "GB", country: "UK", phrase: "Break a leg!", literal: "Break a leg!", meaningTr: "Sahne öncesi bol şans!", meaningEn: "Good luck before a performance!", noteTr: "Tiyatro dünyasından tüm dünyaya yayılan ters-şans deyimi.", noteEn: "Theater superstition turned classic encouragement." },
];

const IdiomsGuide = () => {
  const { lang } = useLanguage();
  const isTr = lang === "tr";
  const [search, setSearch] = useState("");
  const [filterCode, setFilterCode] = useState("ALL");

  const codes = useMemo(() => ["ALL", ...Array.from(new Set(IDIOMS.map((i) => i.code)))], []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return IDIOMS.filter((item) => {
      if (filterCode !== "ALL" && item.code !== filterCode) return false;
      if (!q) return true;
      return (
        item.phrase.toLowerCase().includes(q) ||
        item.country.toLowerCase().includes(q) ||
        item.meaningTr.toLowerCase().includes(q) ||
        item.meaningEn.toLowerCase().includes(q)
      );
    });
  }, [search, filterCode]);

  return (
    <section className="min-h-screen bg-canvas text-ink px-5 py-12">
      <Helmet>
        <title>{isTr ? "Dünyadan Kültürel Deyimler Rehberi – Olyvoo" : "Global Cultural Idioms Guide – Olyvoo"}</title>
        <meta
          name="description"
          content="Explore real cultural idioms from Italy, Japan, France, Germany, Brazil, Korea, China, Arabic, Spain, UK, and Türkiye — translated beyond literal words by Olyvoo."
        />
      </Helmet>

      <div className="max-w-5xl mx-auto space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-inkMuted hover:text-ink text-xs font-semibold px-3 py-1.5 rounded-xl bg-surface border border-borderSlate transition-colors"
          >
            <ArrowLeft size={14} />
            <span>{isTr ? "Ana Sayfaya Dön" : "Back to Home"}</span>
          </Link>
          <Link
            to="/#waitlist"
            className="inline-flex items-center gap-1.5 bg-brandBlue hover:bg-brandBlueHover text-white text-xs font-bold px-4 py-2 rounded-xl"
          >
            <span>{isTr ? "Erken Kayıt Ol" : "Join Early Access"}</span>
            <ArrowRight size={13} />
          </Link>
        </div>

        <header className="space-y-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase tracking-widest text-brandBlueLight">
            <Sparkles size={13} />
            {isTr ? "Kültürel Nüans Sözlüğü" : "Cultural Nuance Dictionary"}
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
            {isTr ? "Dünyadan Kültürel Deyimler" : "Cultural Idioms Around the World"}
          </h1>
          <p className="text-sm text-inkMuted max-w-2xl">
            {isTr
              ? "Kelime çevirisinin yakalayamadığı gerçek anlamlar. Olyvoo sohbet sırasında bu deyimleri otomatik fark edip kültürel bağlamını açıklar."
              : "Real meanings that literal translation misses. Olyvoo detects these expressions mid-chat and reveals their cultural context automatically."}
          </p>
        </header>

        {/* Search & Country Filter */}
        <div className="space-y-3">
          <div className="relative max-w-md">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-inkSubtle" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={isTr ? "Deyim veya ülke ara..." : "Search idiom or country..."}
              className="w-full bg-surface border border-borderSlate focus:border-brandBlue rounded-xl pl-10 pr-4 py-2.5 text-sm text-ink outline-none"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {codes.map((c) => {
              const active = filterCode === c;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setFilterCode(c)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-colors ${
                    active
                      ? "bg-brandBlue border-brandBlue text-white"
                      : "bg-surface border-borderSlate text-inkMuted hover:text-ink"
                  }`}
                >
                  {c !== "ALL" && <CountryFlag code={c} className="w-4 h-3" />}
                  <span>{c === "ALL" ? (isTr ? "Tümü" : "All") : c}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Idioms Grid */}
        <div className="grid md:grid-cols-2 gap-4">
          {filtered.map((item, idx) => (
            <div key={`${item.code}-${idx}`} className="rounded-2xl bg-surface border border-borderSlate hover:border-brandBlue/40 p-5 space-y-3 transition-colors">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-inkMuted">
                  <CountryFlag code={item.code} className="w-5 h-3.5" />
                  <span>{item.country}</span>
                </span>
                <span className="text-[10px] font-mono font-bold text-inkSubtle uppercase">{item.code}</span>
              </div>
              <div className="font-display text-xl font-extrabold text-ink">{item.phrase}</div>
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-borderSlate/70 text-xs">
                <div>
                  <div className="text-[10px] font-bold uppercase text-inkSubtle">{isTr ? "Kelime Anlamı" : "Literal"}</div>
                  <div className="text-inkMuted mt-0.5">“{item.literal}”</div>
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase text-gold">{isTr ? "Gerçek Anlam" : "Meaning"}</div>
                  <div className="text-ink font-bold mt-0.5">{isTr ? item.meaningTr : item.meaningEn}</div>
                </div>
              </div>
              <p className="text-xs text-inkMuted leading-relaxed">{isTr ? item.noteTr : item.noteEn}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IdiomsGuide;
