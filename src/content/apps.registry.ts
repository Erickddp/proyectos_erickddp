export type AppStatus = 'live' | 'soon' | 'docs';

export interface AppLink {
    open?: string;
    docs?: string;
    download?: string;
    repo?: string;
}

export interface AppPreview {
    image: string;
    alt: string;
}

export interface AppEntry {
    slug: string;
    title: string;
    subtitle: string;
    status: AppStatus;
    shortDescription: string;
    description: string;
    tags: string[];
    links: AppLink;
    preview: AppPreview;
    quickStart: string[];
    features: string[];
}

export const appsRegistry: AppEntry[] = [
    {
        slug: 'timbra',
        title: 'Timbra',
        subtitle: 'Factura CFDI 4.0 y cierra el mes sabiendo cuánto pagas',
        status: 'live',
        shortDescription: 'Revisa cada factura antes de timbrar y, con tus XML, arma el cierre del mes: lo que cobraste, lo que gastaste, ISR e IVA.',
        description: 'Plataforma de facturación CFDI 4.0 para negocios y despachos. Sin renta mensual por facturar: se pagan los timbres que se usan.',
        tags: ['CFDI', 'Fiscal', 'App Web', 'Contabilidad'],
        links: { open: 'https://factura.erickddp.com' },
        preview: { image: '/images/timbra.jpg', alt: 'Portada de Timbra' },
        quickStart: ['Prueba la demo sin registro', 'Sube tus XML', 'Factura y revisa tu cierre'],
        features: ['Factura CFDI 4.0', 'Complementos de pago', 'Nómina', 'Cierre mensual de ISR e IVA'],
    },
    {
        slug: 'inteligencia-mx',
        title: 'Inteligencia MX',
        subtitle: 'Leyes, cifras y reglas fiscales de México, con su fuente',
        status: 'live',
        shortDescription: 'Consulta pública de leyes mexicanas, cifras de ley por fecha y reglas de cálculo. Orientación técnica, no asesoría.',
        description: 'Base abierta de conocimiento fiscal y legal de México. Es la base de reglas que usa Timbra.',
        tags: ['Fiscal', 'Leyes', 'Datos abiertos'],
        links: {
            open: 'https://erickddp.github.io/inteligencia-mx/',
            repo: 'https://github.com/Erickddp/inteligencia-mx',
        },
        preview: { image: '/images/inteligencia-mx.jpg', alt: 'Buscador de Inteligencia MX' },
        quickStart: ['Busca un tema o una ley', 'Abre los artículos', 'Verifica en la fuente oficial'],
        features: ['Leyes por artículo', 'Cifras de ley por fecha', 'Reglas de cálculo'],
    },
    {
        slug: 'vecinos-rateros',
        title: 'Vecinos rateros',
        subtitle: 'Juego web multijugador',
        status: 'live',
        shortDescription: 'Métete a la casa de tus amigos y róbales lo más sagrado. Aunque estén dormidos.',
        description: 'Juego multijugador en el navegador: entras a las casas de tus vecinos, conectados o no, y les robas su objeto sagrado.',
        tags: ['Juego', 'Multijugador', 'App Web'],
        links: { open: 'https://juego-production-ccd9b83b.up.railway.app' },
        preview: { image: '/images/vecinos-rateros.jpg', alt: 'Portada del juego Vecinos rateros' },
        quickStart: ['Abre el juego', 'Elige una casa', 'Róbate el objeto sagrado'],
        features: ['Multijugador', 'En el navegador'],
    },
    {
        slug: 'conthabil',
        title: 'ContHabil',
        subtitle: 'Una app para toda la contabilidad RESICO',
        status: 'soon',
        shortDescription: 'Esta aplicacione sta pensada para automatizar la contabilidad de las perosnas y empresas con el regimen de RESICO.',
        description: 'ContHabil simplifies accounting processes with AI-driven automation. Track expenses, generate reports, and manage payroll with ease, all from a single intuitive interface.',
        tags: ['Contabilidad', 'RESICO', 'Automatización', 'IA', 'Finanzas'],
        links: {},
        preview: {
            image: '/images/conthabil.png', // Placeholder
            alt: 'ContHabil Interface Preview',
        },
        quickStart: [
            'Connect your bank account',
            'Upload past invoices',
            'Generate your first report',
        ],
        features: [
            'Automated Bookkeeping',
            'Tax Preparation',
            'Expense Tracking',
            'Payroll Management',
            'Financial Insights',
        ],
    },
    {
        slug: 'templates-contracts',
        title: 'Plataformas Digitales (ISR & IVA)',
        subtitle: 'Guía fiscal para creadores, apps y servicios en línea',
        status: 'docs',
        shortDescription: 'Documento claro y práctico que explica cómo tributan los ingresos obtenidos por plataformas digitales (Uber, Didi, Airbnb, YouTube, TikTok, apps y servicios online), con ejemplos simples de retenciones, pagos definitivos y obligaciones ante el SAT.',
        description: 'A curated collection of legal contracts, business proposals, and project templates. standardized and vetted by professionals to ensure quality and compliance.',
        tags: ['Plataformas Digitales', 'Creadores', 'ISR - IVA'],
        links: {
            open: 'https://drive.google.com/file/d/17H7a9TwP9DWh6dlgweFWqukx5I2hdZZN/view?usp=sharing',
        },
        preview: {
            image: '/images/pd3.png',
            alt: 'Plataformas Digitales (ISR & IVA)',
        },
        quickStart: [
            'Search for a template',
            'Download or edit online',
            'Export to PDF/Word',
        ],
        features: [
            'Legal Contracts',
            'Business Proposals',
            'Project Charters',
            'Invoice Templates',
            'NDA Forms',
        ],
    },

];
