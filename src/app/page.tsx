import dynamic from "next/dynamic";
import { Navbar } from "../shared/components/layout";
import { HeroBanner } from "../features/hero";
import { SectionReveal } from "../shared/components/animation/SectionReveal";

const ProblemSection = dynamic(
  () =>
    import("../features/problem/components/ProblemSection").then((m) => ({
      default: m.ProblemSection,
    })),
  { ssr: true },
);

const FocusSkillSection = dynamic(
  () =>
    import("../features/focus-skill/components/FocusSkillSection").then((m) => ({
      default: m.FocusSkillSection,
    })),
  { ssr: true },
);

const BlueprintSection = dynamic(
  () =>
    import("../features/blueprint/components/BlueprintSection").then((m) => ({
      default: m.BlueprintSection,
    })),
  { ssr: true },
);

const CourseCurriculumSection = dynamic(
  () =>
    import("../features/course-curriculum/components/CourseCurriculumSection").then(
      (m) => ({ default: m.CourseCurriculumSection }),
    ),
  { ssr: true },
);

const TestimonialsSection = dynamic(
  () =>
    import("../features/testimonials/components/TestimonialsSection").then((m) => ({
      default: m.TestimonialsSection,
    })),
  { ssr: true },
);

const PricingSection = dynamic(
  () =>
    import("../features/pricing/components/PricingSection").then((m) => ({
      default: m.PricingSection,
    })),
  { ssr: true },
);

const FooterSection = dynamic(
  () =>
    import("../features/footer/components/FooterSection").then((m) => ({
      default: m.FooterSection,
    })),
  { ssr: true },
);

export default function Home() {
  return (
    <div className="min-h-screen bg-black flex flex-col font-sans">
      <Navbar />
      <main className="flex-1 w-full relative">
        <SectionReveal variant="ease-out">
          <HeroBanner />
        </SectionReveal>
        <SectionReveal variant="fade-out">
          <ProblemSection />
        </SectionReveal>
        <SectionReveal variant="ease-in">
          <FocusSkillSection />
        </SectionReveal>
        <SectionReveal variant="ease-out">
          <BlueprintSection />
        </SectionReveal>
        <SectionReveal variant="fade-out">
          <CourseCurriculumSection />
        </SectionReveal>
        <SectionReveal variant="ease-in">
          <TestimonialsSection />
        </SectionReveal>
        <SectionReveal variant="ease-out">
          <PricingSection />
        </SectionReveal>
      </main>
      <SectionReveal variant="fade-out">
        <FooterSection />
      </SectionReveal>
    </div>
  );
}
