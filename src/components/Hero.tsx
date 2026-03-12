import Link from 'next/link';

interface HeroProps {
  title: string;
  subtitle?: string;
  ctaText?: string;
  ctaLink?: string;
  backgroundImage?: string;
}

export default function Hero({ title, subtitle, ctaText = "Book A Reservation", ctaLink = "/reservation/", backgroundImage }: HeroProps) {
  return (
    <section 
        className="relative bg-blue-900 text-white min-h-[400px] md:min-h-[500px] flex items-center justify-center text-center px-4"
        style={backgroundImage ? { backgroundImage: `url(${backgroundImage})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}}
    >
        {/* Overlay */}
        <div className="absolute inset-0 bg-blue-900/70 z-0"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto py-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 drop-shadow-md">{title}</h1>
            {subtitle && <p className="text-xl md:text-2xl mb-10 drop-shadow-md">{subtitle}</p>}
            <Link href={ctaLink} className="inline-block bg-yellow-500 text-blue-900 font-bold px-8 py-4 rounded-md hover:bg-yellow-400 transition text-lg shadow-lg">
                {ctaText}
            </Link>
        </div>
    </section>
  );
}
