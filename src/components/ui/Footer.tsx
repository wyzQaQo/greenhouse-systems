"use client";
import Link from "next/link";
import { companyInfo, navLinks } from "@/data/navigation";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#0A1A0F] relative z-10">
      <div className="max-w-[1400px] mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F59E0B] to-[#4CAF50] flex items-center justify-center">
                <span className="text-white font-bold text-sm">V</span>
              </div>
              <div>
                <div className="text-white font-bold text-sm">
                  {companyInfo.shortName}
                </div>
                <div className="text-[#7FA88C] text-xs">Automation</div>
              </div>
            </div>
            <p className="text-sm text-[#81C784] leading-relaxed mb-4">
              {companyInfo.tagline}. CE &amp; UL certified motors for global
              greenhouse projects.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-[#E8F5E9] uppercase tracking-[0.08em] mb-4">
              Navigation
            </h4>
            <div className="space-y-2">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="block text-sm text-[#81C784] hover:text-[#F59E0B] transition-colors duration-200"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-[#E8F5E9] uppercase tracking-[0.08em] mb-4">
              Contact
            </h4>
            <div className="space-y-2 text-sm text-[#81C784]">
              <p>T: {companyInfo.phone}</p>
              <p>E: {companyInfo.email}</p>
              <p className="mt-2">{companyInfo.address}</p>
            </div>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-[#E8F5E9] uppercase tracking-[0.08em] mb-4">
              Certifications
            </h4>
            <div className="space-y-1 text-sm text-[#81C784]">
              <p>CE Certified</p>
              <p>UL Listed Motors</p>
              <p>ISO 9001:2015</p>
              <p>IP65 Waterproof</p>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-[#7FA88C]">
            &copy; {new Date().getFullYear()} {companyInfo.name}. All rights
            reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="/privacy"
              className="text-sm text-[#7FA88C] hover:text-[#81C784] transition-colors duration-200"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="text-sm text-[#7FA88C] hover:text-[#81C784] transition-colors duration-200"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
