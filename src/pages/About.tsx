import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpen, TrainFront, BedDouble, Users, Headphones, ShoppingBag } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Helmet } from "react-helmet-async";
import { SEO } from "@/components/SEO";
import { LanguageToggle } from "@/components/LanguageToggle";
import { supabase } from "@/integrations/supabase/client";
import heroDelta from "@/assets/hero-nile-delta.jpg";
import heroCanal from "@/assets/hero-suez-canal.jpg";

const EMAIL = "semsemiatours@gmail.com";

const C = {
  en: {
    eyebrow: "ABOUT SANDAL",
    title: "Discover Egypt. Slowly.",
    lede: "Sandal connects travellers with the towns, hosts and stories of provincial Egypt: the Nile Delta, the Suez Canal Zone, Upper Egypt and the frontier coasts and oases.",
    whyH: "Why we started",
    why: [
      "Most people who visit Egypt pass through Cairo, the Red Sea resorts or Luxor and leave without knowing that Ismailia has a lake you can walk around at sunset, that Damietta still builds furniture in workshops on every street, or that Tanta fills with pilgrims for a week every autumn.",
      "These towns have stories, crafts and people ready to host. What they don't have is a way for a traveller to find them, and their young people are often told that serious work only happens in Cairo.",
      "Sandal began in Ismailia, out of years of walking tours and community trips across the Delta and the Canal Zone. We wanted one place where the writing, the hosts and the practical information sit together, so that a curious traveller can go further than the usual route.",
    ],
    missionH: "What we're here to do",
    mission: [
      ["Move travel beyond the capital.", "We point visitors to provincial towns that rarely appear in guidebooks, one city at a time."],
      ["Let places speak for themselves.", "Our stories are written by people from these towns, in Arabic and English, and never machine-translated."],
      ["Keep the income local.", "Experiences are run by independent local hosts, and the money for an experience goes to the person who offers it."],
    ],
    findH: "What you'll find",
    find: [
      ["Stories", "Essays on each city in six themes: History, Culture, Craft, Nature, Food and Faith."],
      ["Getting there", "How to reach every city from Cairo, by train, bus, microbus or car."],
      ["Where to stay", "Real places to sleep, checked one by one. If a town has nothing worth listing, we say so and point you to the nearest city that does."],
      ["Local hosts and experiences", "Walks, workshops, farm visits and meals run by people who live there."],
      ["Audio tours", "Listen as you walk, in Arabic or English."],
      ["Marketplace", "Crafts and local products, traced back to the maker and the place."],
    ],
    whoH: "Who provides what",
    who: [
      "Sandal is a platform. Most experiences and stays you see are run by independent local hosts, who set their own prices and confirm bookings themselves. When you send a request or a message, it goes straight to the host.",
      "Some trips and walking tours are run by our own team at Semsemia Tours; these are clearly marked as ours.",
      "Stories and practical guides are free to read. Anything paid, such as some audio tours or experiences, shows its price before you book or open it.",
    ],
    statsH: "Sandal so far",
    stats: ["cities", "regions", "articles in Arabic and English", "young local writers", "local hosts onboarded so far"],
    launch: "Soft launch: 10 May 2026.",
    workH: "How we work",
    work: [
      ["Real listings only.", "Every hotel, transport option and host on Sandal exists and has been checked. We don't invent entries to fill a page."],
      ["Written, not generated.", "Stories are researched and written by people, in Arabic and English, and checked before publishing."],
      ["Fair pay for local voices.", "Writers and hosts are paid for their work in their own towns."],
      ["Slow on purpose.", "We'd rather you spent a whole day in one town than ticked off five."],
    ],
    behindH: "Who's behind Sandal",
    behind: "Sandal is built by Semsemia Tours, a cultural-heritage and slow-tourism company based in Ismailia, led by founder Mohamed Yehia, a public historian (MA, SOAS University of London). The team works from the Canal Zone with writers, guides and hosts across the Delta and beyond.",
    involvedH: "Get involved",
    involved: [
      ["Travellers", "Tell us what worked and what didn't.", "Send feedback"],
      ["Hosts", "Run a walk, a workshop, a guesthouse or a farm visit? List it on Sandal.", "Become a host"],
      ["Writers and creators", "From a provincial town and want to write about it?", "Write for Sandal"],
      ["Partners", "Universities, cultural organisations and funders.", "Get in touch"],
    ],
    support: "Sandal was developed with the support of the Anna Lindh Foundation's Mediterranean Youth in Action programme, co-funded by the European Union, and through the ETENA incubator for digital innovation in rural tourism, run by enpact with the TUI Care Foundation. Its contents are the sole responsibility of Semsemia Tours and do not necessarily reflect the views of the European Union or the Anna Lindh Foundation.",
    seoTitle: "About Sandal — Discover Egypt. Slowly.",
    back: "Back",
  },
  ar: {
    eyebrow: "عن صندل",
    title: "اكتشف مصر. ببطء.",
    lede: "صندل يوصّل المسافر بمدن مصر البعيدة عن المركز، وبأهلها وحكاياتها: الدلتا، ومدن قناة السويس، والصعيد، وسواحل الحدود وواحاتها.",
    whyH: "ليه بدأنا",
    why: [
      "معظم اللي بيزوروا مصر بيعدّوا على القاهرة أو منتجعات البحر الأحمر أو الأقصر، ويمشوا من غير ما يعرفوا إن في الإسماعيلية بحيرة ممكن تتمشى حواليها وقت الغروب، وإن دمياط لسه بتصنع الأثاث في ورش مالية شوارعها، وإن طنطا بتتملي زوار كل خريف في أسبوع المولد.",
      "المدن دي فيها حكايات وحِرف وناس مستعدة تستقبل الضيوف. اللي ناقصها طريقة يلاقيها بيها المسافر، وشبابها كتير بيسمعوا إن الشغل الحقيقي في القاهرة بس.",
      "صندل بدأ من الإسماعيلية، من سنين من جولات المشي والرحلات المجتمعية في الدلتا ومدن القناة. كنا عايزين مكان واحد تتجمع فيه الكتابة والمضيفين والمعلومات العملية، عشان المسافر الفضولي يقدر يروح أبعد من الطريق المعتاد.",
    ],
    missionH: "إحنا هنا عشان إيه",
    mission: [
      ["نوسّع السفر لأبعد من العاصمة.", "بنوجّه الزوار لمدن نادرًا ما تظهر في أدلة السفر، مدينة ورا مدينة."],
      ["نخلي الأماكن تحكي عن نفسها.", "حكاياتنا بيكتبها ناس من نفس المدن، بالعربي والإنجليزي، ومن غير ترجمة آلية."],
      ["نخلي الدخل يفضل في البلد.", "التجارب بيقدمها مضيفين محليين مستقلين، وفلوس التجربة بتروح للي بيقدمها."],
    ],
    findH: "هتلاقي إيه في صندل",
    find: [
      ["حكايات", "مقالات عن كل مدينة في ست موضوعات: التاريخ، والثقافة، والحِرف، والطبيعة، والأكل، والإيمان."],
      ["إزاي توصل", "طريقة الوصول لكل مدينة من القاهرة، بالقطر أو الأتوبيس أو الميكروباص أو العربية."],
      ["فين تبات", "أماكن إقامة حقيقية، اتراجعت واحدة واحدة. ولو المدينة مفيهاش حاجة تستاهل، بنقول كده ونوجهك لأقرب مدينة فيها."],
      ["مضيفين وتجارب محلية", "جولات وورش وزيارات مزارع وأكلات بيقدمها أهل المكان."],
      ["جولات صوتية", "اسمع وإنت ماشي، بالعربي أو الإنجليزي."],
      ["السوق", "حِرف ومنتجات محلية، معروف مين صنعها ومنين."],
    ],
    whoH: "مين بيقدم إيه",
    who: [
      "صندل منصة. معظم التجارب وأماكن الإقامة اللي بتشوفها بيقدمها مضيفين محليين مستقلين، بيحددوا أسعارهم ويأكدوا الحجز بنفسهم. لما تبعت طلب أو رسالة، بتوصل للمضيف مباشرة.",
      "بعض الرحلات وجولات المشي بيقدمها فريقنا في سمسمية تورز، وده بيبقى مكتوب بوضوح.",
      "الحكايات والأدلة العملية مجانية للقراءة. وأي حاجة بفلوس، زي بعض الجولات الصوتية أو التجارب، سعرها بيظهر قبل ما تحجز أو تفتحها.",
    ],
    statsH: "صندل لحد دلوقتي",
    stats: ["مدينة", "مناطق", "مقال بالعربي والإنجليزي", "كتّاب شباب من المدن", "مضيفين محليين حتى الآن"],
    launch: "الإطلاق التجريبي: ١٠ مايو ٢٠٢٦.",
    workH: "إزاي بنشتغل",
    work: [
      ["أماكن حقيقية بس.", "كل فندق ووسيلة مواصلات ومضيف على صندل موجود فعلًا واتراجع. مش بنخترع حاجات عشان نملا صفحة."],
      ["مكتوب، مش متولّد.", "الحكايات بيبحثها ويكتبها ناس، بالعربي والإنجليزي، وبتتراجع قبل النشر."],
      ["أجر عادل للأصوات المحلية.", "الكتّاب والمضيفين بياخدوا أجرهم وهم في مدنهم."],
      ["البطء مقصود.", "نفضّل تقضي يوم كامل في مدينة واحدة على إنك تعدّي على خمسة."],
    ],
    behindH: "مين ورا صندل",
    behind: "صندل من تطوير سمسمية تورز، شركة للتراث الثقافي والسياحة البطيئة مقرها الإسماعيلية، ويقودها المؤسس محمد يحيى، باحث في التاريخ العام (ماجستير من جامعة SOAS في لندن). الفريق بيشتغل من منطقة القناة مع كتّاب ومرشدين ومضيفين في الدلتا وما بعدها.",
    involvedH: "شارك معانا",
    involved: [
      ["المسافرين", "قول لنا إيه اللي اشتغل وإيه اللي لأ.", "ابعت رأيك"],
      ["المضيفين", "بتقدم جولة أو ورشة أو بيت ضيافة أو زيارة مزرعة؟ ضيفها على صندل.", "انضم كمضيف"],
      ["الكتّاب وصنّاع المحتوى", "من مدينة بعيدة عن المركز وعايز تكتب عنها؟", "اكتب لصندل"],
      ["الشركاء", "جامعات ومؤسسات ثقافية وجهات داعمة.", "تواصل معانا"],
    ],
    support: "تم تطوير صندل بدعم من برنامج Mediterranean Youth in Action التابع لمؤسسة آنا ليند، بتمويل مشترك من الاتحاد الأوروبي، ومن خلال حاضنة ETENA للابتكار الرقمي في السياحة الريفية التي تديرها enpact مع مؤسسة TUI Care. محتوى المنصة مسؤولية سمسمية تورز وحدها، ولا يعبّر بالضرورة عن آراء الاتحاد الأوروبي أو مؤسسة آنا ليند.",
    seoTitle: "عن صندل — اكتشف مصر. ببطء.",
    back: "رجوع",
  },
};

