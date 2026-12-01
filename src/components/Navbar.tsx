import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { isNavGroupActive, primaryNav, type NavGroup } from "@/lib/site-navigation";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDesktop, setOpenDesktop] = useState<string | null>(null);
  const location = useLocation();
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDesktop(null);
  }, [location.pathname]);

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDesktop(null);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenDesktop(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <nav aria-label="Primary" className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-border" ref={navRef}>
      <div className="page-frame">
        <div className="flex items-center h-20 gap-8">
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <img src="/logo.png" alt="" className="h-8 w-8" />
            <span className="font-display font-semibold text-lg text-foreground tracking-tight">
              RWA <span className="text-primary">Hub</span>
            </span>
          </Link>

          <div className="hidden xl:flex items-center gap-2 flex-1">
            {primaryNav.map((group) => (
              <NavDropdown
                key={group.label}
                group={group}
                open={openDesktop === group.label}
                active={isNavGroupActive(location.pathname, group)}
                onOpen={() => setOpenDesktop(group.label)}
                onClose={() => setOpenDesktop(null)}
              />
            ))}
          </div>

          <div className="hidden md:flex items-center gap-2 shrink-0">
            <Link
              to="/platform/overview"
              className="inline-flex items-center text-lg font-medium text-primary hover:underline"
            >
              Explore Platform
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="xl:hidden p-2 text-foreground"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            id="mobile-navigation"
            className="xl:hidden bg-card border-t border-border overflow-hidden max-h-[80vh] overflow-y-auto"
          >
            <div className="px-4 py-4 space-y-6">
              {primaryNav.map((group) => (
                <MobileNavGroup key={group.label} group={group} pathname={location.pathname} />
              ))}
              <Link
                to="/platform/overview"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center px-4 py-2.5 rounded-lg bg-gradient-primary text-primary-foreground text-sm font-semibold"
              >
                Explore Platform
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </nav>
  );
}

function NavDropdown({
  group,
  open,
  active,
  onOpen,
  onClose,
}: {
  group: NavGroup;
  open: boolean;
  active: boolean;
  onOpen: () => void;
  onClose: () => void;
}) {
  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => (open ? onClose() : onOpen())}
        className={`relative inline-flex items-center gap-1 px-2 py-2 text-lg transition-colors ${
          active ? "text-primary font-semibold" : "text-foreground hover:text-primary"
        }`}
        aria-expanded={open}
        aria-haspopup="true"
      >
        {group.label}
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 top-full pt-2 min-w-[15rem] z-50"
          >
            <motion.div className="rounded-xl border border-border bg-card shadow-xl shadow-black/30 py-2">
              {group.links.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="block px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                >
                  {link.label}
                </Link>
              ))}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function MobileNavGroup({ group, pathname }: { group: NavGroup; pathname: string }) {
  const [expanded, setExpanded] = useState(isNavGroupActive(pathname, group));
  return (
    <motion.div>
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="flex w-full items-center justify-between text-sm font-semibold text-foreground"
      >
        {group.label}
        <ChevronDown className={`h-4 w-4 transition-transform ${expanded ? "rotate-180" : ""}`} />
      </button>
      {expanded ? (
        <div className="mt-2 space-y-1 pl-2 border-l border-border">
          {group.links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`block px-3 py-2 rounded-md text-sm ${
                pathname === link.to ? "text-primary bg-secondary" : "text-muted-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      ) : null}
    </motion.div>
  );
}