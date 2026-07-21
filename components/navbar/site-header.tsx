"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { company } from "@/data/company";
import { leftNavLinks, rightNavLinks } from "@/data/navigation";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { FullscreenSearch } from "@/components/navbar/fullscreen-search";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { itemCount } = useCart();
  const { wishlist } = useWishlist();

  const transparent = isHome && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const navLinkClass = (href: string) =>
    cn(
      "relative inline-flex h-11 items-center text-[13px] font-medium tracking-wide transition-colors",
      transparent
        ? "text-white/90 hover:text-white"
        : "text-foreground/80 hover:text-primary",
      pathname === href && (transparent ? "text-white" : "text-primary")
    );

  return (
    <>
      <header
        className={cn(
          "z-50 transition-all duration-500",
          isHome ? "fixed inset-x-0 top-0" : "sticky top-0",
          scrolled || !isHome
            ? "bg-background/95 shadow-sm backdrop-blur-xl border-b border-border/60"
            : isHome
              ? "bg-transparent"
              : "bg-background/95 backdrop-blur-xl border-b border-border/60"
        )}
      >
        <Container>
          <div className="relative flex h-16 items-center lg:h-[72px]">
            {/* Mobile menu toggle */}
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                "h-10 w-10 shrink-0 lg:hidden",
                transparent && "text-white hover:bg-white/10 hover:text-white"
              )}
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>

            {/* Left nav — desktop */}
            <nav className="hidden flex-1 lg:block">
              <ul className="flex items-center gap-8">
                {leftNavLinks.map((link) => (
                  <li key={link.href + link.label}>
                    <Link href={link.href} className={navLinkClass(link.href)}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Centered logo */}
            <Link
              href="/"
              className="absolute left-1/2 flex -translate-x-1/2 items-center"
            >
              <Image
                src="/logo/logo.svg"
                alt={company.name}
                width={260}
                height={44}
                priority
                className={cn(
                  "h-8 w-auto sm:h-9 lg:h-10 transition-all duration-300",
                  transparent && "brightness-0 invert"
                )}
              />
            </Link>

            {/* Right nav + icons — desktop */}
            <div className="ml-auto flex items-center gap-1 sm:gap-2">
              <nav className="hidden lg:block">
                <ul className="flex items-center gap-8">
                  {rightNavLinks.map((link) => (
                    <li key={link.href + link.label}>
                      <Link href={link.href} className={navLinkClass(link.href)}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="ml-2 flex items-center gap-0.5 sm:ml-4 sm:gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  className={cn(
                    "h-9 w-9",
                    transparent && "text-white hover:bg-white/10 hover:text-white"
                  )}
                  onClick={() => setSearchOpen(true)}
                  aria-label="Search"
                >
                  <Search className="h-[18px] w-[18px]" />
                </Button>

                <Button
                  variant="ghost"
                  size="icon"
                  asChild
                  className={cn(
                    "relative h-9 w-9",
                    transparent && "text-white hover:bg-white/10 hover:text-white"
                  )}
                >
                  <Link href="/wishlist" aria-label="Wishlist">
                    <Heart className="h-[18px] w-[18px]" />
                    {wishlist.length > 0 && (
                      <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-white">
                        {wishlist.length}
                      </span>
                    )}
                  </Link>
                </Button>

                <Button
                  variant="ghost"
                  size="icon"
                  asChild
                  className={cn(
                    "hidden h-9 w-9 sm:inline-flex",
                    transparent && "text-white hover:bg-white/10 hover:text-white"
                  )}
                >
                  <Link href="/profile" aria-label="Account">
                    <User className="h-[18px] w-[18px]" />
                  </Link>
                </Button>

                <Button
                  variant="ghost"
                  size="icon"
                  asChild
                  className={cn(
                    "relative h-9 w-9",
                    transparent && "text-white hover:bg-white/10 hover:text-white"
                  )}
                >
                  <Link href="/cart" aria-label="Cart">
                    <ShoppingBag className="h-[18px] w-[18px]" />
                    {itemCount > 0 && (
                      <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
                        {itemCount}
                      </span>
                    )}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </Container>

        {/* Mobile drawer */}
        {mobileOpen && (
          <div className="border-t border-border bg-background/98 backdrop-blur-xl lg:hidden">
            <Container className="py-4">
              <ul className="space-y-0.5">
                {[...leftNavLinks, ...rightNavLinks].map((link) => (
                  <li key={link.href + link.label}>
                    <Link
                      href={link.href}
                      className="block rounded-lg px-3 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted hover:text-primary"
                      onClick={() => setMobileOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </Container>
          </div>
        )}
      </header>

      <FullscreenSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
