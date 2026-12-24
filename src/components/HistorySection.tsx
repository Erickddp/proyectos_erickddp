import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { historyRegistry } from '@/content/history.registry';

export function HistorySection() {
    return (
        <section id="historial" aria-labelledby="historial-titulo" className="max-w-6xl mx-auto w-full mt-24 scroll-mt-12">
            <h2 id="historial-titulo" className="text-3xl md:text-4xl font-black text-[var(--text)] mb-3 tracking-tight">
                Historial
            </h2>
            <p className="text-[var(--muted)] mb-8 max-w-2xl">
                Proyectos que ya no están en línea. Aquí queda qué hacían, cómo los construí y qué los reemplazó.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {historyRegistry.map((item) => (
                    <Link
                        key={item.slug}
                        href={`/historial/${item.slug}`}
                        className="group flex flex-col sm:flex-row bg-[var(--card)] backdrop-blur-md border border-[var(--border)] rounded-xl overflow-hidden hover:border-[var(--accent)]/30 transition-colors"
                    >
                        <div className="relative h-40 sm:h-auto sm:w-48 shrink-0">
                            <Image
                                src={item.gallery[0].image}
                                alt={item.gallery[0].alt}
                                fill
                                sizes="(min-width: 640px) 192px, 100vw"
                                className={`object-cover ${item.slug === "descarga-xml" ? "" : "object-left-top"}`}
                            />
                        </div>
                        <div className="p-5 flex-1">
                            <p className="text-xs text-[var(--muted)] mb-1">{item.period}</p>
                            <h3 className="text-lg font-bold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
                                {item.title}
                            </h3>
                            <p className="text-sm text-[var(--muted)] mt-1 mb-4">{item.subtitle}</p>
                            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent)]">
                                Ver cómo era <ArrowRight size={14} />
                            </span>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}
