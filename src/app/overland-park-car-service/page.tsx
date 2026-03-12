import Hero from "@/components/Hero";
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Overland Park Car Service | Quicksilver',
  description: 'Private car service for Overland Park to KCI and surrounding areas.',
};

export default function OverlandParkCarService() {
  return (
    <>
      <Hero 
        title="Overland Park Car Service" 
        subtitle="Prompt, Professional Transportation in Overland Park"
      />
      <section className="py-16 bg-white text-gray-800">
        <div className="container mx-auto px-4 max-w-4xl text-center">
             <h2 className="text-3xl font-bold mb-4 text-blue-900">Your Local Overland Park Partner</h2>
             <p className="mb-8">Based locally, Quicksilver provides Overland Park residents and businesses with exceptional point-to-point and airport car service options.</p>
             <a href="/reservation/" className="bg-blue-600 text-white px-8 py-3 rounded font-bold hover:bg-blue-700 transition">Get Started</a>
        </div>
      </section>
    </>
  );
}
