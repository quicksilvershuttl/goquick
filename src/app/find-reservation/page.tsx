import Hero from "@/components/Hero";
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Find Reservation | Quicksilver Airport Shuttle',
  description: 'Locate your existing reservation details.',
};

export default function FindReservation() {
  return (
    <>
      <Hero 
        title="Find Reservation" 
        subtitle="Look up your booking details"
      />
      
      <section className="py-16 bg-white text-gray-800">
        <div className="container mx-auto px-4 max-w-md text-center">
             <div className="bg-gray-50 border p-8 rounded-lg">
                <h3 className="text-xl font-bold mb-4">Enter Reference Number</h3>
                <input type="text" placeholder="e.g. QS-12345" className="w-full border p-3 rounded mb-4" />
                <button type="button" className="w-full bg-yellow-500 text-blue-900 font-bold py-3 rounded hover:bg-yellow-400">Search Itinerary</button>
            </div>
        </div>
      </section>
    </>
  );
}
