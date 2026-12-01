import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Building2, ChevronRight } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import PageLayout from "@/components/PageLayout";
import CapabilityGrid from "@/components/CapabilityGrid";
import HomeSection from "@/components/home/HomeSection";
import { assetClasses, heroSubtitle } from "@/components/home/home-content";
import { companyPositioning, productStatusDisclaimer } from "@/content/company-positioning";
import { pageSeo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  component: IndexPage,
  head: () => pageSeo("RWAHub — Real Assets. Digital Ownership.", heroSubtitle),
});

function IndexPage() {
  return (
    <PageLayout>
      {/* Hero */}
      <section className="bg-white">
        <div className="page-frame grid items-center gap-10 py-12 lg:grid-cols-2 lg:gap-16 lg:py-20">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
            <p className="text-lg text-foreground">— RWAHub · Assetora</p>
            <h1 className="mt-3 font-display text-[clamp(2rem,2.8vw,3.4rem)] font-bold leading-[1.25] text-foreground">
              Real Assets.
              <br />
              <span className="text-primary">Digital Ownership.</span>
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-foreground">{heroSubtitle}</p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                to="/platform/overview"
                className="inline-flex h-14 items-center justify-center gap-2 rounded-lg bg-primary px-8 text-lg font-medium text-primary-foreground hover:bg-[#c44c06]"
              >
                Explore Platform <ArrowRight size={18} />
              </Link>
              <Link to="/company/about" className="inline-flex h-14 items-center text-lg text-foreground hover:text-primary">
                Learn about RWAHub
              </Link>
            </div>
          </motion.div>
          <video
            className="h-56 w-full rounded-2xl object-cover sm:h-72 lg:h-[28rem]"
            autoPlay
            muted
            loop
            playsInline
            poster={heroBg}
            aria-label="Assets flowing across a digital network"
          >
            <source src="/assets-flow.mp4" type="video/mp4" />
          </video>
        </div>
      </section>

      {/* Company overview */}
      <HomeSection
        id="overview"
        tag="Company"
        title="Blockchain infrastructure for"
        highlight="regulated asset markets"
        description={companyPositioning}
        variant="panel"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-12 gap-8 items-start"
        >
          <div className="lg:col-span-7 rounded-2xl border border-border bg-card p-8 md:p-10">
            <div className="flex items-center gap-3 mb-6">
              <Building2 className="h-5 w-5 text-primary" aria-hidden />
              <span className="text-lg font-medium text-foreground">Overview</span>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              RWAHub builds Assetora, the platform for verifying, issuing, and administering digital interests
              in real-world assets. Sponsors, distributors, and technology partners use the same asset record
              from intake through marketplace access.
            </p>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              The company is based in Miami, Florida. Assetora Market is available as a catalog preview.
              Investment and secondary trading are planned.
            </p>
          </div>
          <div className="lg:col-span-5 grid gap-4">
            <div className="rounded-xl border border-border bg-card/80 p-6">
              <p className="text-base uppercase tracking-wider text-muted-foreground mb-2">Assetora Market</p>
              <p className="text-lg text-foreground leading-relaxed">
                The marketplace preview is operational. Listings are demonstration assets, and investment is not available.
              </p>
            </div>
            <div className="rounded-xl border border-primary/20 bg-primary/5 p-6">
              <p className="text-base uppercase tracking-wider text-primary mb-2">Assetora Exchange</p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Secondary trading, settlement, and investor accounts are planned and are not offered in this release.
              </p>
            </div>
          </div>
        </motion.div>
      </HomeSection>

      {/* Platform capabilities */}
      <HomeSection
        id="capabilities"
        tag="Platform"
        title="Capabilities and"
        highlight="delivery status"
        description={productStatusDisclaimer}
      >
        <CapabilityGrid showDisclaimer={false} />
      </HomeSection>

      {/* Supported asset classes */}
      <HomeSection
        id="asset-classes"
        tag="Markets"
        title="Supported"
        highlight="asset classes"
        description="Asset categories supported in the Assetora catalog. A category on this page is not an open offering."
        variant="muted"
      >
        <div className="grid sm:grid-cols-2 gap-5">
          {assetClasses.map((item, i) => (
            <motion.article
              key={item.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-xl border border-border bg-card p-6"
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                  <item.icon size={22} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground">{item.name}</h3>
                  <p className="mt-2 text-lg text-muted-foreground leading-relaxed">{item.description}</p>
                  <p className="mt-3 text-base text-muted-foreground/90 border-t border-border pt-3">{item.note}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
        <div className="mt-8">
          <Link
            to="/platform/marketplace"
            className="inline-flex items-center gap-2 text-lg font-semibold text-primary hover:underline underline-offset-4"
          >
            View the Assetora Market preview <ChevronRight size={16} />
          </Link>
        </div>
      </HomeSection>

      <HomeSection
        id="documentation"
        tag="Documentation"
        title="Platform"
        highlight="documentation"
        description="Architecture, the tokenization lifecycle, security, and the product roadmap are documented separately from this overview."
        variant="muted"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link to="/resources/whitepaper" className="text-lg font-semibold text-primary hover:underline">
            Assetora Whitepaper V1.0
          </Link>
          <Link to="/technology/technical-architecture" className="text-lg font-semibold text-primary hover:underline">
            Technical architecture
          </Link>
          <Link to="/platform/tokenization" className="text-lg font-semibold text-primary hover:underline">
            Tokenization lifecycle
          </Link>
          <Link to="/resources/roadmap" className="text-lg font-semibold text-primary hover:underline">
            Product roadmap
          </Link>
        </div>
      </HomeSection>

      {/* Contact */}
      <section className="flex min-h-[28rem] w-full flex-col items-center justify-center bg-primary px-6 py-20 text-center text-white">
        <h2 className="font-display text-[clamp(2rem,2.8vw,3.4rem)] font-bold leading-[1.3]">Contact RWAHub</h2>
        <Link
          to="/company/contact"
          className="mt-12 inline-flex h-16 items-center rounded-xl bg-white px-8 text-2xl font-bold text-foreground"
        >
          Contact us
        </Link>
      </section>
    </PageLayout>
  );
}