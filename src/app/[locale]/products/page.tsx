/** Products now come from @/data/products to keep page and sitemap in sync. */
import { Link } from "@/i18n/navigation";
import { products } from "@/data/products";

export default function ProductsPage() {


  return (
    <main className="overflow-x-hidden w-full max-w-full relative z-10">
      <section className="min-h-[40vh] flex items-center border-b border-white/5">
        <div className="max-w-[1400px] mx-auto px-6 pt-32 pb-16 w-full">
          <div className="section-tag mb-4">PRODUCT CATALOG</div>
          <h1 className="text-[clamp(2rem,5vw,3.5rem)] font-bold mb-4">Greenhouse <span className="text-[#F59E0B]">Automation</span> Components</h1>
          <p className="text-[#81C784] max-w-[600px]">Industrial-grade motors, fabrics, controllers, and drive assemblies for commercial greenhouse projects worldwide.</p>
        </div>
      </section>
      <section className="py-16">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {products.map((p) => (
              <div key={p.name} className="glass-card group !p-0 overflow-hidden">
                <div className="relative h-52 overflow-hidden">
                  <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F2415]" />
                  <span className="absolute top-3 right-3 text-[8px] bg-[#F59E0B]/20 text-[#F59E0B] px-2 py-1 rounded-full border border-[#F59E0B]/30">{p.tag}</span>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-sm mb-1 group-hover:text-[#F59E0B] transition-colors">{p.name}</h3>
                  <p className="text-xs text-[#81C784]/70 mb-4">{p.desc}</p>
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {p.feat.map((f) => (
                      <div key={f.l} className="bg-white/5 rounded-lg p-2">
                        <div className="text-[8px] text-[#4A7C59] uppercase">{f.l}</div>
                        <div className="text-[10px] font-bold text-white">{f.v}</div>
                      </div>
                    ))}
                  </div>
                  <Link href="/contact" className="btn-glass btn-primary text-[10px] w-full justify-center py-2 text-center block">REQUEST QUOTE</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
