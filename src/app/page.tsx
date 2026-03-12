import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Airport Shuttle Service | Airport Car service | Quicksilver Airport car',
  description: "Quicksilver provides airport shuttle service and car Services in Kansas City metro. We offer Best customer service and offer lowest fare since 1982.",
};

const reviews = [
  {
    text: "The owner personifies honor and integrity. The company also gives a personal touch from their drivers. I would not hesitate to use them. Or recommend their services to anyone.",
    author: "Scott Daniel",
    rating: 5
  },
  {
    text: "Had the best driver, his name was Haarun! Do request him if you're booking a driver. Very professional, car has lots of leg space, which is good after a long flight. Very friendly and on time.",
    author: "Rick Carlton",
    rating: 5
  },
  {
    text: "I had a very good time with this service, they was on time, good service, polite and clean car. I will use them again, and tell my friends and family to use this service.",
    author: "Feng.",
    rating: 5
  },
];

const vehicleClasses = [
  { name: "Economy Class", desc: "Great value for money and everyday usage from point to point.", price: "From $45" },
  { name: "Saloon Class", desc: "Added luxuries for a more serious and corporate set of affairs.", price: "From $65" },
  { name: "Business Class", desc: "Premium comfort for the discerning executive traveler.", price: "From $85" },
];

const universityRates = [
  { name: "Baker University", price: "$135" },
  { name: "Barclay College", price: "$600" },
  { name: "Benedictine College", price: "$65" },
  { name: "Bethany College", price: "$260" },
];

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-blue-900 text-white py-24 px-4 text-center">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
            Quicksilver Airport Shuttle &amp; Car Service
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-blue-200 mb-4">
            Kansas City Airport Shuttle &amp; Airport Car Services
          </h2>
          <div className="mb-8">
            <p className="text-xl text-yellow-400 font-bold">For Booking</p>
            <a href="tel:913-262-0905" className="text-3xl font-black text-white hover:text-yellow-400 transition">913-262-0905</a>
          </div>
          <a href="/reservation/" className="inline-block bg-yellow-500 text-blue-900 px-10 py-5 rounded-lg font-bold text-xl hover:bg-yellow-400 transition shadow-xl">
            Book A Reservation
          </a>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl font-bold text-center mb-4 text-blue-900">Welcome to Quicksilver Airport Shuttle</h2>
          <h3 className="text-xl text-center text-gray-600 mb-10">Kansas City Airport Shuttle and Airport Car service</h3>
          <div className="text-lg text-gray-700 leading-relaxed space-y-4 max-w-3xl mx-auto text-center">
            <p>
              Quicksilver Airport Shuttle offers premium dedicated airport car service and airport shuttle service, 24/7 to MCI (KCI) airport, Wheeler Executive Airport, major venues such as Arrowhead, Kauffman Stadium, Cricket Amphitheater, Museums, Sprint Center and many others. Since 1982.
            </p>
            <p>
              We also service colleges and universities as a preferred transportation provider to Kansas University (KU), Kansas State University (KSU), Pittsburg State, Washburn University, and many other schools.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-14">
            {[
              { icon: "💰", title: "The Lowest Rates", desc: "Lowest rates to and from Kansas airport from any destination." },
              { icon: "📍", title: "Point to Point", desc: "Private car service tailored to your exact route." },
              { icon: "⚡", title: "Quick Reservation", desc: "Enjoy 24/7 pick-up and return service to and from KCI." },
              { icon: "🚗", title: "Drop-Off Locations", desc: "Serving Kansas City, Missouri, Overland Park and beyond." },
            ].map((f, idx) => (
              <div key={idx} className="text-center p-6 bg-gray-50 rounded-xl border border-gray-100 hover:shadow-md transition">
                <div className="text-4xl mb-3">{f.icon}</div>
                <h3 className="font-bold text-blue-900 mb-2">{f.title}</h3>
                <p className="text-gray-600 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Everything Goes According to Your Plan */}
      <section className="py-16 bg-blue-900 text-white text-center px-4">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold mb-2">Quicksilver Airport Shuttle Makes Sure</h2>
          <h3 className="text-2xl text-yellow-400 font-bold mb-8">Everything Goes According to Your Plan</h3>
          <div className="flex justify-center flex-wrap gap-4">
            <a href="https://www.flykci.com/" target="_blank" rel="noopener noreferrer" className="bg-white text-blue-900 px-6 py-3 rounded font-bold hover:bg-blue-50 transition">Kansas City Airport</a>
            <a href="/contact/" className="bg-yellow-500 text-blue-900 px-6 py-3 rounded font-bold hover:bg-yellow-400 transition">Contact Us</a>
          </div>
        </div>
      </section>

      {/* Vehicle Classes */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl font-bold text-center mb-4 text-blue-900">Book Vehicles of Your Choice for Kansas City Airport</h2>
          <p className="text-center text-gray-600 mb-12">A car for every budget and occasion</p>
          <div className="grid md:grid-cols-3 gap-8">
            {vehicleClasses.map((v, idx) => (
              <div key={idx} className="bg-white rounded-xl p-8 shadow-md border border-gray-100 text-center hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-blue-900 mb-3">{v.name}</h3>
                <p className="text-gray-600 mb-4">{v.desc}</p>
                <p className="text-2xl font-black text-yellow-500 mb-6">{v.price}</p>
                <a href="/reservation/" className="bg-blue-900 text-white px-8 py-3 rounded font-bold hover:bg-blue-800 transition inline-block">Book Now</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Easy Booking */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <h2 className="text-3xl font-bold mb-6 text-blue-900">Easy to Book Airport Shuttle and Airport Car Service</h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-8">
            Quicksilver airport shuttle booking procedure is easy and user-friendly. Our website and booking system are easily navigable. You can book airport shuttle or airport car service with us from anywhere and everywhere you want to, with 24/7 availability.
          </p>
          <a href="/contact/" className="bg-yellow-500 text-blue-900 px-8 py-3 rounded font-bold hover:bg-yellow-400 transition inline-block">Contact Us</a>
        </div>
      </section>

      {/* University Rates Sample */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl font-bold text-center mb-4 text-blue-900">University Shuttle Rates</h2>
          <p className="text-center text-gray-600 mb-12">Fixed rates to campuses across Kansas and Missouri — <a href="/deals/" className="text-blue-600 font-semibold hover:underline">View All Deals</a></p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {universityRates.map((u, idx) => (
              <div key={idx} className="bg-white p-5 rounded-lg border border-gray-200 text-center shadow-sm">
                <h3 className="font-bold text-blue-900 text-sm mb-2">{u.name}</h3>
                <p className="text-2xl font-black text-yellow-500 mb-3">{u.price}</p>
                <a href="/reservation/" className="w-full bg-blue-900 text-white text-xs py-2 px-3 rounded hover:bg-blue-800 transition inline-block">Book now</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Traveling for Work */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4 text-blue-900">Traveling For Work?</h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                Work travel can be draining and stressful. But your work cannot wait. Quicksilver Airport Shuttle enables you to travel for work with style, comfort and safety, and that too, at competitive rates.
              </p>
              <ul className="space-y-4">
                {[
                  { title: "Easy to Book", desc: "Our booking procedure is easy and user-friendly. You can book without any additional fee or requirements." },
                  { title: "Book Your Ride Instantly", desc: "Set your reservation type, enter your details, book a vehicle and go! Travel has never been so instant yet convenient." },
                  { title: "Relaxed from Door to Door", desc: "Travel in a relaxed environment. Our superior quality features such as live ride tracking and weather navigation ensure a convenient transfer." },
                  { title: "Arriving at Your Destination", desc: "24/7 arrivals ensure that you are never late. Our drivers know the areas well enough to reach your destination securely and on time." },
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-yellow-500 font-bold mr-3 mt-1">✓</span>
                    <div>
                      <span className="font-bold text-gray-900">{item.title}:</span>{" "}
                      <span className="text-gray-600">{item.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: "💰", label: "Fixed Price" },
                { icon: "🚫", label: "No Hidden Fees" },
                { icon: "🚘", label: "Luxury Cars" },
                { icon: "😊", label: "Full Satisfaction" },
                { icon: "🗺️", label: "Nationwide Ride" },
                { icon: "🚭", label: "No-Smoking & Clean" },
              ].map((b, idx) => (
                <div key={idx} className="bg-blue-50 p-4 rounded-lg text-center border border-blue-100">
                  <div className="text-2xl mb-2">{b.icon}</div>
                  <div className="font-semibold text-blue-900 text-sm">{b.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* A Car for Every Budget */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl font-bold text-center mb-4 text-blue-900">A Car for Every Budget and Occasion</h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto text-center mb-8">
            Quicksilver Airport Shuttle is a hassle-free and convenient transfer solution to and from Kansas City Airport that enables you to travel in style at competitive rates. Whether you are on a business trip or traveling to meet your loved ones, alone or with a whole party, we have a whole range of comfortable and luxurious cars to suit your everyday needs.
          </p>
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-8">
            With us, all you need to do is book a ride, sit back and relax, enjoy our free Wi-Fi service, take advantage of our in-car phone chargers and more — and you will reach your destination, not only in luxury and style but within your financial range.
          </p>
          <div className="text-center">
            <a href="/contact/" className="bg-blue-900 text-white px-10 py-4 rounded-lg font-bold text-lg hover:bg-blue-800 transition inline-block">Contact Us Today</a>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl font-bold text-center mb-12">What Our Customers Are Saying About Us…</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((r, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
                <div className="text-yellow-400 text-2xl mb-3">{"★".repeat(r.rating)}</div>
                <p className="text-blue-100 italic leading-relaxed mb-4">"{r.text}"</p>
                <p className="font-bold text-white">— {r.author}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <p className="text-blue-200 mb-4">Quicksilver Airport Shuttle Since 1982. Oldest Kansas City Airport Transportation service. Fares starting at $45.</p>
            <a href="/reservation/" className="bg-yellow-500 text-blue-900 px-10 py-4 rounded-lg font-bold text-lg hover:bg-yellow-400 transition inline-block">Book Your Ride Today</a>
          </div>
        </div>
      </section>
    </div>
  );
}
