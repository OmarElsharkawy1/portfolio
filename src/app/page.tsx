import Hero from "@/components/Hero";
import ProjectsSection from "@/components/ProjectsSection";

export default function Home() {
  return (
    <main>
      <Hero />
      <ProjectsSection />
      <footer className="py-12 text-center text-sm text-neutral-500">
        &copy; {new Date().getFullYear()} Omar El Sharkawy
      </footer>
    </main>
  );
}
