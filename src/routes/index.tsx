import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Building2,
  ChevronRight,
  Network,
  Shield,
  Users,
} from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import PageLayout from "@/components/PageLayout";
import CapabilityGrid from "@/components/CapabilityGrid";
import ProductStatusBadge from "@/components/ProductStatusBadge";
import HomeSection from "@/components/home/HomeSection";
import AssetTokenizationLifecycle from "@/components/lifecycle/AssetTokenizationLifecycle";
import {
  assetClasses,
  audienceSolutions,
  blockchainLayers,
  companyInsights,
  heroSubtitle,
  securityItems,
} from "@/components/home/home-content";
import { companyPositioning, productStatusDisclaimer } from "@/content/company-positioning";
import { pageSeo } from "@/lib/seo";
import { milestoneStatusLabels, roadmapPhases } from "@/data/product-roadmap";

export const Route = createFileRoute("/")({
  component: IndexPage,
  head: () => pageSeo("RWA Hub — Real Assets. Digital Ownership.", heroSubtitle),
});

function IndexPage() {
  return (
    <PageLayout>
      {/* Hero */}
      <section className="bg-white">
        <div className="page-frame grid items-center gap-10 py-12 lg:grid-cols-2 lg:gap-16 lg:py-20">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
            <p className="text-lg text-foreground">— RWA Hub · Real-world asset infrastructure</p>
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
                Learn About RWA Hub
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
              RWA Hub develops software for tokenization, marketplace access, and asset administration. We
              work with sponsors, distributors, and technology partners to bring real-world instruments into
              structured digital workflows—without overstating current product availability.
            </p>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Headquarters: Miami, Florida. Engineering-led delivery with transparent capability status on all
              public materials.
            </p>
          </div>
          <div className="lg:col-span-5 grid gap-4">
            <div className="rounded-xl border border-border bg-card/80 p-6">
              <p className="text-base uppercase tracking-wider text-muted-foreground mb-2">Delivery model</p>
              <p className="text-lg text-foreground leading-relaxed">
                Operational, in development, and planned labels are used consistently across the site.
              </p>
            </div>
            <div className="rounded-xl border border-primary/20 bg-primary/5 p-6">
              <p className="text-base uppercase tracking-wider text-primary mb-2">No marketed AUM</p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We do not publish assets under management, investor counts, or return figures without verified
                company records.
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
        description="Category frameworks in the catalog. Availability of investable offerings depends on issuer, jurisdiction, and product status."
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
            View marketplace catalog <ChevronRight size={16} />
          </Link>
        </div>
      </HomeSection>

      {/* Tokenization lifecycle */}
      <HomeSection
        id="lifecycle"
        tag="Lifecycle"
        title="Asset tokenization"
        highlight="lifecycle"
        description="Structured stages from submission through redemption. See the platform page for full detail."
      >
        <AssetTokenizationLifecycle />
        <Link
          to="/platform/tokenization"
          className="inline-flex items-center gap-2 mt-8 text-lg font-semibold text-primary hover:underline"
        >
          Full lifecycle documentation <ChevronRight size={16} />
        </Link>
      </HomeSection>

      {/* Blockchain infrastructure */}
      <HomeSection
        id="infrastructure"
        tag="Technology"
        title="Blockchain"
        highlight="infrastructure"
        description="Layered services from catalog APIs through planned settlement interfaces."
        variant="muted"
      >
        <div className="grid md:grid-cols-3 gap-5">
          {blockchainLayers.map((layer, i) => (
            <motion.div
              key={layer.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="rounded-xl border border-border bg-card p-6"
            >
              <div className="flex items-start justify-between gap-2 mb-3">
                <Network className="h-5 w-5 text-primary shrink-0" aria-hidden />
                <ProductStatusBadge status={layer.status} />
              </div>
              <h3 className="font-display font-semibold text-foreground">{layer.title}</h3>
              <p className="mt-2 text-lg text-muted-foreground leading-relaxed">{layer.description}</p>
            </motion.div>
          ))}
        </div>
        <Link
          to="/technology/blockchain-infrastructure"
          className="mt-8 inline-flex items-center gap-2 text-lg font-semibold text-primary hover:underline underline-offset-4"
        >
          System detail <ChevronRight size={16} />
        </Link>
      </HomeSection>

      {/* Security and compliance */}
      <HomeSection
        id="security"
        tag="Risk & compliance"
        title="Security and"
        highlight="compliance"
        description="Controls prioritized by production readiness. Items in development or planned are labeled accordingly."
      >
        <div className="grid sm:grid-cols-2 gap-5">
          {securityItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="flex gap-4 rounded-xl border border-border bg-card p-6"
            >
              <Shield className="h-5 w-5 text-primary shrink-0 mt-0.5" aria-hidden />
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <h3 className="font-display font-semibold text-foreground">{item.title}</h3>
                  <ProductStatusBadge status={item.status} />
                </div>
                <p className="text-lg text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </HomeSection>

      {/* Solutions */}
      <HomeSection
        id="solutions"
        tag="Solutions"
        title="For investors and"
        highlight="asset issuers"
        description="Distinct workflows for capital allocation and for sponsorship, issuance, and administration."
        variant="panel"
      >
        <div className="grid md:grid-cols-2 gap-6">
          {audienceSolutions.map((block, i) => (
            <motion.div
              key={block.audience}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-2xl border border-border bg-card p-8"
            >
              <div className="flex items-center gap-2 text-base font-semibold uppercase tracking-wider text-primary mb-4">
                <Users className="h-4 w-4" aria-hidden />
                {block.audience}
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground">{block.title}</h3>
              <ul className="mt-5 space-y-3">
                {block.points.map((point) => (
                  <li key={point} className="flex gap-2 text-lg text-muted-foreground leading-relaxed">
                    <span className="text-primary mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </HomeSection>

      {/* Milestones */}
      <HomeSection
        id="milestones"
        tag="Roadmap"
        title="Product development"
        highlight="milestones"
        description="Milestone summaries tied to documented platform scope—not revenue or growth metrics."
      >
        <div className="grid md:grid-cols-2 gap-4">
          {roadmapPhases.map((phase) => (
            <div key={phase.id} className="border border-border bg-card p-5">
              <h3 className="font-display text-base font-semibold text-foreground">{phase.title}</h3>
              <ul className="mt-3 space-y-2">
                {phase.milestones.map((milestone) => (
                  <li key={milestone.name} className="flex items-center justify-between gap-3 text-lg">
                    <span className="text-muted-foreground">{milestone.name}</span>
                    <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wide text-foreground">
                      {milestoneStatusLabels[milestone.status]}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Link
          to="/resources/roadmap"
          className="mt-6 inline-flex text-lg font-semibold text-primary hover:underline"
        >
          Roadmap evidence
        </Link>
      </HomeSection>

      {/* Insights */}
      <HomeSection
        id="insights"
        tag="Insights"
        title="Company"
        highlight="updates"
        description="Practical entry points to hiring, architecture, and corporate information—without fabricated news or performance data."
        variant="muted"
      >
        <div className="grid md:grid-cols-3 gap-5">
          {companyInsights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <Link
                to={item.href}
                className="group flex h-full flex-col rounded-xl border border-border bg-card p-6 hover:border-primary/40 transition-colors"
              >
                <BookOpen className="h-5 w-5 text-primary mb-4" aria-hidden />
                <h3 className="font-display font-semibold text-foreground group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2 text-lg text-muted-foreground leading-relaxed flex-1">{item.description}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-base font-semibold text-primary">
                  Read more <ChevronRight size={14} />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </HomeSection>

      {/* Contact & partnerships */}
      <section className="flex min-h-[28rem] w-full flex-col items-center justify-center bg-primary px-6 py-20 text-center text-white">
        <h2 className="font-display text-[clamp(2rem,2.8vw,3.4rem)] font-bold leading-[1.3]">Contact RWA Hub</h2>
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