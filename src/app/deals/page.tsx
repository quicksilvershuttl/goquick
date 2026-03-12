import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Biggest Deals Ever - Starting From $50 - Quicksilver Airport Shuttle',
  description: "Quicksilver Airport Shuttle offers best deals. Use these discounts & deals to save on car share & private rides to and from airport.",
};

const kansasColleges = [
  { name: "Hesston College", price: "$390.00" },
  { name: "Barclay College", price: "$600.00" },
  { name: "Benedictine College", price: "$65.00" },
  { name: "Bethany College", price: "$260.00" },
  { name: "Bethel College", price: "$380.00" },
  { name: "Brown Mackie", price: "$340.00" },
  { name: "Central Christian College", price: "$260.00" },
  { name: "Kansas Christian College", price: "$55.00" },
  { name: "Southwestern College", price: "$70.00" },
  { name: "St. Mary's College", price: "$195.00" },
  { name: "Sterling College", price: "$495.00" },
  { name: "Tabor College", price: "$350.00" },
  { name: "The Art Institute", price: "$60.00" },
  { name: "Vatterott College", price: "$45.00" },
  { name: "Baker University", price: "$135.00" },
  { name: "Emporia State University", price: "$245.00" },
  { name: "Fort Hays State University", price: "$545.00" },
  { name: "Friends University", price: "$50.00" },
  { name: "Haskell Indian Nations University", price: "$100.00" },
  { name: "Kansas State University", price: "$195.00" },
  { name: "Kansas Wesleyan University", price: "$360.00" },
  { name: "Mid America Nazarene University", price: "$75.00" },
  { name: "National American University", price: "$65.00" },
  { name: "Ottawa University", price: "$140.00" },
  { name: "Pittsburg State University", price: "$280.00" },
  { name: "University of Kansas", price: "$100.00" },
  { name: "University of Saint Mary", price: "$45.00" },
  { name: "Washburn University", price: "$120.00" },
  { name: "Wichita State University", price: "$410.00" },
];

const missouriColleges = [
  { name: "College of the Ozarks", price: "$455.00" },
  { name: "Columbia College", price: "$285.00" },
  { name: "Cottey College", price: "$255.00" },
  { name: "Culver College", price: "$460.00" },
  { name: "Missouri Valley College", price: "$210.00" },
  { name: "Stephens College", price: "$285.00" },
  { name: "Westminster College", price: "$335.00" },
  { name: "William Jewell College", price: "$45.00" },
  { name: "Donnelly College", price: "$35.00" },
  { name: "Avila University", price: "$75.00" },
  { name: "Evangel University", price: "$365.00" },
  { name: "Fontbonne University", price: "$510.00" },
  { name: "Hannibal-LaGrange University", price: "$410.00" },
  { name: "Lindenwood University", price: "$285.00" },
  { name: "Maryville University", price: "$490.00" },
  { name: "Missouri Baptist University", price: "$495.00" },
  { name: "Missouri Western State University", price: "$75.00" },
  { name: "Northwest Missouri University", price: "$155.00" },
  { name: "Park University", price: "$45.00" },
  { name: "Rockhurst University", price: "$50.00" },
  { name: "Saint Louis University", price: "$520.00" },
  { name: "Southwest Baptist University", price: "$310.00" },
  { name: "University of Central Missouri", price: "$155.00" },
  { name: "Washington University of St. Louis", price: "$515.00" },
  { name: "University of Missouri", price: "$50.00" },
  { name: "William Woods University", price: "$335.00" },
  { name: "Manhattan Christian College", price: "$255.00" },
  { name: "McPherson College", price: "$400.00" },
];

export default function Deals() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <div className="bg-blue-900 text-white py-16 text-center px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Biggest Deals Ever</h1>
        <p className="text-yellow-400 text-2xl font-bold mb-2">Starting From $50</p>
        <p className="text-blue-200 text-lg max-w-2xl mx-auto">
          Use these college shuttle rates to save on rides to and from Kansas City Airport (MCI)
        </p>
      </div>

      {/* Kansas Colleges */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-4 text-blue-900">Kansas Colleges & Universities</h2>
          <p className="text-center text-gray-600 mb-12">Fixed shuttle rates from Kansas City Airport (MCI) to campus</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {kansasColleges.map((college, idx) => (
              <div key={idx} className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm hover:shadow-md transition text-center">
                <h3 className="font-bold text-blue-900 mb-2 text-sm">{college.name}</h3>
                <p className="text-2xl font-black text-yellow-500 mb-3">Starting From<br />{college.price}</p>
                <a href="/reservation/" className="w-full bg-blue-900 text-white text-sm py-2 px-4 rounded hover:bg-blue-800 transition inline-block font-semibold">Book Now</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Missouri Colleges */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-4 text-blue-900">Missouri Colleges & Universities</h2>
          <p className="text-center text-gray-600 mb-12">Fixed shuttle rates from Kansas City Airport (MCI) to campus</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {missouriColleges.map((college, idx) => (
              <div key={idx} className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm hover:shadow-md transition text-center">
                <h3 className="font-bold text-blue-900 mb-2 text-sm">{college.name}</h3>
                <p className="text-2xl font-black text-yellow-500 mb-3">Starting From<br />{college.price}</p>
                <a href="/reservation/" className="w-full bg-blue-900 text-white text-sm py-2 px-4 rounded hover:bg-blue-800 transition inline-block font-semibold">Book Now</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-900 text-white text-center px-4">
        <div className="container mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold mb-4">Don't See Your School?</h2>
          <p className="text-blue-200 mb-8">We provide service to hundreds of colleges and universities. Call for a custom rate or use our fare quote tool.</p>
          <div className="flex justify-center flex-wrap gap-4">
            <a href="/fare-quote/" className="bg-yellow-500 text-blue-900 px-8 py-3 rounded font-bold hover:bg-yellow-400 transition">Get a Fare Quote</a>
            <a href="tel:913-262-0905" className="bg-white text-blue-900 px-8 py-3 rounded font-bold hover:bg-blue-50 transition">📞 913-262-0905</a>
          </div>
        </div>
      </section>
    </div>
  );
}
