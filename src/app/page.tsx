import { Navbar } from "@/components/shared/Navbar";
import { Hero } from "@/components/landing/Hero";
import { PainPoints } from "@/components/landing/PainPoints";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Footer } from "@/components/landing/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Gradient starts from top, behind header + hero */}
      <div
        className="relative min-h-[95vh] pt-[5.5rem]"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(13, 148, 136, 0.12) 0%, transparent 55%), radial-gradient(ellipse 60% 40% at 80% 80%, rgba(13, 148, 136, 0.06) 0%, transparent 50%), var(--background)",
        }}
      >
        <Navbar showNavLinks />
        <main>
          <Hero />
        </main>
      </div>
      <PainPoints />
      <HowItWorks />
      <Footer />
    </div>
  );
}
