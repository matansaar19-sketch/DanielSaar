import { MotionFade } from "@/components/MotionFade";
import { figma } from "@/lib/figma-assets";
import { AnimatedButton } from "@/components/AnimatedButton";
import { BookCoverCarousel } from "@/components/BookCoverCarousel";
import { ProcessStepCards } from "@/components/ProcessStepCards";

import { WHATSAPP_MESSAGES, whatsappUrl } from "@/lib/whatsapp";

const waPersonal = whatsappUrl(WHATSAPP_MESSAGES.personal);

const steps = [
  { n: "01", title: "אפיון ואיסוף חומרים", body: "פגישת היכרות איתכם ועם הסיפור שלכם ואיסוף חומרים רלוונטיים" },
  { n: "02", title: "סדרת מפגשי תוכן", body: "קיום ראיונות עומק אישיים לזיקוק רגעי המפתח בסיפור שלכם" },
  {
    n: "03",
    title: "כתיבת הסיפור",
    body: "בניית שלד הסיפור, כתיבת הטקסט ועיצוב הספר בשילוב התמונות והמסמכים שסיפקתם וליטוש מדויק של הפרטים יחד איתכם עד לתוצר הסופי",
  },
  { n: "04", title: "הוצאה לאור", body: "בקרת איכות סופית ושליחת הספר להדפסה מקצועית בכמות העותקים שתבחרו" },
];

const bullets = [
  "מתנה מרגשת ומשמעותית לימי הולדת עגולים להורים (60, 70, 80)",
  "מתנה ייחודית לאירועי חיים – חתונות, בר/בת מצווה ועוד",
  { full: "מורשת והנצחה, תיעוד וסיפור של יקירכם כנכס משפחתי לדורות", short: "מורשת והנצחה" },
];

export function PersonalStorySection() {
  return (
    <MotionFade>
      <section id="personal-story" aria-labelledby="personal-heading" className="mx-4 rounded-[30px] bg-paper px-4 pb-24 pt-16 sm:mx-6 sm:px-8 about:mx-10 content:px-10 content:pb-[310px] content:pt-[100px]">
        <div className="mx-auto flex max-w-[1450px] flex-col items-center gap-20 content:gap-40">
          <div className="mx-auto grid w-full max-w-[370px] grid-cols-1 items-center gap-12 justify-items-center content:mx-0 content:max-w-none content:grid-cols-[minmax(280px,795px)_minmax(0,742px)] content:items-start content:justify-center content:gap-x-8 content:gap-y-12 xl:gap-x-20">
            <div className="relative order-2 w-full min-w-0 max-w-[370px] justify-self-center content:order-1 content:max-w-[795px] content:justify-self-start">
              <BookCoverCarousel />
            </div>

            <div className="order-1 flex w-full max-w-[300px] flex-col items-start gap-8 justify-self-center text-right sm:max-w-[370px] content:order-2 content:max-w-[628px] content:justify-self-end content:gap-12">
              <div className="flex w-full flex-col items-start gap-5">
                <span className="rounded-full border border-ink px-4 py-1.5 text-[15px] font-semibold text-ink">
                  אישי
                </span>
                <h2 id="personal-heading" className="whitespace-pre-wrap text-3xl font-bold leading-tight text-ink lg:text-[42px]">
                  <span>כתיבת{"\n"}</span>
                  <span>סיפור אישי</span>
                </h2>
              </div>
              <p className="w-full text-lg font-semibold leading-normal text-ink-soft lg:text-[22px]">
                אני מגבשת את הזיכרונות שלכם לספר מרגש שמתעד את המורשת המשפחתית מתוך אמונה שלכל אדם יש סיפור ששווה לספר
              </p>

              <div className="relative h-5 w-full max-w-[157px] lg:max-w-[339px]">
                <picture>
                  <source media="(min-width: 1024px)" srcSet={figma.checklistBusiness.desktop} />
                  <img src={figma.checklistBusiness.mobile} alt="" className="h-full w-full object-contain" loading="lazy" decoding="async" aria-hidden />
                </picture>
              </div>

              <ul className="flex w-full list-disc flex-col gap-2.5 ps-7 text-lg font-semibold text-ink marker:text-ink">
                {bullets.map((item) => (
                  <li key={typeof item === "string" ? item : item.full}>
                    <span className="max-content:inline content:hidden">{typeof item === "string" ? item : item.short}</span>
                    <span className="hidden content:inline">{typeof item === "string" ? item : item.full}</span>
                  </li>
                ))}
              </ul>

              <AnimatedButton
                href={waPersonal}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2.5 self-start rounded-lg px-5 py-3 text-lg font-semibold"
              >
                ספרו לי את הסיפור שלכם
                <span className="inline-block size-5 shrink-0" aria-hidden>
                  <picture>
                    <source media="(min-width: 1024px)" srcSet={figma.waSolid.desktop} />
                    <img src={figma.waSolid.mobile} alt="" width={20} height={20} className="size-5" />
                  </picture>
                </span>
              </AnimatedButton>
            </div>
          </div>

          <ProcessStepCards steps={steps} />
        </div>
      </section>
    </MotionFade>
  );
}
