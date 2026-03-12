import Hero from "@/components/Hero";
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Airport Shuttle Services | Quicksilver',
  description: 'Find airport shuttle locations and details.',
};

export default function AirportShuttleIndex() {
  return (
    <>
      <Hero 
        title="Airport Shuttle Services" 
        subtitle="Serving KCI and Beyond"
      />
      <section className="py-16 bg-white text-gray-800">
        <div className="container mx-auto px-4 max-w-4xl text-center">
             <h2 className="text-3xl font-bold mb-4 text-blue-900">Select Your Location</h2>
             <p className="mb-8">We offer dedicated routes to and from Kansas City International Airport to dozens of locations across Missouri and Kansas.</p>
             <a href="/service-areas/" className="bg-yellow-500 text-blue-900 px-8 py-3 rounded font-bold hover:bg-yellow-400 transition inline-block">View All Service Areas</a>
        </div>
      </section>
    </>
  );
}
