import Hero from "@/components/Hero";
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Around Town and Long Distance Transportation | Quicksilver',
  description: 'Local Kansas City transportation and long distance private shuttles.',
};

export default function AroundTownAndLongDistance() {
  return (
    <>
      <Hero 
        title="Around Town & Long Distance Transportation" 
        subtitle="Go the Distance with Quicksilver"
      />
      <section className="py-16 bg-white text-gray-800">
        <div className="container mx-auto px-4 max-w-4xl">
             <div className="grid md:grid-cols-2 gap-8">
                <div className="border border-gray-200 rounded-lg p-6 bg-gray-50">
                    <h2 className="text-2xl font-bold mb-4 text-blue-900">Around Town</h2>
                    <p>Whether you're heading to the Sprint Center, Arrowhead Stadium, or a night out in the Power & Light District, rely on us for safe point-to-point transit.</p>
                </div>
                <div className="border border-gray-200 rounded-lg p-6 bg-gray-50">
                    <h2 className="text-2xl font-bold mb-4 text-blue-900">Long Distance</h2>
                    <p>Traveling across the state or to neighboring cities? Our comfortable fleet makes long distance journeys relaxing and productive.</p>
                </div>
             </div>
             <div className="mt-8 text-center">
                <a href="/reservation/" className="bg-blue-600 text-white px-8 py-3 rounded font-bold hover:bg-blue-700 transition">Book A Ride</a>
             </div>
        </div>
      </section>
    </>
  );
}
