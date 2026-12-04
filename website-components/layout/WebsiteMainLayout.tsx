import React, { ReactNode } from "react";
import Header from "@/website-components/Header";
import Footer from "@/website-components/Footer";

function WebsiteMainLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <main id="main" className="container pt-28 max-w-6xl">
        {children}
      </main>
      <footer className="container max-w-6xl">
        <Footer />
      </footer>
    </>
  );
}

export default WebsiteMainLayout;
