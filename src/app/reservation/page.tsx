import Hero from "@/components/Hero";
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Make a Reservation | Quicksilver Airport Shuttle',
  description: 'Book your airport car service or shuttle online with Quicksilver.',
};

export default function Reservation() {
  return (
    <>
      <Hero 
        title="Book A Reservation" 
        subtitle="Fast, Secure, and Guaranteed Transportation"
      />
      
      <section className="py-16 bg-white text-gray-800">
        <div className="container mx-auto px-4 max-w-4xl">
            <div className="bg-gray-50 p-8 rounded-lg border border-gray-200 text-center shadow-md">
                <h2 className="text-3xl font-bold mb-4 text-blue-900">Online Booking Portal</h2>
                <p className="text-gray-600 mb-8">
                    To make an immediate reservation or check availability, please use our integrated booking system below.
                </p>
                
                {/* Placeholder for the booking widget */}
                <div className="bg-blue-100 border-2 border-dashed border-blue-300 rounded p-12 text-blue-800">
                    <p className="font-bold text-xl mb-2">Booking System Integration</p>
                    <p>Contact us at <strong>913-262-0905</strong> to book immediately.</p>
                </div>
            </div>
        </div>
      </section>
    </>
  );
}
