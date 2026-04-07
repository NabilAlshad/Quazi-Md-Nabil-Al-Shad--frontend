import dynamic from "next/dynamic";
import { Navbar } from "../shared/components/layout";
import { HeroBanner } from "../features/hero";

/* ─────────────────────────────────────────────────────────────────────
   Lazy-loaded + code-split feature sections
   · Navbar & HeroBanner — eager (critical above-the-fold)
   · All other sections  — separate JS chunks via dynamic()
───────────────────────────────────────────────────────────────────── */
const ProblemSection = dynamic(
  () => import("../features/problem/ProblemSection").then((m) => ({ default: m.ProblemSection })),
  { ssr: true }
);

const FocusSkillSection = dynamic(
  () => import("../features/focus-skill/FocusSkillSection").then((m) => ({ default: m.FocusSkillSection })),
  { ssr: true }
);

const BlueprintSection = dynamic(
  () => import("../features/blueprint/BlueprintSection").then((m) => ({ default: m.BlueprintSection })),
  { ssr: true }
);

const CourseCurriculumSection = dynamic(
  () => import("../features/course-curriculum/CourseCurriculumSection").then((m) => ({ default: m.CourseCurriculumSection })),
  { ssr: true }
);

const TestimonialsSection = dynamic(
  () => import("../features/testimonials/TestimonialsSection").then((m) => ({ default: m.TestimonialsSection })),
  { ssr: true }
);

const PricingSection = dynamic(
  () => import("../features/pricing/PricingSection").then((m) => ({ default: m.PricingSection })),
  { ssr: true }
);

const FooterSection = dynamic(
  () => import("../features/footer/FooterSection").then((m) => ({ default: m.FooterSection })),
  { ssr: true }
);

export default function Home() {
  return (
    <div className="min-h-screen bg-black flex flex-col font-sans">
      <Navbar />
      <main className="flex-1 w-full relative">
        <HeroBanner />
        <ProblemSection />
        <FocusSkillSection />
        <BlueprintSection />
        <CourseCurriculumSection />
        <TestimonialsSection />
        <PricingSection />
      </main>
      <FooterSection />
    </div>
  );
}
