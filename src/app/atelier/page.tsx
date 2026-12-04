'use client';

import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useStore } from '@/components/StoreContext';
import { buildWhatsAppUrl } from '@/data/catalog';

export default function AtelierOriginPage() {
  const { lang } = useStore();
  const isAr = lang === 'ar';

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFC] text-[#0E1015]" dir={isAr ? 'rtl' : 'ltr'}>
      <Header />

      <main className="flex-1">
        {/* Hero Origin Header */}
        <section className="bg-[#0E1015] text-white py-16 md:py-24 px-6 border-b border-white/10">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-block text-[11px] uppercase tracking-[0.28em] text-[#C5A059] font-semibold mb-4">
              {isAr ? 'أصل الدار · لُوجَين دبي' : 'THE ORIGIN OF LUJAIN · لُوجَين'}
            </span>
            <h1 className="font-serif text-4xl md:text-6xl font-normal tracking-tight leading-[1.1] mb-6">
              {isAr ? (
                <>منسوجة من <span className="italic text-[#E2E6EF]">الفضة السائلة</span></>
              ) : (
                <>Woven in <span className="italic text-[#E2E6EF]">Molten Silver</span></>
              )}
            </h1>
            <p className="text-sm md:text-base text-white/75 max-w-2xl mx-auto leading-relaxed font-light">
              {isAr
                ? 'في اللغة العربية الفصحى، «لُوجَين» هو الاسم الأصيل للفضة النقية السائلة التي تعكس الضوء برقة واتزان. من حي دبي للتصميم (d3)، تأسست دار لُوجَين لتمنح الأناقة المحتشمة حضوراً معمارياً وانسيابيةً خالدة.'
                : 'In classical Arabic, “Lujain” (لُوجَين) is the poetic word for pure, molten silver, a precious metal that catches light with quiet grace. Founded in Dubai Design District (d3), our atelier reimagines modest couture with architectural precision and liquid movement.'}
            </p>
          </div>
        </section>

        {/* Three Pillars of the Atelier */}
        <section className="max-w-5xl mx-auto px-6 py-14 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <article className="bg-white border border-[#DDE2EC] rounded-xl p-7 shadow-sm">
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#C5A059] font-semibold block mb-3">
                {isAr ? '01 · الإلهام والاسم' : '01 · THE NAME'}
              </span>
              <h2 className="font-serif text-2xl mb-3 text-[#0E1015]">
                {isAr ? 'نقاء الفضة' : 'Purity of Silver'}
              </h2>
              <p className="text-sm text-[#4B5262] leading-relaxed">
                {isAr
                  ? 'كل قطعة تحمل توازن الفضة: غير متكلفة، مضيئة دون مبالغة، ومصممة لترافق المرأة في مناسباتها الخاصة وإطلالاتها اليومية الراقية.'
                  : 'Every silhouette reflects the character of silver: luminous yet understated, structured yet fluid, crafted to move effortlessly from intimate gatherings to grand evening occasions.'}
              </p>
            </article>

            <article className="bg-white border border-[#DDE2EC] rounded-xl p-7 shadow-sm">
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#C5A059] font-semibold block mb-3">
                {isAr ? '02 · الحِرفة والأقمشة' : '02 · NOBLE TEXTILES'}
              </span>
              <h2 className="font-serif text-2xl mb-3 text-[#0E1015]">
                {isAr ? 'أجود الخامات' : 'Curated Fabrics'}
              </h2>
              <p className="text-sm text-[#4B5262] leading-relaxed">
                {isAr
                  ? 'نختار الكريب الياباني الفاخر، وحرير التوت الطبيعي، والكتان المنسوج بعناية، مع تطريزات يدوية بخيوط الزري والكريستال واللؤلؤ.'
                  : 'We source fluid Japanese matte crepes, 100% mulberry silks, and tailored linens, finished by hand with sterling-toned zari piping, crystal plackets, and pearl clusters.'}
              </p>
            </article>

            <article className="bg-white border border-[#DDE2EC] rounded-xl p-7 shadow-sm">
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#C5A059] font-semibold block mb-3">
                {isAr ? '03 · صالون دبي d3' : '03 · DUBAI D3 SALON'}
              </span>
              <h2 className="font-serif text-2xl mb-3 text-[#0E1015]">
                {isAr ? 'تفصيل حسب الطلب' : 'Made to Measure'}
              </h2>
              <p className="text-sm text-[#4B5262] leading-relaxed">
                {isAr
                  ? 'من إصدارات الكبسولة الجاهزة للتوصيل السريع داخل الإمارات، إلى جلسات التفصيل الخاص بحسب قياساتكِ الدقيقة.'
                  : 'Whether selecting a Ready-to-Wear capsule piece for immediate UAE dispatch or commissioning a bespoke fitting at our d3 salon, every garment is finished to your exact proportions.'}
              </p>
            </article>
          </div>

          {/* CTA Strip */}
          <div className="mt-12 bg-[#0E1015] text-white rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="font-serif text-2xl md:text-3xl mb-2">
                {isAr ? 'اكتشفي تصاميم الدار' : 'Experience Lujain Atelier'}
              </h3>
              <p className="text-sm text-white/70 max-w-xl">
                {isAr
                  ? 'تصفحي أحدث الجلابيات والقفاطين والبشوت، أو احجزي استشارة خاصة مع مصمماتنا.'
                  : 'Explore our seasonal Jalabiyas, Moroccan Kaftans, and Bishts, or arrange a private consultation with our stylists.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/collections" className="btn-solid-light">
                {isAr ? 'تصفحي التشكيلة' : 'Explore Collections'}
              </Link>
              <a
                href={buildWhatsAppUrl('Hello Lujain Atelier, I would like to learn more about a bespoke fitting.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-light"
              >
                {isAr ? 'محادثة واتساب' : 'WhatsApp Concierge'}
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
