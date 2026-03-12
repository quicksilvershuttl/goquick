import Hero from "@/components/Hero";
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Kansas City To Kansas City Airport - Quicksilver Airport car and Shuttle',
  description: 'Quicksilver Airport Shuttle and airport car offer airport shuttle and car service from Kansas city to and from Kansas City Airport.',
};

export default function KansasCityLocation() {
  return (
    <>
      <Hero 
        title="Kansas City Airport Shuttle and Airport Car Service" 
        subtitle="Quicksilver Shuttle Service from Kansas City to KCI or from KCI to Kansas City"
        ctaText="Book A Reservation"
        ctaLink="/reservation/"
      />
      
      <section className="py-16 bg-white text-gray-800">
        <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-3xl font-bold mb-6 text-blue-900 border-b-2 border-yellow-500 pb-2 inline-block">Your Reliable Airport Shuttle and Car Service in Kansas City, MO</h2>
            <div className="text-lg leading-relaxed space-y-6">
                <p>
                  Traveling to or from Kansas City International Airport (MCI) has never been easier. At Quicksilver Airport Shuttle and Car Service, we specialize in providing reliable, affordable, and comfortable airport transportation. Whether you need a shuttle or private car service, we ensure you reach your destination on time, every time.
                </p>
                <p>
                  Here at Quicksilver we provide the best Airport shuttle service from Kansas City airport to Kansas City or from Kansas City to Kansas City international airport. We dedicated our teams to ensure we provide the best and most suitable shuttle services for our customers at the best prices available.
                </p>
            </div>
            
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-gray-50 p-6 rounded border border-gray-100 shadow-sm">
                    <h3 className="text-xl font-bold mb-3 text-blue-800">Easy to Use</h3>
                    <p className="text-gray-600">Our seamless booking process makes reserving your ride quick and effortless.</p>
                </div>
                <div className="bg-gray-50 p-6 rounded border border-gray-100 shadow-sm">
                    <h3 className="text-xl font-bold mb-3 text-blue-800">Budget and Occasion</h3>
                    <p className="text-gray-600">Fares starting at $45 for private rides, perfect for any budget or occasion.</p>
                </div>
                <div className="bg-gray-50 p-6 rounded border border-gray-100 shadow-sm">
                    <h3 className="text-xl font-bold mb-3 text-blue-800">Safe and Reliable</h3>
                    <p className="text-gray-600">Experienced drivers dedicated to your safety and timely arrivals.</p>
                </div>
                <div className="bg-gray-50 p-6 rounded border border-gray-100 shadow-sm">
                    <h3 className="text-xl font-bold mb-3 text-blue-800">Luxury and Clean</h3>
                    <p className="text-gray-600">Luxury and clean cars, all of our cars come equipped with modern features.</p>
                </div>
            </div>

            <div className="mt-12 text-center p-8 bg-blue-50 rounded-lg">
                <h3 className="text-2xl font-bold text-blue-900 mb-4">Confirm your booking with us now</h3>
                <p className="mb-6 text-gray-700">and avail the best services in Kansas City!</p>
                <div className="flex justify-center flex-wrap gap-4">
                     <a href="/reservation/" className="bg-yellow-500 text-blue-900 px-8 py-3 rounded font-bold hover:bg-yellow-400 transition inline-block">Book Now</a>
                     <a href="/contact/" className="bg-white border-2 border-blue-900 text-blue-900 px-8 py-3 rounded font-bold hover:bg-blue-900 hover:text-white transition inline-block">Contact Us</a>
                </div>
            </div>
        </div>
      </section>
    </>
  );
}
