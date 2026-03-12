import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us - Quick Silver Airport Shuttle',
  description: "Whether you are traveling alone or with a group we've a service plan to fit your needs. We offer Kansas City airport shuttle as Personal Ride.",
};

const testimonials = [
  {
    text: "The owner personifies honor and integrity. The company also gives a personal touch from their drivers. I would not hesitate to use them. Or recommend their services to anyone.",
    author: "Scott Daniel"
  },
  {
    text: "Had the best driver, his name was Haarun! Do request him if you're booking a driver. Very professional, car has lots of leg space, which is good after a long flight. Very friendly and on time.",
    author: "Rick Carlton"
  },
  {
    text: "I had a very good time with this service, they was on time, good service, polite and clean car. I will use them again, and tell my friends and family to use this service.",
    author: "Feng."
  },
];

export default function About() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <div className="bg-blue-900 text-white py-20 text-center px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
        <p className="text-blue-200 text-xl max-w-2xl mx-auto">Kansas City's oldest and most trusted airport transportation service since 1982</p>
      </div>

      {/* Who We Are */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-blue-900">Who We Are</h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Whether you are traveling alone or with a group, we have the vehicle and service plan to fit your needs. Quicksilver Airport Shuttle is Kansas City's premier airport shuttle and car service, offering transportation since 1982.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                We provide Shared-Ride Private Van, Private Sedan, Local Personal Drivers, Private SUV, Taxi Cab, Stretched Limousine, and more — serving KCI Airport and destinations across the metro area.
              </p>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-center"><span className="text-yellow-500 font-bold mr-2">✓</span> Operating since 1982 — Kansas City's oldest!</li>
                <li className="flex items-center"><span className="text-yellow-500 font-bold mr-2">✓</span> 24/7 availability, 365 days a year</li>
                <li className="flex items-center"><span className="text-yellow-500 font-bold mr-2">✓</span> Fares starting at just $45</li>
                <li className="flex items-center"><span className="text-yellow-500 font-bold mr-2">✓</span> Professional, licensed, and background-checked drivers</li>
                <li className="flex items-center"><span className="text-yellow-500 font-bold mr-2">✓</span> Modern, clean, and comfortable vehicles</li>
              </ul>
            </div>
            <div className="bg-blue-50 rounded-xl p-8 text-center border border-blue-100">
              <div className="text-6xl font-black text-blue-900 mb-2">1982</div>
              <p className="text-blue-700 text-lg font-semibold mb-4">Year Founded</p>
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <div className="text-3xl font-bold text-yellow-500">40+</div>
                  <div className="text-sm text-gray-600 mt-1">Years of Service</div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <div className="text-3xl font-bold text-yellow-500">$45</div>
                  <div className="text-sm text-gray-600 mt-1">Starting Fare</div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <div className="text-3xl font-bold text-yellow-500">24/7</div>
                  <div className="text-sm text-gray-600 mt-1">Availability</div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <div className="text-3xl font-bold text-yellow-500">MCI</div>
                  <div className="text-sm text-gray-600 mt-1">Primary Airport</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl font-bold text-center mb-12 text-blue-900">What Our Customers Are Saying</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                <p className="text-gray-600 italic leading-relaxed mb-6">"{t.text}"</p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-blue-900 rounded-full flex items-center justify-center text-white font-bold mr-3">
                    {t.author.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{t.author}</div>
                    <div className="text-yellow-500 text-sm">★★★★★</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-900 text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Ready to Experience the Quicksilver Difference?</h2>
          <p className="text-blue-200 mb-8 text-lg max-w-xl mx-auto">Book your next airport ride with Kansas City's most trusted transportation provider.</p>
          <a href="/reservation/" className="bg-yellow-500 text-blue-900 px-10 py-4 rounded-lg font-bold text-lg hover:bg-yellow-400 transition shadow-lg inline-block">
            Book A Reservation
          </a>
        </div>
      </section>
    </div>
  );
}
