import Hero from "@/components/Hero";
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Kansas City Airport Transportation | Quicksilver',
  description: 'Reliable Kansas City Airport transportation options.',
};

export default function KansasCityAirportTransportation() {
  return (
    <>
      <Hero 
        title="Kansas City Airport Transportation" 
        subtitle="Getting you to MCI on time, every time."
      />
      <section className="py-16 bg-white text-gray-800">
        <div className="container mx-auto px-4 max-w-4xl text-center">
             <h2 className="text-3xl font-bold mb-4 text-blue-900">The #1 Transportation Choice</h2>
             <p className="mb-8">Rely on the company that Kansas City has trusted since 1982. Complete door-to-door transportation for individuals and large groups.</p>
             <a href="/reservation/" className="bg-blue-600 text-white px-8 py-3 rounded font-bold hover:bg-blue-700 transition">Book Transportation</a>
        </div>
      </section>
    </>
  );
}
