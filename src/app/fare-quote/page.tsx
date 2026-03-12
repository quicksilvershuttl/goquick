import Hero from "@/components/Hero";
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Get a Fare Quote | Quicksilver Airport Shuttle',
  description: 'Request a fare estimate for your journey to or from the airport.',
};

export default function FareQuote() {
  return (
    <>
      <Hero 
        title="Instant Fare Quote" 
        subtitle="Transparent Pricing. No Surprises."
      />
      
      <section className="py-16 bg-white text-gray-800">
        <div className="container mx-auto px-4 max-w-4xl text-center">
            <h2 className="text-3xl font-bold mb-6 text-blue-900">How much does it cost?</h2>
            <p className="text-lg text-gray-700 mb-8">
                Fares start at $45 for private rides within the Kansas City area. For a precise estimate based on your exact pick-up location, drop-off, and vehicle requirements, please contact our dispatch team or begin a mock reservation.
            </p>
            <div className="flex justify-center space-x-4">
                 <a href="/reservation/" className="bg-blue-600 text-white px-8 py-3 rounded font-bold hover:bg-blue-700 transition inline-block">Calculate via Booking</a>
            </div>
        </div>
      </section>
    </>
  );
}
