import Hero from "@/components/Hero";
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Hourly Car Service Kansas City | Quicksilver',
  description: 'Book a driver by the hour in Kansas City.',
};

export default function HourlyCarServiceKansasCity() {
  return (
    <>
      <Hero 
        title="Hourly Car Service in Kansas City" 
        subtitle="Reserve a Vehicle and Driver By the Hour"
      />
      <section className="py-16 bg-white text-gray-800">
        <div className="container mx-auto px-4 max-w-4xl text-center">
             <h2 className="text-3xl font-bold mb-4 text-blue-900">Flexible Hourly Rates</h2>
             <p className="mb-8">Need to make multiple stops? Traveling between meetings? Our hourly car service offers ultimate flexibility and convenience. Your driver waits for you, ensuring seamless transitions between destinations.</p>
             <a href="/contact/" className="bg-yellow-500 text-blue-900 px-8 py-3 rounded font-bold hover:bg-yellow-400 transition inline-block">Request Hourly Quote</a>
        </div>
      </section>
    </>
  );
}
