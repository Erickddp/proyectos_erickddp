import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ExternalLink, FileText } from 'lucide-react';
import { historyRegistry } from '@/content/history.registry';

interface PageProps {
    params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
    return historyRegistry.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const item = historyRegistry.find((i) => i.slug === slug);
    if (!item) return { title: 'No encontrado' };
    return { title: `${item.title} · Historial`, description: item.summary };
}

export default async function HistoryPage({ params }: PageProps) {
    const { slug } = await params;
    const item = historyRegistry.find((i) => i.slug === slug);
    if (!item) notFound();

    return (
        <article className="container mx-auto px-4 pt-16 pb-24 max-w-5xl">
            <Link
                href="/#historial"
                className="inline-flex items-center gap-2 text-[var(--muted)] hover:text-[var(--accent)] transition-colors text-sm font-medium mb-8"
            >
                <ArrowLeft size={16} /> Volver a proyectos
            </Link>

            <header className="mb-10">
                <p className="text-sm text-[var(--muted)] mb-2">{item.period} · {item.demo ? 'Archivado, con demo en línea' : 'Ya no está en línea'}</p>
                <h1 className="text-4xl md:text-5xl font-black text-[var(--text)] tracking-tight mb-3">{item.title}</h1>
                <p className="text-xl text-[var(--accent)] mb-5">{item.subtitle}</p>
                <p className="text-[var(--text)] leading-relaxed text-lg max-w-3xl">{item.summary}</p>
                {item.demo && (
                    <a href={item.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-6 mr-5 text-[var(--accent)] font-bold hover:underline">
                        Abrir la demo <ExternalLink size={16} />
                    </a>
                )}
                {item.successor && (
                    <a
                        href={item.successor.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 mt-6 px-5 py-3 rounded-lg bg-[var(--accent)] text-[var(--accent-fg)] font-bold hover:opacity-90 transition-opacity"
                    >
                        Hoy es {item.successor.title} <ExternalLink size={16} />
                    </a>
                )}
            </header>

            <div className={`grid gap-6 mb-12 ${item.gallery.length > 1 ? 'md:grid-cols-2' : ''}`}>
                {item.gallery.map((shot) => (
                    <figure key={shot.image} className="rounded-xl overflow-hidden border border-[var(--border)] bg-[var(--card)]">
                        <div className="relative aspect-[16/10]">
                            <Image src={shot.image} alt={shot.alt} fill sizes="(min-width: 768px) 60vw, 100vw" className="object-cover object-left-top" />
                        </div>
                        <figcaption className="px-4 py-3 text-sm text-[var(--muted)]">{shot.alt}</figcaption>
                    </figure>
                ))}
            </div>

            <div className="grid md:grid-cols-2 gap-10 mb-12">
                {item.sections.map((section) => (
                    <section key={section.title}>
                        <h2 className="text-xl font-bold text-[var(--text)] mb-4">{section.title}</h2>
                        <ul className="list-disc pl-5 space-y-2 text-[var(--text)] leading-relaxed marker:text-[var(--accent)]">
                            {section.items.map((line) => (
                                <li key={line}>{line}</li>
                            ))}
                        </ul>
                    </section>
                ))}
                <section>
                    <h2 className="text-xl font-bold text-[var(--text)] mb-4">Tecnología</h2>
                    <p className="text-[var(--text)] leading-relaxed">{item.stack.join(', ')}.</p>
                </section>
                <section>
                    <h2 className="text-xl font-bold text-[var(--text)] mb-4">Documentación original</h2>
                    <ul className="space-y-2">
                        {item.docs.map((doc) => (
                            <li key={doc.url}>
                                <a href={doc.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[var(--accent)] hover:underline">
                                    <FileText size={16} /> {doc.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </section>
            </div>
        </article>
    );
}
