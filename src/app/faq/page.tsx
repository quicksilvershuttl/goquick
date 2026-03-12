import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Frequently Asked Questions (FAQ's) - Quicksilver Airport Shuttle",
  description: "If you are looking for quick answers to the most important questions about us our FAQs are here to help. Quicksilver airport Car and Shuttle.",
};

const faqs = [
  {
    q: "How do I make a reservation with Quicksilver airport shuttle or Quicksilver Airport Car Service?",
    a: "Just call us at 800-888-8294 and 913-262-0905 or visit our Reservations page."
  },
  {
    q: "How do I make a reservation for Quicksilver airport shuttle service at my destination city?",
    a: "If you are booking with Quicksilver Airport shuttle or Airport Car Service for only the destination portion of your transportation, choose the \"from the airport\", \"to the airport\", \"to and from the airport\", or \"from and to the airport\" option on the reservation form. If you are booking transportation for both departure and arrival airports, book the departure transportation first. You will then be given the option of booking service for your destination airport."
  },
  {
    q: "How do I find out the fare?",
    a: "Fares vary from city to city. To determine your fare, fill out the pick-up and drop-off information on the fare quote form. The fare will pop up. You are under no obligation to complete the reservation, however."
  },
  {
    q: "How can I change my reservation with Quicksilver airport shuttle or Airport Car Service?",
    a: "To change a reservation please Contact Us at 913-262-0905. Please have your reservation number available."
  },
  {
    q: "What types of ride services does Quicksilver airport shuttle or Airport Car service provide?",
    a: "We deal in Shared-Ride Van, Private Van, Private Sedan, Local Personal Drivers, Private SUV, Taxi Cab, Stretched Limousine, etc."
  },
  {
    q: "Do you provide travel services outside of transportation to and from the airport?",
    a: "Quicksilver Airport shuttle and Car service provides service in metro areas."
  },
  {
    q: "Can you help me reserve transportation at other airports around the world?",
    a: "We are a member of the Global Airport Transportation Shuttle network — the world's largest network for rides to & from airports. When planning your trip, just visit globalairporttransportation.com for all of your rides in and out of airports."
  },
  {
    q: "Do you accept credit cards?",
    a: "Yes, we accept VISA, MasterCard, American Express and Discover."
  },
  {
    q: "Can you offer even lower fares to large groups?",
    a: "Yes. Check out our terms and conditions for more information or contact us."
  },
  {
    q: "Can the Quicksilver Airport shuttle or Airport Car Service accommodate wheelchairs?",
    a: "Handicapped-accessible vehicles are not currently available. If wheelchair-accessible service is needed after you arrive, please call our reservations department at 800-888-8294 and 913-262-0905 for assistance."
  },
  {
    q: "Does Quicksilver Airport shuttle or Airport Car service have car seats for children?",
    a: "Quicksilver shuttle does not provide child car seats or booster seats. Although travelers can bring their own child car seats or booster seats for use."
  },
  {
    q: "What happens if my arrival flight is delayed or canceled?",
    a: "If your flight is delayed you will still have a reservation on the next departing shuttle service from KCI Airport. If your flight is canceled please contact Quicksilver Shuttle at 913-262-0905 or 800-888-8294 ASAP otherwise your card will be charged."
  },
];

export default function FAQ() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Page Header */}
      <div className="bg-blue-900 text-white py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold">FREQUENTLY ASKED QUESTIONS</h1>
        <p className="mt-4 text-blue-200 text-lg">Everything you need to know about Quicksilver Airport Shuttle & Car Service</p>
      </div>

      {/* FAQ Content */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="space-y-6">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <div className="bg-blue-900 px-6 py-4">
                  <h3 className="text-white font-semibold text-lg">{idx + 1}. {faq.q}</h3>
                </div>
                <div className="px-6 py-5">
                  <p className="text-gray-700 leading-relaxed">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 bg-blue-900 text-white rounded-xl p-10 text-center shadow-lg">
            <h2 className="text-2xl font-bold mb-4">Still have questions?</h2>
            <p className="mb-6 text-blue-200">Our team is available 24/7 to help you with your booking or any inquiries.</p>
            <div className="flex justify-center flex-wrap gap-4">
              <a href="tel:913-262-0905" className="bg-yellow-500 text-blue-900 px-8 py-3 rounded font-bold hover:bg-yellow-400 transition">
                📞 913-262-0905
              </a>
              <a href="/contact/" className="bg-white text-blue-900 px-8 py-3 rounded font-bold hover:bg-blue-50 transition">
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