const FIND_LINKS = ["/posts", "/places", "/places", "/?tab=experiences", "/audio-tours", "/search"];
const FIND_ICONS = [BookOpen, TrainFront, BedDouble, Users, Headphones, ShoppingBag];
const INVOLVED_LINKS = [
  `mailto:${EMAIL}?subject=Sandal%20feedback`,
  "/welcome",
  `mailto:${EMAIL}?subject=%D9%83%D8%AA%D8%A7%D8%A8%D8%A9%20%D9%85%D8%AD%D8%AA%D9%88%D9%89%20-%20%D8%B5%D9%86%D8%AF%D9%84`,
  `mailto:${EMAIL}?subject=Partnership%20with%20Sandal`,
];

const useLiveCounts = () => {
  const [c, setC] = useState<{ cities?: number; regions?: number; posts?: number }>({});
  useEffect(() => {
    (async () => {
      const [ci, re, po] = await Promise.all([
        supabase.from("cities").select("id", { count: "exact", head: true }),
        supabase.from("regions").select("id", { count: "exact", head: true }),
        supabase.from("posts").select("id", { count: "exact", head: true }).eq("status", "published"),
      ]);
      setC({ cities: ci.count ?? undefined, regions: re.count ?? undefined, posts: po.count ?? undefined });
    })().catch(() => {});
  }, []);
  return c;
};

