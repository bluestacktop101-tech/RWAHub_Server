import { Link } from "@tanstack/react-router";
import { Linkedin } from "lucide-react";
import { verifiedCorporate } from "@/config/verified-corporate";
import { primaryNav } from "@/lib/site-navigation";

const footerGroups = ["Platform", "Company", "Resources", "Legal"] as const;

export default function Footer() {
  const groups = footerGroups
    .map((label) => primaryNav.find((group) => group.label === label))
    .filter((group) => group != null);

  return (
    <footer className="w-full bg-[#f7f6f4] text-[#333]">
      <div className="page-frame py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5">
              <img src="/logo.png" alt="" className="h-8 w-8" />
              <span className="font-display text-lg font-semibold text-[#333]">{verifiedCorporate.brandName}</span>
            </Link>
            <p className="mt-4 max-w-sm text-lg leading-relaxed text-[#666]">
              Blockchain technology company. Assetora is the platform for real-world asset tokenization, marketplace
              access, and asset administration.
            </p>
            <a
              href={verifiedCorporate.linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-lg text-[#333] hover:text-primary"
            >
              <Linkedin size={16} aria-hidden />
              LinkedIn
            </a>
            <dl className="mt-6 space-y-2 text-lg">
              <div>
                <dt className="text-[#999]">Email</dt>
                <dd>
                  <a href={`mailto:${verifiedCorporate.contactEmail}`} className="hover:text-primary">
                    {verifiedCorporate.contactEmail}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[#999]">Phone</dt>
                <dd>
                  <a href="tel:+19084093770" className="hover:text-primary">
                    {verifiedCorporate.contactPhone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[#999]">Headquarters</dt>
                <dd>
                  {verifiedCorporate.headquartersCity}, {verifiedCorporate.headquartersRegion}
                </dd>
              </div>
            </dl>
          </div>

          {groups.map((group) => (
            <div key={group.label}>
              <h2 className="text-xl text-[#333]">{group.label}</h2>
              <ul className="mt-4 space-y-2">
                {group.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="text-lg text-[#666] hover:text-primary">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-black/10 pt-6 space-y-3 text-center">
          <p className="text-lg leading-relaxed text-[#666]">
            This website provides company and product information. It is not an offer to sell or a solicitation to buy
            any security or digital asset.
          </p>
          <p className="text-base text-[#333]">© {new Date().getFullYear()} RWAHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}