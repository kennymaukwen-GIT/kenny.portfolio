import { Logo, SideNav, Social } from "@/components/Chrome";
import HomeStage from "@/components/HomeStage";
import AboutSection from "@/components/AboutSection";

export default function Home() {
  return (
    <main>
      <Logo />
      <SideNav />
      <Social />
      <HomeStage />
      <AboutSection />
    </main>
  );
}
