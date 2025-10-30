import { ReactNode } from "react";

import { Footer } from "./Footer";
import { Header } from "./Header";
import { SEOHead } from "./SEOHead";

type LayoutProps = {
  children: ReactNode;
};

// Layout centralizes the shared chrome (meta tags, navigation, footer).
export const Layout = ({ children }: LayoutProps) => {
  return (
    <>
      <SEOHead />
      <Header />
      <main className="pt-28 lg:pt-32">{children}</main>
      <Footer />
    </>
  );
};
