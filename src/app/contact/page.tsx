import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us - Quicksilver Airport Shuttle - Airport Car Service',
  description: "If you have any queries about Quicksilver Airport Shuttle or Airport Car services. You can call us or contact us directly by visiting here.",
};

export default function Contact() {
  return (
    <div className="bg-white">
      {/* Page Header */}
      <div className="bg-blue-900 text-white py-16 text-center px-4">
        <h1 className="text-4xl md:text-5xl font-bold">Contact Us</h1>
        <p className="mt-4 text-blue-200 text-lg">You can contact us any way that is convenient for you. We are available 24/7 via Call or email.</p>
      </div>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-bold mb-8 text-blue-900">Reach Us</h2>
              <p className="text-gray-700 mb-8 text-lg">Special enquiry etc.? Please send us an email or call us. We will answer you as soon as we can.</p>

              <ul className="space-y-8">
                <li className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-900 rounded-full flex items-center justify-center text-white text-xl flex-shrink-0">📍</div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg mb-1">Our Offices</h4>
                    <p className="text-gray-600">8220 Travis Ave, Overland Park, Kansas 66204</p>
                    <p className="text-gray-600 mt-1">10001 E Bannister Rd, Kansas City, Missouri 64134</p>
                  </div>
                </li>
                <li className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-900 rounded-full flex items-center justify-center text-white text-xl flex-shrink-0">📞</div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg mb-1">Phone Numbers</h4>
                    <a href="tel:913-262-0905" className="block text-blue-600 hover:underline font-semibold text-lg">913-262-0905</a>
                    <a href="tel:800-888-8294" className="block text-blue-600 hover:underline font-semibold text-lg">1-800-888-8294</a>
                  </div>
                </li>
                <li className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-900 rounded-full flex items-center justify-center text-white text-xl flex-shrink-0">✉️</div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg mb-1">Email Address</h4>
                    <a href="mailto:quicksilvershuttle@yahoo.com" className="text-blue-600 hover:underline">quicksilvershuttle@yahoo.com</a>
                  </div>
                </li>
              </ul>

              <div className="mt-10 p-6 bg-yellow-50 rounded-xl border border-yellow-200">
                <h3 className="font-bold text-yellow-800 mb-2">Available 24/7</h3>
                <p className="text-yellow-700">Our team is ready to assist you at any time, day or night. Don't hesitate to reach out for reservations, cancellations, or any questions.</p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-gray-50 p-8 rounded-xl border border-gray-200 shadow-sm">
              <h2 className="text-2xl font-bold mb-6 text-blue-900">Get In Touch</h2>
              <form className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-gray-700" htmlFor="firstName">First Name*</label>
                    <input type="text" id="firstName" className="w-full border border-gray-300 rounded-lg p-3 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="John" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-gray-700" htmlFor="lastName">Last Name*</label>
                    <input type="text" id="lastName" className="w-full border border-gray-300 rounded-lg p-3 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Doe" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700" htmlFor="email">Email Address*</label>
                  <input type="email" id="email" className="w-full border border-gray-300 rounded-lg p-3 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="john@example.com" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700" htmlFor="phone">Phone Number</label>
                  <input type="tel" id="phone" className="w-full border border-gray-300 rounded-lg p-3 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="(913) 000-0000" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700" htmlFor="message">Message*</label>
                  <textarea id="message" rows={5} className="w-full border border-gray-300 rounded-lg p-3 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" placeholder="How can we help you? Please describe your transportation needs..."></textarea>
                </div>
                <button type="submit" className="w-full bg-blue-900 text-white font-bold py-4 rounded-lg hover:bg-blue-800 transition text-lg shadow-md">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
