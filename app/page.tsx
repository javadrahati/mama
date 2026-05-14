import Image from "next/image";
import {
  ArrowLeft,
  Baby,
  BookOpenCheck,
  CheckCircle2,
  HeartHandshake,
  MessageCircleHeart,
  PlayCircle,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  UsersRound
} from "lucide-react";

const heroImage =
  "/images/hero-mother.jpg";
const consultImage =
  "/images/consultation.jpg";
const educationImage = "/images/education.jpg";
const shopImage = "/images/shop.jpg";
const familyImage =
  "/images/family-moment.jpg";
const motherImage =
  "/images/mother-baby.jpg";

const features = [
  {
    title: "ویزیت و مشاوره آنلاین",
    description: "گفت‌وگو با متخصصان قابل اعتماد، بدون مسیرهای پیچیده و در زمان مناسب شما.",
    icon: Stethoscope,
    tone: "bg-petal text-berry",
    image: consultImage
  },
  {
    title: "فیلم‌های آموزشی",
    description: "محتوای کوتاه، کاربردی و مرحله‌به‌مرحله برای هفته‌های مختلف بارداری.",
    icon: PlayCircle,
    tone: "bg-lavender/70 text-[#8a7bc0]",
    image: educationImage
  },
  {
    title: "فروشگاه مادر و کودک",
    description: "انتخاب‌های ضروری و باکیفیت برای مادر و نوزاد، با تجربه خرید آرام و دقیق.",
    icon: ShoppingBag,
    tone: "bg-mint text-sage",
    image: shopImage
  },
  {
    title: "گفت‌وگو و همراهی",
    description: "فضایی امن برای پرسیدن، شنیدن تجربه‌ها و پیدا کردن همراه در مسیر مادرانه.",
    icon: MessageCircleHeart,
    tone: "bg-peach/60 text-cocoa",
    image: motherImage
  }
];

const reasons = [
  "همراهی ساده و قابل فهم از اولین پرسش تا تصمیم‌گیری",
  "تجربه طراحی‌شده برای آرامش مادر، نه شلوغی و اضطراب",
  "تمرکز بر محتوای معتبر، متخصصان باتجربه و مراقبت انسانی",
  "مسیرهای کوتاه برای دسترسی به مشاوره، آموزش، خرید و جامعه مادران"
];

const steps = [
  {
    title: "ثبت نیاز",
    text: "موضوع، هفته بارداری یا دغدغه خود را در چند قدم ساده مشخص کنید."
  },
  {
    title: "دریافت مشاوره یا آموزش",
    text: "پیشنهاد مناسب، محتوای آموزشی یا ارتباط با متخصص را دریافت کنید."
  },
  {
    title: "همراهی تا پایان مسیر",
    text: "با یادآوری‌ها، آموزش‌ها و جامعه مادران در تمام مسیر تنها نمی‌مانید."
  }
];

const testimonials = [
  {
    name: "نگار، هفته ۲۸ بارداری",
    text: "برای اولین بار حس کردم یک سرویس واقعا زبان مادرها را می‌فهمد. همه چیز آرام، مرتب و بدون فشار بود.",
    image: "/images/testimonial-1.jpg"
  },
  {
    name: "مهسا، مادر نوزاد دو ماهه",
    text: "آموزش‌های کوتاه و مشاوره آنلاین کمک کرد بین حرف‌های پراکنده، مسیر مطمئن‌تری پیدا کنم.",
    image: "/images/testimonial-2.jpg"
  },
  {
    name: "رها، بارداری اول",
    text: "طراحی گرم و انسانی باعث شد با خیال راحت سوال‌هایم را بپرسم و برای خریدهای ضروری تصمیم بگیرم.",
    image: "/images/testimonial-3.jpg"
  }
];

function SectionHeading({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center md:mb-14">
      <p className="mb-3 text-sm font-extrabold text-berry">{eyebrow}</p>
      <h2 className="text-3xl font-black leading-tight text-cocoa md:text-5xl">{title}</h2>
      <p className="mt-5 text-base leading-8 text-cocoa/70 md:text-lg">{description}</p>
    </div>
  );
}

