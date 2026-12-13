import { MotionFade } from "@/components/MotionFade";
import { StoryCardsMobileCarousel } from "@/components/StoryCardsMobileCarousel";
import { BusinessStoryCard, PersonalStoryCard } from "@/components/sections/StoryCards";

export function StoryChoiceSection() {
  return (
    <MotionFade>
      <section aria-labelledby="story-choice-title" className="bg-white px-4 pb-24 pt-12 sm:px-8 lg:px-[100px] lg:pb-[200px] lg:pt-[50px]">
        <div className="mx-auto flex max-w-[1920px] flex-col items-center gap-10 lg:gap-20">
          <div className="flex flex-col items-center gap-3 text-center lg:gap-3">
            <h2 id="story-choice-title" className="text-[30px] font-bold tracking-tight text-ink sm:text-[40px] lg:text-[42px]">
              מה הסיפור שלך?
            </h2>
            <p className="text-xl font-semibold text-ink-soft lg:text-[22px] lg:tracking-wide">סיפור אישי או עסקי</p>
          </div>
          <div className="hidden w-full items-stretch justify-center gap-6 lg:flex">
            <div className="flex min-w-0 flex-1 basis-0 max-w-[360px] [&>article]:h-full [&>article]:w-full [&>article]:max-w-none">
              <PersonalStoryCard />
            </div>
            <div className="flex min-w-0 flex-1 basis-0 max-w-[360px] [&>article]:h-full [&>article]:w-full [&>article]:max-w-none">
              <BusinessStoryCard />
            </div>
          </div>
          <div className="w-full max-w-[360px] lg:hidden">
            <StoryCardsMobileCarousel>
              <PersonalStoryCard />
              <BusinessStoryCard />
            </StoryCardsMobileCarousel>
          </div>
          {/* Logo-use note for the business card, shown once under both cards */}
          <p className="-mt-4 max-w-[560px] text-center text-xs leading-snug text-ink-soft lg:-mt-12">
            הלוגואים מוצגים להמחשת ניסיון בפרויקטים, כל הזכויות שמורות לבעליהם ללא קשר שותפות
          </p>
        </div>
      </section>
    </MotionFade>
  );
}
