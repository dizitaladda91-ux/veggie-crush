"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Menu,
  X,
  ShoppingBag,
  Leaf,
  LogIn,
  UserPlus,
  UserRound,
  LogOut,
  ShieldCheck,
} from "lucide-react";
import { useAuth } from "@/components/auth/auth-context";
import { useCart } from "@/components/cart/cart-provider";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/#our-bestsellers" },
  { label: "Why Us", href: "/#who-we-are" },
  { label: "How We Make", href: "/#manufacturing-process" },
  { label: "Reviews", href: "/#what-our-consumer-says" },
  { label: "Offers", href: "/#current-offers" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, openAuthModal, logout } = useAuth();
  const { itemCount, openCart } = useCart();

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 20);
    }
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const firstName = user?.name ? user.name.trim().split(/\s+/)[0] : "Account";

  return (
    <header
      className={`sticky top-0 z-40 w-full ${
        scrolled
          ? "bg-white shadow-md py-1.5 border-b border-brand-green/10"
          : "bg-white py-2 sm:py-2.5 border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
        {/* Logo Left - Prominent & Large */}
        <Link href="/" className="flex items-center gap-2 group py-1 shrink-0">
          <div className="relative h-16 w-44 sm:h-20 sm:w-60 md:h-24 md:w-68">
            <Image
              src="/images/logo.png"
              alt="Pure VeggieCrush Logo - Nature, Nothing Else"
              fill
              priority
              sizes="(max-width: 640px) 180px, (max-width: 768px) 240px, 280px"
              className="object-contain object-left"
            />
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-heading font-semibold text-brand-ink hover:text-[#1B5E14] flex items-center gap-1 py-1 transition-colors whitespace-nowrap"
            >
              <span>{link.label}</span>
            </Link>
          ))}
        </nav>

        {/* Desktop Actions: Login, Create Account, Cart */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          {user ? (
            <>
              <Link
                href={user.role === "ADMIN" ? "/admin" : "/account"}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-heading font-bold text-[#1B5E14] bg-[#F0F7EE] border border-[#1B5E14]/20 hover:bg-[#1B5E14] hover:text-white transition-colors"
                title="My Account"
              >
                {user.role === "ADMIN" ? <ShieldCheck size={15} /> : <UserRound size={15} />}
                <span>{firstName}</span>
              </Link>
              <button
                type="button"
                onClick={logout}
                aria-label="Logout"
                title="Sign out"
                className="p-2 rounded-full border border-[#E5E7EB] text-[#6B7280] hover:text-[#B00D0D] hover:border-[#B00D0D]/30 hover:bg-[#FFF1F0] transition-colors"
              >
                <LogOut size={15} />
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => openAuthModal("login")}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-heading font-bold text-[#1B5E14] bg-white border border-[#1B5E14]/30 hover:bg-[#1B5E14] hover:text-white transition-colors"
              >
                <LogIn size={14} />
                <span>Login</span>
              </button>
              <button
                type="button"
                onClick={() => openAuthModal("register")}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-heading font-bold text-[#B85D00] bg-[#FFF5E6] border border-[#F7941D]/40 hover:bg-[#F7941D] hover:text-white transition-colors"
              >
                <UserPlus size={14} />
                <span>Create Account</span>
              </button>
            </>
          )}

          {/* Cart Button */}
          <button
            type="button"
            onClick={openCart}
            aria-label="Open shopping cart"
            className="relative inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-heading font-bold text-white bg-[#B00D0D] hover:bg-[#1B5E14] shadow-sm transition-colors"
          >
            <ShoppingBag size={14} />
            <span>Cart</span>
            {itemCount > 0 && (
              <span className="ml-0.5 px-1.5 py-0.5 rounded-full text-[10px] font-black bg-[#F7941D] text-white leading-none">
                {itemCount}
              </span>
            )}
          </button>
        </div>

        {/* Mobile Actions: Account Icon, Cart Icon, Hamburger */}
        <div className="flex md:hidden items-center gap-1.5">
          {user ? (
            <Link
              href={user.role === "ADMIN" ? "/admin" : "/account"}
              aria-label="My Account"
              className="p-2 rounded-full bg-[#F0F7EE] text-[#1B5E14] border border-[#1B5E14]/20"
            >
              <UserRound size={18} />
            </Link>
          ) : (
            <>
              <button
                type="button"
                onClick={() => openAuthModal("login")}
                aria-label="Login"
                title="Login"
                className="p-2 rounded-full bg-white text-[#1B5E14] border border-[#1B5E14]/30"
              >
                <LogIn size={18} />
              </button>
              <button
                type="button"
                onClick={() => openAuthModal("register")}
                aria-label="Create Account"
                title="Create Account"
                className="p-2 rounded-full bg-[#FFF5E6] text-[#B85D00] border border-[#F7941D]/40"
              >
                <UserPlus size={18} />
              </button>
            </>
          )}

          <button
            type="button"
            onClick={openCart}
            aria-label="Open Cart"
            className="relative p-2 rounded-full text-white bg-[#B00D0D]"
          >
            <ShoppingBag size={18} />
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-black bg-[#F7941D] text-white grid place-items-center">
                {itemCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-lg text-[#1B5E14] hover:bg-[#FFFBF2]"
            aria-label="Toggle Navigation Menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-brand-green/10 px-6 py-5 shadow-xl">
          <div className="flex flex-col space-y-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-base font-heading font-bold text-brand-ink hover:text-[#1B5E14] py-2 border-b border-gray-100 flex items-center justify-between"
              >
                <span>{link.label}</span>
                <Leaf size={14} className="text-[#2E8B1F] opacity-60" />
              </Link>
            ))}

            {/* Account Actions in Mobile Drawer */}
            <div className="pt-2 grid grid-cols-2 gap-2.5">
              {user ? (
                <>
                  <Link
                    href={user.role === "ADMIN" ? "/admin" : "/account"}
                    onClick={() => setIsOpen(false)}
                    className="py-2.5 px-3 rounded-xl text-xs font-heading font-bold text-[#1B5E14] bg-[#F0F7EE] border border-[#1B5E14]/20 flex items-center justify-center gap-1.5"
                  >
                    <UserRound size={15} />
                    <span>My Account</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      logout();
                    }}
                    className="py-2.5 px-3 rounded-xl text-xs font-heading font-bold text-[#B00D0D] bg-[#FFF1F0] border border-[#B00D0D]/25 flex items-center justify-center gap-1.5"
                  >
                    <LogOut size={15} />
                    <span>Logout</span>
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      openAuthModal("login");
                    }}
                    className="py-2.5 px-3 rounded-xl text-xs font-heading font-bold text-[#1B5E14] bg-white border border-[#1B5E14]/30 flex items-center justify-center gap-1.5"
                  >
                    <LogIn size={15} />
                    <span>Login</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      openAuthModal("register");
                    }}
                    className="py-2.5 px-3 rounded-xl text-xs font-heading font-bold text-[#B85D00] bg-[#FFF5E6] border border-[#F7941D]/40 flex items-center justify-center gap-1.5"
                  >
                    <UserPlus size={15} />
                    <span>Create Account</span>
                  </button>
                </>
              )}
            </div>

            <div className="pt-1">
              <Link
                href="/#our-bestsellers"
                onClick={() => setIsOpen(false)}
                className="w-full py-3 rounded-xl text-sm font-heading font-bold text-white bg-[#B00D0D] hover:bg-[#1B5E14] flex items-center justify-center gap-2 shadow-md"
              >
                <ShoppingBag size={16} />
                <span>Order Pure Crushes Now</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
