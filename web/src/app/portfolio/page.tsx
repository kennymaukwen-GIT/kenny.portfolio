import { Logo, SideNav, Social } from "@/components/Chrome";
import PortfolioView from "@/components/PortfolioView";

export const metadata = {
  title: "Portfolio — Kenny Hsieh",
};

export default function PortfolioPage() {
  return (
    <main>
      <Logo />
      <SideNav />
      <Social />
      <PortfolioView />
    </main>
  );
}