function ButtonLink({
  href,
  children,
  variant = "primary"
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
}) {
  const className =
    variant === "primary"
      ? "bg-cocoa text-white shadow-bloom hover:-translate-y-1 hover:bg-[#4c3d39]"
      : "border border-white/80 bg-white/70 text-cocoa shadow-soft backdrop-blur hover:-translate-y-1 hover:bg-white";

  return (
    <a
      href={href}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-extrabold transition duration-300 md:text-base ${className}`}
    >
      {children}
    </a>
  );
}

function Hero() {
  return (
    <section className="noise relative overflow-hidden bg-pastel-radial">
      <div className="relative mx-auto grid min-h-screen w-full max-w-7xl items-center gap-12 px-5 py-8 sm:px-8 lg:grid-cols-[.93fr_1.07fr] lg:px-10 lg:py-12">
        <header className="absolute left-5 right-5 top-5 z-20 flex items-center justify-between sm:left-8 sm:right-8 lg:left-10 lg:right-10">
          <a href="#" className="text-2xl font-black tracking-normal text-cocoa">
            ماما
          </a>
          <nav aria-label="لینک‌های اصلی" className="hidden items-center gap-7 text-sm font-semibold text-cocoa/70 md:flex">
            <a className="transition hover:text-berry" href="#features">
              خدمات
            </a>
            <a className="transition hover:text-berry" href="#why">
              چرا ماما
            </a>
            <a className="transition hover:text-berry" href="#testimonials">
              تجربه مادران
            </a>
          </nav>
        </header>

        <div className="z-10 pt-24 animate-fade-up lg:pt-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/75 bg-white/60 px-4 py-2 text-sm font-extrabold text-berry shadow-soft backdrop-blur">
            <Sparkles className="h-4 w-4" />
            همراه امن و مطمئن روزهای بارداری
          </div>
          <h1 className="max-w-3xl text-4xl font-black leading-[1.35] text-cocoa sm:text-5xl lg:text-6xl">
            مراقبت مادرانه، از اولین تپش تا آرامش آغوش
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-9 text-cocoa/70">
            ماما کنار مادران باردار می‌ایستد؛ با مشاوره آنلاین، آموزش‌های کاربردی، خریدهای
            دقیق و فضایی گرم برای گفت‌وگو و همراهی.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#cta">
              شروع مشاوره
              <ArrowLeft className="h-5 w-5" />
            </ButtonLink>
            <ButtonLink href="#features" variant="secondary">
              مشاهده خدمات
            </ButtonLink>
          </div>
          <dl className="mt-10 grid max-w-xl grid-cols-3 gap-3 text-center">
            {[
              ["۲۴/۷", "دسترسی آرام"],
              ["۴+", "خدمت اصلی"],
              ["۱۰۰٪", "مادر محور"]
            ].map(([value, label]) => (
              <div key={label} className="rounded-3xl bg-white/50 p-4 shadow-soft backdrop-blur">
                <dt className="text-xl font-black text-berry">{value}</dt>
                <dd className="mt-1 text-xs font-semibold text-cocoa/60">{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-xl lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.25rem] bg-white p-3 shadow-bloom">
            <Image
              src={heroImage}
              alt="مادر باردار در فضایی آرام و طبیعی"
              fill
              priority
              sizes="(max-width: 1024px) 92vw, 52vw"
              className="object-cover p-3 rounded-[2rem]"
            />
            <div className="absolute inset-3 rounded-[1.75rem] bg-gradient-to-t from-cocoa/38 via-transparent to-white/20" />
          </div>
          <div className="absolute -right-2 top-16 animate-float rounded-3xl border border-white/60 bg-white/70 p-4 shadow-bloom backdrop-blur md:-right-8">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-mint text-sage">
                <ShieldCheck className="h-6 w-6" />
              </span>
              <div>
                <p className="text-sm font-black text-cocoa">مشاوره امن</p>
                <p className="mt-1 text-xs font-semibold text-cocoa/50">با متخصصان منتخب</p>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-4 left-0 rounded-3xl border border-white/75 bg-white/80 p-4 shadow-bloom backdrop-blur md:-left-7">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-3 space-x-reverse">
                {testimonials.map((item) => (
                  <Image
                    key={item.name}
                    src={item.image}
                    alt={item.name}
                    width={42}
                    height={42}
                    className="h-10 w-10 rounded-full border-2 border-white object-cover"
                  />
                ))}
              </div>
              <div>
                <p className="text-sm font-black text-cocoa">جامعه مادران</p>
                <p className="mt-1 text-xs font-semibold text-cocoa/50">گفت‌وگوی همدلانه</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureOverview() {
  return (
    <section id="features" className="bg-ivory px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="خدمات آینده ماما"
          title="هر چیزی که مادر در یک مسیر آرام نیاز دارد"
          description="چهار بخش اصلی محصول به شکلی ساده و یکپارچه کنار هم قرار می‌گیرند تا مادر بین نیازهای مختلف پراکنده نشود."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="group overflow-hidden rounded-[2rem] border border-cocoa/5 bg-white p-3 shadow-soft transition duration-300 hover:-translate-y-2 hover:shadow-bloom"
            >
              <div className="relative h-44 overflow-hidden rounded-[1.55rem]">
                <Image
                  src={feature.image}
                  alt={feature.title}
                  fill
                  sizes="(max-width: 768px) 92vw, (max-width: 1024px) 44vw, 24vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cocoa/45 via-cocoa/5 to-white/12" />
                <div className={`absolute bottom-3 right-3 grid h-12 w-12 place-items-center rounded-2xl shadow-soft ${feature.tone}`}>
                  <feature.icon className="h-6 w-6" />
                </div>
              </div>
              <div className="p-3 pt-5">
                <h3 className="text-xl font-black text-cocoa">{feature.title}</h3>
                <p className="mt-4 text-sm leading-7 text-cocoa/60">{feature.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  return (
    <section id="why" className="bg-cream px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[.95fr_1.05fr]">
        <div className="relative min-h-[480px] overflow-hidden rounded-[2.25rem] bg-white p-3 shadow-bloom">
          <Image
            src={consultImage}
            alt="مشاوره پزشکی و مراقبت سلامت"
            fill
            sizes="(max-width: 1024px) 92vw, 46vw"
            className="object-cover p-3"
          />
          <div className="absolute inset-3 rounded-[1.7rem] bg-gradient-to-t from-cocoa/50 via-cocoa/10 to-transparent" />
          <div className="absolute bottom-8 right-8 max-w-xs rounded-3xl bg-white/80 p-5 shadow-soft backdrop-blur">
            <HeartHandshake className="mb-3 h-8 w-8 text-berry" />
            <p className="text-base font-black leading-7 text-cocoa">
              مراقبت وقتی ارزشمند است که مادر حس کند شنیده می‌شود.
            </p>
          </div>
        </div>
        <div>
          <p className="mb-3 text-sm font-extrabold text-berry">چرا انتخاب مادران</p>
          <h2 className="text-3xl font-black leading-tight text-cocoa md:text-5xl">
            اعتماد پزشکی با لطافت تجربه مادرانه
          </h2>
          <p className="mt-5 text-lg leading-9 text-cocoa/70">
            ماما قرار نیست فقط مجموعه‌ای از سرویس‌ها باشد؛ محصولی است برای کم کردن نگرانی،
            مرتب کردن تصمیم‌ها و نزدیک کردن مادر به پاسخ‌های معتبر.
          </p>
          <div className="mt-8 grid gap-4">
            {reasons.map((reason) => (
              <div key={reason} className="flex gap-3 rounded-3xl border border-white/70 bg-white/75 p-4 shadow-soft">
                <CheckCircle2 className="mt-1 h-6 w-6 flex-none text-sage" />
                <p className="text-sm font-semibold leading-7 text-cocoa/75">{reason}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="bg-ivory px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="مسیر استفاده"
          title="سه قدم ساده برای شروع همراهی"
          description="ساختار محصول طوری طراحی می‌شود که مادر خیلی زود به بخش مناسب برسد و لازم نباشد بین گزینه‌های زیاد سردرگم شود."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => (
            <article key={step.title} className="relative overflow-hidden rounded-[2rem] border border-cocoa/5 bg-white p-7 shadow-soft">
              <span className="absolute -left-4 -top-8 text-8xl font-black text-cream">
                {index + 1}
              </span>
              <div className="relative z-10">
                <div className="mb-10 grid h-14 w-14 place-items-center rounded-3xl bg-petal text-berry shadow-soft">
                  {index === 0 ? <Baby /> : index === 1 ? <BookOpenCheck /> : <UsersRound />}
                </div>
                <h3 className="text-2xl font-black text-cocoa">{step.title}</h3>
                <p className="mt-4 text-sm leading-7 text-cocoa/70">{step.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section id="testimonials" className="bg-petal/50 px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-end gap-8 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="mb-3 text-sm font-extrabold text-berry">تجربه مادران</p>
            <h2 className="text-3xl font-black leading-tight text-cocoa md:text-5xl">
              حس امنیت، وقتی در لحظه درست کنار مادر هستیم
            </h2>
          </div>
          <p className="text-lg leading-9 text-cocoa/70">
            این بخش با محتوای نمونه طراحی شده تا در نسخه واقعی، روایت‌های انسانی مادران و
            تصویرهای واقعی تجربه محصول را نمایش دهد.
          </p>
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {testimonials.map((item) => (
            <article key={item.name} className="rounded-[2rem] border border-white/80 bg-white/90 p-6 shadow-soft backdrop-blur">
              <div className="flex items-center gap-4">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={64}
                  height={64}
                  className="h-16 w-16 rounded-3xl border-4 border-cream object-cover"
                />
                <div>
                  <h3 className="font-black text-cocoa">{item.name}</h3>
                  <p className="mt-1 text-xs font-bold text-berry">عضو آزمایشی ماما</p>
                </div>
              </div>
              <p className="mt-6 text-base leading-8 text-cocoa/70">«{item.text}»</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section id="cta" className="bg-ivory px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2.5rem] bg-[#5a4a46] shadow-bloom lg:grid-cols-[1fr_.85fr]">
        <div className="p-8 sm:p-10 md:p-14">
          <p className="mb-4 text-sm font-extrabold text-blush">شروع یک همراهی آرام</p>
          <h2 className="text-3xl font-black leading-tight text-white md:text-5xl">
            برای روزهایی که هر پرسش کوچک، مهم است.
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/70 md:text-lg">
            ماما برای مادرانی ساخته می‌شود که مراقبت معتبر، تجربه ساده و حس انسانی را کنار
            هم می‌خواهند.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-black text-cocoa transition hover:-translate-y-1 hover:bg-petal md:text-base"
            >
              شروع مشاوره
              <ArrowLeft className="h-5 w-5" />
            </a>
            <a
              href="#features"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/25 px-6 text-sm font-black text-white transition hover:-translate-y-1 hover:bg-white/10 md:text-base"
            >
              مشاهده خدمات
            </a>
          </div>
        </div>
        <div className="relative min-h-[360px]">
          <Image
            src={familyImage}
            alt="لحظه احساسی خانواده و مادر"
            fill
            sizes="(max-width: 1024px) 92vw, 40vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-cocoa/10 to-cocoa/50 lg:bg-gradient-to-r" />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-cream px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 border-t border-cocoa/10 pt-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-2xl font-black text-cocoa">ماما</p>
          <p className="mt-2 max-w-md text-sm leading-7 text-cocoa/60">
            پلتفرم مادرانه برای مراقبت، آموزش، خرید و همراهی در مسیر بارداری.
          </p>
        </div>
        <nav className="flex flex-wrap gap-5 text-sm font-bold text-cocoa/60" aria-label="لینک‌های پاورقی">
          <a className="transition hover:text-berry" href="#features">
            خدمات
          </a>
          <a className="transition hover:text-berry" href="#why">
            اعتماد
          </a>
          <a className="transition hover:text-berry" href="#testimonials">
            تجربه مادران
          </a>
          <a className="transition hover:text-berry" href="#cta">
            شروع
          </a>
        </nav>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main>
      <Hero />
      <FeatureOverview />
      <WhyChooseUs />
      <section className="bg-ivory px-5 pb-4 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-2">
          <div className="relative min-h-[340px] overflow-hidden rounded-[2rem] bg-white p-3 shadow-soft">
            <Image
              src={motherImage}
              alt="مادر و کودک در لحظه‌ای آرام و صمیمی"
              fill
              sizes="(max-width: 1024px) 92vw, 48vw"
              className="object-cover p-3"
            />
            <div className="absolute inset-3 rounded-[1.35rem] bg-gradient-to-t from-cocoa/42 to-transparent" />
          </div>
          <div className="grid content-center rounded-[2rem] border border-cocoa/5 bg-mint/70 p-8 shadow-soft md:p-10">
            <p className="text-sm font-bold text-sage">نگاه محصول</p>
            <h2 className="mt-3 text-3xl font-black leading-tight text-cocoa md:text-4xl">
              مراقبت وقتی کامل می‌شود که آموزش، خرید و گفت‌وگو هم کنار آن باشند.
            </h2>
            <p className="mt-5 text-base leading-8 text-cocoa/70">
              لندینگ فعلی فقط معرفی محصول است، اما ساختار بصری آن برای توسعه بخش‌های اصلی
              آینده آماده شده است.
            </p>
          </div>
        </div>
      </section>
      <HowItWorks />
      <Testimonials />
      <FinalCta />
      <Footer />
    </main>
  );
}
