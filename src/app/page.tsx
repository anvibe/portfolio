import Hero from "@/components/Hero";
import ProjectGrid from "@/components/ProjectGrid";
import Studio from "@/components/Studio";
import Footer from "@/components/Footer";
import ScrollCharacter from "@/components/ScrollCharacter";

export default function Home() {
  return (
    <>
      <ScrollCharacter />
      <main className="flex-1">
        <Hero />
        <ProjectGrid />
        <Studio />
      </main>
      <Footer />
    </>
  );
}