const About = () => {
  const { lang } = useI18n();
  const navigate = useNavigate();
  const ar = lang === "ar";
  const t = C[ar ? "ar" : "en"];
  const Back = ar ? ArrowRight : ArrowLeft;
  const counts = useLiveCounts();
  const fmt = (n: number) => n.toLocaleString(ar ? "ar-EG" : "en-GB");
  const postsFig = counts.posts && counts.posts >= 90 ? `${fmt(Math.floor(counts.posts / 10) * 10)}+` : `${fmt(90)}+`;
  const figures = [fmt(counts.cities ?? 28), fmt(counts.regions ?? 4), postsFig, fmt(10), fmt(10)];

  const serif = ar ? "about-ar" : "about-serif";
  const H2 = ({ children }: { children: React.ReactNode }) => (
    <h2 className={`${serif} text-2xl md:text-3xl text-[hsl(var(--about-ink))] mb-4`}>{children}</h2>
  );

  return (
    <div dir={ar ? "rtl" : "ltr"} className="about-page min-h-screen pb-24">
      <SEO url="/about" title={undefined} description={t.lede} />
      <Helmet>
        <title>{t.seoTitle}</title>
        <meta property="og:title" content={t.seoTitle} />
        <meta name="twitter:title" content={t.seoTitle} />
      </Helmet>

      <header className="relative h-[62vh] min-h-[380px] w-full overflow-hidden">
        <img src={heroDelta} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--about-ink)/0.9)] via-[hsl(var(--about-ink)/0.35)] to-transparent" />
        <div className="absolute top-0 inset-x-0 flex items-center justify-between px-4 py-3">
          <button onClick={() => navigate(-1)} aria-label={t.back} className="w-11 h-11 rounded-full bg-background/25 flex items-center justify-center">
            <Back className="w-5 h-5 text-primary-foreground" />
          </button>
          <LanguageToggle className="flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium text-primary-foreground bg-background/20" iconClassName="w-3.5 h-3.5" />
        </div>
        <div className="absolute bottom-0 inset-x-0 px-5 pb-8 max-w-[720px] mx-auto text-primary-foreground">
          <p className="text-[11px] font-semibold tracking-[0.18em] mb-3 text-[hsl(var(--about-ochre-light))]">{t.eyebrow}</p>
          <h1 className={`${serif} text-4xl md:text-5xl leading-tight mb-4`}>{t.title}</h1>
          <p className="text-base md:text-lg leading-relaxed opacity-95">{t.lede}</p>
        </div>
      </header>

      <main className="px-5 max-w-[720px] mx-auto">
        <section className="py-12 border-b border-[hsl(var(--about-ink)/0.15)]">
          <H2>{t.whyH}</H2>
          <div className="space-y-4 text-[15px] leading-[1.8] text-foreground/85">
            {t.why.map((p) => <p key={p}>{p}</p>)}
          </div>
        </section>

        <section className="py-12 border-b border-[hsl(var(--about-ink)/0.15)]">
          <H2>{t.missionH}</H2>
          <div className="grid gap-4 md:grid-cols-3">
            {t.mission.map(([h, b]) => (
              <div key={h} className="about-paper rounded-xl p-5 border-t-2 border-[hsl(var(--about-ink))]">
                <h3 className={`${serif} text-lg text-[hsl(var(--about-ink))] mb-2`}>{h}</h3>
                <p className="text-sm leading-relaxed text-foreground/80">{b}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-12 border-b border-[hsl(var(--about-ink)/0.15)]">
          <H2>{t.findH}</H2>
          <div className="grid gap-3 sm:grid-cols-2">
            {t.find.map(([h, b], i) => {
              const Icon = FIND_ICONS[i];
              return (
                <Link key={h} to={FIND_LINKS[i]} className="about-paper rounded-xl p-4 flex gap-3 hover:shadow-card transition-shadow min-h-[44px]">
                  <Icon className="w-5 h-5 mt-0.5 shrink-0 text-[hsl(var(--about-ochre))]" />
                  <div>
                    <h3 className="font-semibold text-[hsl(var(--about-ink))] mb-1">{h} <span className="text-primary">{ar ? "←" : "→"}</span></h3>
                    <p className="text-sm leading-relaxed text-foreground/75">{b}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="py-12">
          <H2>{t.whoH}</H2>
          <div className="space-y-4 text-[15px] leading-[1.8] text-foreground/85">
            {t.who.map((p) => <p key={p}>{p}</p>)}
          </div>
        </section>
      </main>

      <div className="relative h-[40vh] min-h-[240px] w-full overflow-hidden">
        <img src={heroCanal} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      </div>

      <main className="px-5 max-w-[720px] mx-auto">
        <section className="py-12 border-b border-[hsl(var(--about-ink)/0.15)]">
          <H2>{t.statsH}</H2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {figures.map((f, i) => (
              <div key={i}>
                <div className={`${serif} text-4xl text-[hsl(var(--about-ink))]`}>{f}</div>
                <div className="text-xs leading-snug text-foreground/70 mt-1">{t.stats[i]}</div>
              </div>
            ))}
          </div>
          <Link to="/post/sandal-soft-launch" className="inline-block mt-6 text-sm text-primary underline underline-offset-4">{t.launch}</Link>
        </section>

        <section className="py-12 border-b border-[hsl(var(--about-ink)/0.15)]">
          <H2>{t.workH}</H2>
          <ul className="space-y-4">
            {t.work.map(([h, b]) => (
              <li key={h} className="flex gap-3 text-[15px] leading-[1.7]">
                <span className="mt-2.5 w-2 h-2 rounded-full shrink-0 bg-[hsl(var(--about-ochre))]" />
                <p><strong className="text-[hsl(var(--about-ink))]">{h}</strong> <span className="text-foreground/80">{b}</span></p>
              </li>
            ))}
          </ul>
        </section>

        <section className="py-12 border-b border-[hsl(var(--about-ink)/0.15)]">
          <H2>{t.behindH}</H2>
          <p className="text-[15px] leading-[1.8] text-foreground/85">{t.behind}</p>
        </section>

        <section id="contact" className="py-12 border-b border-[hsl(var(--about-ink)/0.15)]">
          <H2>{t.involvedH}</H2>
          <div className="grid gap-4 sm:grid-cols-2">
            {t.involved.map(([h, b, cta], i) => {
              const href = INVOLVED_LINKS[i];
              const cls = "inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-primary text-primary-foreground text-sm font-semibold mt-auto";
              return (
                <div key={h} className="about-paper rounded-xl p-5 flex flex-col gap-3">
                  <h3 className={`${serif} text-lg text-[hsl(var(--about-ink))]`}>{h}</h3>
                  <p className="text-sm leading-relaxed text-foreground/80">{b}</p>
                  {href.startsWith("/") ? <Link to={href} className={cls}>{cta}</Link> : <a href={href} className={cls}>{cta}</a>}
                </div>
              );
            })}
          </div>
          <div className="mt-6 text-sm space-y-1" dir="ltr">
            <a href={`mailto:${EMAIL}`} className="block text-primary underline underline-offset-4">{EMAIL}</a>
            <a href="https://instagram.com/semsemiatours.eg" target="_blank" rel="noopener noreferrer" className="block text-primary underline underline-offset-4">@semsemiatours.eg</a>
          </div>
        </section>

        <footer className="py-10 text-xs leading-relaxed text-foreground/60">
          <p>{t.support}</p>
          <button onClick={() => navigate("/credits")} className="mt-4 underline underline-offset-4 min-h-[44px]">
            {ar ? "حقوق الصور" : "Image credits"}
          </button>
        </footer>
      </main>
    </div>
  );
};

export default About;
