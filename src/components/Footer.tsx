"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, Check } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/catalog";

function InstagramIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="currentColor">
      <path d="M16 3.094c4.206 0 4.7.019 6.363.094 1.538.069 2.369.325 2.925.544.738.287 1.262.625 1.813 1.175s.894 1.075 1.175 1.813c.212.556.475 1.387.544 2.925.075 1.662.094 2.156.094 6.363s-.019 4.7-.094 6.363c-.069 1.538-.325 2.369-.544 2.925-.288.738-.625 1.262-1.175 1.813s-1.075.894-1.813 1.175c-.556.212-1.387.475-2.925.544-1.663.075-2.156.094-6.363.094s-4.7-.019-6.363-.094c-1.537-.069-2.369-.325-2.925-.544-.737-.288-1.263-.625-1.813-1.175s-.894-1.075-1.175-1.813c-.212-.556-.475-1.387-.544-2.925-.075-1.663-.094-2.156-.094-6.363s.019-4.7.094-6.363c.069-1.537.325-2.369.544-2.925.287-.737.625-1.263 1.175-1.813s1.075-.894 1.813-1.175c.556-.212 1.388-.475 2.925-.544 1.662-.081 2.156-.094 6.363-.094zm0-2.838c-4.275 0-4.813.019-6.494.094-1.675.075-2.819.344-3.819.731-1.037.4-1.913.944-2.788 1.819S1.486 4.656 1.08 5.688c-.387 1-.656 2.144-.731 3.825-.075 1.675-.094 2.213-.094 6.488s.019 4.813.094 6.494c.075 1.675.344 2.819.731 3.825.4 1.038.944 1.913 1.819 2.788s1.756 1.413 2.788 1.819c1 .387 2.144.656 3.825.731s2.213.094 6.494.094 4.813-.019 6.494-.094c1.675-.075 2.819-.344 3.825-.731 1.038-.4 1.913-.944 2.788-1.819s1.413-1.756 1.819-2.788c.387-1 .656-2.144.731-3.825s.094-2.212.094-6.494-.019-4.813-.094-6.494c-.075-1.675-.344-2.819-.731-3.825-.4-1.038-.944-1.913-1.819-2.788s-1.756-1.413-2.788-1.819c-1-.387-2.144-.656-3.825-.731C20.812.275 20.275.256 16 .256z" />
      <path d="M16 7.912a8.088 8.088 0 0 0 0 16.175c4.463 0 8.087-3.625 8.087-8.088s-3.625-8.088-8.088-8.088zm0 13.338a5.25 5.25 0 1 1 0-10.5 5.25 5.25 0 1 1 0 10.5zM26.294 7.594a1.887 1.887 0 1 1-3.774.002 1.887 1.887 0 0 1 3.774-.003z" />
    </svg>
  );
}

function FacebookIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="currentColor">
      <path d="M18.56 31.36V17.28h4.48l.64-5.12h-5.12v-3.2c0-1.28.64-2.56 2.56-2.56h2.56V1.28H19.2c-3.84 0-7.04 2.56-7.04 7.04v3.84H7.68v5.12h4.48v14.08h6.4z" />
    </svg>
  );
}

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-black text-white pt-14 pb-20 sm:pb-24">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Column 1 (20% -> ~2-3 cols): Stacked Monogram Logo */}
          <div className="lg:col-span-3 flex flex-col items-start">
            <Link href="/" className="inline-flex flex-col items-center">
              <div className="relative w-14 h-14 mb-2">
                <Image
                  src="/brand/01_Logomark_Master/lujain-symbol-white.svg"
                  alt="Lujain Dubai"
                  fill
                  className="object-contain"
                />
              </div>
              <span className="text-[12px] tracking-[0.42em] uppercase text-white pl-[0.42em]">
                LUJAIN
              </span>
              <span className="text-[9px] tracking-[0.3em] uppercase text-white/60 mt-1">
                DUBAI · AJMAN
              </span>
            </Link>
          </div>

          {/* Column 2 (20% -> 2 cols): Primary Store Links */}
          <div className="lg:col-span-2">
            <ul className="space-y-2.5 text-[14px] font-normal text-white/90">
              <li>
                <Link href="/" className="hover:text-white/60 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/?collection=Lujain%20Classics"
                  className="hover:text-white/60 transition-colors"
                >
                  Lujain Classics
                </Link>
              </li>
              <li>
                <Link
                  href="/?collection=Jalabiyas"
                  className="hover:text-white/60 transition-colors"
                >
                  Jalabiyas
                </Link>
              </li>
              <li>
                <Link
                  href="/?collection=Moroccan%20Kaftans"
                  className="hover:text-white/60 transition-colors"
                >
                  Moroccan Kaftans
                </Link>
              </li>
              <li>
                <Link
                  href="/?collection=Couture"
                  className="hover:text-white/60 transition-colors"
                >
                  Bespoke Atelier
                </Link>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl(
                    "Hello Lujain Dubai, I would like to book an Ajman / Dubai fitting consultation."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white/60 transition-colors"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 (25% -> 3 cols): Policies & Heritage */}
          <div className="lg:col-span-3">
            <ul className="space-y-2.5 text-[14px] font-normal text-white/90">
              <li>
                <Link
                  href="/?collection=72%20Hours%20Dispatch"
                  className="hover:text-white/60 transition-colors"
                >
                  72 Hours Dispatch
                </Link>
              </li>
              <li>
                <Link
                  href="/?collection=Wedding%20Edit"
                  className="hover:text-white/60 transition-colors"
                >
                  Wedding Edit
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="hover:text-white/60 transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="hover:text-white/60 transition-colors"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="hover:text-white/60 transition-colors"
                >
                  Shipping and Returns
                </Link>
              </li>
              <li>
                <a
                  href="mailto:orders@lujaindubai.com"
                  className="hover:text-white/60 transition-colors"
                >
                  orders@lujaindubai.com
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 (35% -> 4 cols): Sign Up and Save Newsletter */}
          <div className="lg:col-span-4">
            <h3 className="text-[12px] uppercase tracking-[0.2em] font-medium text-white mb-4">
              SIGN UP AND SAVE
            </h3>
            <p className="text-[14px] text-white/90 mb-5">
              Subscribe to get special offers &amp; private collection previews
            </p>

            <form onSubmit={handleSubscribe} className="max-w-[340px]">
              <div className="flex items-center border-b border-white pb-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder="Enter your email"
                  aria-label="Enter your email"
                  className="w-full bg-transparent text-[14px] text-white placeholder:text-white/80 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="text-white hover:opacity-70 transition-opacity pl-2 cursor-pointer"
                >
                  {subscribed ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    <Mail className="w-5 h-5 stroke-[1.5]" />
                  )}
                </button>
              </div>
              {subscribed && (
                <p className="text-[12px] text-[#C5A059] mt-2">
                  Thank you — you are on the Lujain Dubai private list.
                </p>
              )}
            </form>

            <div className="flex items-center gap-4 mt-6">
              <a
                href="https://instagram.com/lujaindubai"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Lujain Dubai on Instagram"
                className="text-white hover:opacity-70 transition-opacity"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
              <a
                href={buildWhatsAppUrl(
                  "Hello Lujain Dubai, I would like to follow or inquire about new arrivals."
                )}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Lujain Dubai on Facebook"
                className="text-white hover:opacity-70 transition-opacity"
              >
                <FacebookIcon className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-white/60">
          <span>© 2026 LUJAIN DUBAI (لجين دبي). All rights reserved.</span>
          <span>Based in Ajman &amp; Dubai, UAE · Worldwide Express Courier</span>
        </div>
      </div>
    </footer>
  );
}
