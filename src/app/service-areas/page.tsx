import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Service Areas - Quicksilver Airport Shuttle - Airport Car Service',
  description: "Quicksilver Airport Shuttle is available in many cities. Best fare for all the Service Areas for Airport Car and Airport Shuttle Service.",
};

const musicVenues = [
  "Cricket Wireless Amphitheatre (Sandstone)",
  "Sprint Center",
  "Starlight Theatre",
  "The Midland",
  "The Riot Room",
  "Uptown Theatre",
  "Kauffman Center",
];

const sportStadiums = [
  "Arrowhead Stadium",
  "Kansas Speedway",
  "Kauffman Stadium",
  "Sporting Park",
];

const airports = [
  { name: "Kansas City International Airport (MCI / KCI)", link: "https://www.flykci.com/" },
  { name: "Wheeler Downtown Airport", link: null },
  { name: "Johnson County Executive Airport", link: null },
  { name: "New Century AirCenter", link: null },
];

const shuttleLocations = [
  { name: "Blue Springs", link: "/airport-shuttle/blue-springs/" },
  { name: "Dodge City", link: "/airport-shuttle/dodge-city/" },
  { name: "Emporia", link: "/airport-shuttle/emporia/" },
  { name: "Gladstone", link: "/airport-shuttle/gladstone/" },
  { name: "Grandview MO", link: "/airport-shuttle/grandview-mo/" },
  { name: "Kansas City", link: "/airport-shuttle/kansas-city/" },
  { name: "Kansas State University", link: "/airport-shuttle/kansas-state-university/" },
  { name: "Kearny", link: "/airport-shuttle/kearny/" },
  { name: "Lawrence", link: "/airport-shuttle/lawrence/" },
  { name: "Lee's Summit MO", link: "/airport-shuttle/lees-summit-mo/" },
  { name: "Lenexa", link: "/airport-shuttle/lenexa/" },
  { name: "Manhattan", link: "/airport-shuttle/manhattan/" },
  { name: "Mission", link: "/airport-shuttle/mission/" },
  { name: "Olathe", link: "/airport-shuttle/olathe/" },
  { name: "Overland Park", link: "/airport-shuttle/overland-park/" },
  { name: "Prairie Village", link: "/airport-shuttle/prairie-village/" },
  { name: "Saint Joseph", link: "/airport-shuttle/saint-joseph/" },
  { name: "Salina", link: "/airport-shuttle/salina/" },
  { name: "Shawnee", link: "/airport-shuttle/shawnee/" },
  { name: "Smithville", link: "/airport-shuttle/smithville/" },
  { name: "Topeka", link: "/airport-shuttle/topeka/" },
  { name: "Wichita", link: "/airport-shuttle/wichita/" },
];

export default function ServiceAreas() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <div className="bg-blue-900 text-white py-16 text-center px-4">
        <h1 className="text-4xl md:text-5xl font-bold">Service Areas</h1>
        <p className="mt-4 text-blue-200 text-lg max-w-2xl mx-auto">
          Quicksilver Airport Shuttle is available in many cities across Kansas and Missouri. Call <a href="tel:913-262-0905" className="text-yellow-400 font-bold hover:underline">(913) 262-0905</a> to book.
        </p>
      </div>

      {/* Shuttle Location Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-4 text-blue-900">Airport Shuttle Locations</h2>
          <p className="text-center text-gray-600 mb-12">From all major Kansas and Missouri cities to Kansas City International Airport (MCI)</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {shuttleLocations.map((loc, idx) => (
              <a
                key={idx}
                href={loc.link}
                className="bg-white p-5 border border-gray-200 rounded-lg text-center hover:bg-blue-900 hover:text-white hover:border-blue-900 transition group shadow-sm"
              >
                <span className="font-semibold text-blue-800 group-hover:text-white">{loc.name}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Music Venues */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl font-bold mb-10 text-blue-900 text-center">MUSIC VENUES / CONCERT HALLS</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-16">
            {musicVenues.map((venue, idx) => (
              <div key={idx} className="bg-blue-50 p-4 rounded-lg border border-blue-100 text-center text-blue-900 font-medium">{venue}</div>
            ))}
          </div>

          <h2 className="text-3xl font-bold mb-10 text-blue-900 text-center">SPORT STADIUMS</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {sportStadiums.map((stadium, idx) => (
              <div key={idx} className="bg-yellow-50 p-4 rounded-lg border border-yellow-200 text-center text-blue-900 font-medium">{stadium}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Airports */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl font-bold mb-10 text-blue-900 text-center">AIRPORTS SERVED</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {airports.map((airport, idx) => (
              <div key={idx} className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm flex items-center">
                <span className="text-2xl mr-4">✈️</span>
                <span className="font-semibold text-gray-800">{airport.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-900 text-white text-center px-4">
        <div className="container mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold mb-4">Don't see your city?</h2>
          <p className="text-blue-200 mb-8">We likely service your area. Contact us for a custom quote.</p>
          <div className="flex justify-center flex-wrap gap-4">
            <a href="/fare-quote/" className="bg-yellow-500 text-blue-900 px-8 py-3 rounded font-bold hover:bg-yellow-400 transition">Get a Fare Quote</a>
            <a href="/contact/" className="bg-white text-blue-900 px-8 py-3 rounded font-bold hover:bg-blue-50 transition">Contact Us</a>
          </div>
        </div>
      </section>
    </div>
  );
}
