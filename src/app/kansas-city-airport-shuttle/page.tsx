import Hero from "@/components/Hero";
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Kansas City Airport Shuttle | Quicksilver',
  description: 'The easiest way to get to and from KCI Airport.',
};

export default function KansasCityAirportShuttle() {
  return (
    <>
      <Hero 
        title="Kansas City Airport Shuttle" 
        subtitle="Your direct connection to KCI (MCI)"
      />
      <section className="py-16 bg-white text-gray-800">
        <div className="container mx-auto px-4 max-w-4xl text-center">
             <h2 className="text-3xl font-bold mb-4 text-blue-900">Stress-Free Airport Shuttles</h2>
             <p className="mb-8">Avoid the hassle of airport parking and navigating traffic. Our dedicated airport shuttles are spacious, cost-effective, and always on schedule.</p>
             <a href="/reservation/" className="bg-blue-600 text-white px-8 py-3 rounded font-bold hover:bg-blue-700 transition">Reserve Your Shuttle Seat</a>
        </div>
      </section>
    </>
  );
}
