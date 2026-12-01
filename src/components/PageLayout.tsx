import Breadcrumbs from "./Breadcrumbs";
import Footer from "./Footer";
import Navbar from "./Navbar";

export default function PageLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="pt-20">
        <Breadcrumbs />
        {children}
      </main>
      <Footer />
    </div>
  );
}
