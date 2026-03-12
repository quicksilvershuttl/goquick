import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Kansas City Airport Car Service | Quicksilver',
  description: 'Premium Kansas City Airport Car Service to and from MCI. Private sedans, SUVs and luxury vehicles with professional chauffeurs.',
};

export default function KansasCityAirportCarService() {
  return (
    <div className="bg-white">
      <div className="bg-blue-900 text-white py-20 text-center px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Kansas City Airport Car Service</h1>
        <p className="text-blue-200 text-xl max-w-2xl mx-auto">Private, reliable, and luxurious transportation to &amp; from KCI since 1982</p>
        <a href="/reservation/" className="mt-8 inline-block bg-yellow-500 text-blue-900 px-10 py-4 rounded-lg font-bold text-lg hover:bg-yellow-400 transition">Book A Car Now</a>
      </div>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl font-bold mb-6 text-blue-900">Premium Private Car Service</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Quicksilver Airport Shuttle's private car service is the premier choice for business and leisure travelers who demand comfort, reliability, and style. Operating since 1982, we are Kansas City's oldest and most trusted airport transportation company.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed mb-10">
            Whether you need a point-to-point transfer, hourly service, or a dedicated chauffeur for the day, our professionally maintained fleet of private sedans, SUVs, and vans is at your disposal.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {[
              { icon: "🚘", title: "Economy Class", desc: "Comfortable and affordable for everyday rides to and from Kansas City Airport." },
              { icon: "🚗", title: "Saloon Class", desc: "Premium sedans with extra comfort for business travelers and executives." },
              { icon: "🚙", title: "Business Class", desc: "Top-tier SUV and luxury vehicle options for the discerning traveler." },
              { icon: "✈️", title: "Flight Tracking", desc: "We track your flight so your driver is always on time, regardless of delays." },
              { icon: "🧳", title: "Luggage Assistance", desc: "Full curbside pickup and drop-off with luggage assistance included." },
              { icon: "💳", title: "Fixed Pricing", desc: "No surge pricing. Fixed, transparent fares starting at just $45 per ride." },
            ].map((item, idx) => (
              <div key={idx} className="flex items-start space-x-4 p-5 bg-gray-50 rounded-lg border border-gray-100">
                <div className="text-3xl">{item.icon}</div>
                <div>
                  <h3 className="font-bold text-blue-900 mb-1">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-blue-900 text-white rounded-xl p-10 text-center">
            <h3 className="text-2xl font-bold mb-4">Book Your Kansas City Airport Car</h3>
            <p className="text-blue-200 mb-6">Available 24/7. Call or reserve online in minutes.</p>
            <div className="flex justify-center flex-wrap gap-4">
              <a href="/reservation/" className="bg-yellow-500 text-blue-900 px-8 py-3 rounded font-bold hover:bg-yellow-400 transition">Reserve Online</a>
              <a href="tel:913-262-0905" className="bg-white text-blue-900 px-8 py-3 rounded font-bold hover:bg-blue-50 transition">📞 913-262-0905</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
