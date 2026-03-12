import Hero from "@/components/Hero";
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Schedule Service | Quicksilver Airport Shuttle',
  description: 'Schedule a recurring airport car service.',
};

export default function ScheduleService() {
  return (
    <>
      <Hero 
        title="Schedule Service" 
        subtitle="Plan ahead for your airport transportation"
      />
      
      <section className="py-16 bg-white text-gray-800">
        <div className="container mx-auto px-4 max-w-4xl text-center">
             <h2 className="text-3xl font-bold mb-4 text-blue-900">Advance Scheduling</h2>
             <p className="mb-8">Frequent flyer? Lock in your airport transportation schedule with our specialized calendar service. By scheduling in advance, we guarantee your vehicle, your driver, and your rate.</p>
             <a href="/reservation/" className="bg-blue-600 text-white px-8 py-3 rounded font-bold hover:bg-blue-700 transition">Schedule Now</a>
        </div>
      </section>
    </>
  );
}
