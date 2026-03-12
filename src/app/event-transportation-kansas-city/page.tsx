import Hero from "@/components/Hero";
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Event Transportation Kansas City | Quicksilver',
  description: 'Group and event transportation solutions in Kansas City.',
};

export default function EventTransportationKansasCity() {
  return (
    <>
      <Hero 
        title="Event Transportation in Kansas City" 
        subtitle="Weddings, Corporate Events, and Group Travel"
      />
      <section className="py-16 bg-white text-gray-800">
        <div className="container mx-auto px-4 max-w-4xl text-center">
             <h2 className="text-3xl font-bold mb-4 text-blue-900">Logistics for Any Event</h2>
             <p className="mb-8">Ensure your guests arrive safely and simultaneously. We offer custom transportation packages for weddings, large corporate gatherings, and sporting events.</p>
             <a href="/contact/" className="bg-yellow-500 text-blue-900 px-8 py-3 rounded font-bold hover:bg-yellow-400 transition inline-block">Consult Our Event Team</a>
        </div>
      </section>
    </>
  );
}
