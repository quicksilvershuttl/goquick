import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-bold mb-6 text-blue-400">Contact Us</h3>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li className="flex items-start">
              <span>📍</span>
              <span className="ml-3">8220 Travis St, Overland Park, KS 66204, United States</span>
            </li>
            <li className="flex items-start">
              <span>📞</span>
              <span className="ml-3">913-262-0905<br />800-888-8294</span>
            </li>
            <li className="flex items-start">
              <span>📧</span>
              <a href="mailto:quicksilvershuttle@yahoo.com" className="ml-3 hover:text-white transition">quicksilvershuttle@yahoo.com</a>
            </li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-bold mb-6 text-blue-400">Quick Links</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li><Link href="/about/" className="hover:text-white transition">About Us</Link></li>
            <li><Link href="/deals/" className="hover:text-white transition">Deals</Link></li>
            <li><Link href="/faq/" className="hover:text-white transition">FAQ</Link></li>
            <li><Link href="/service-areas/" className="hover:text-white transition">Service Areas</Link></li>
            <li><Link href="/contact/" className="hover:text-white transition">Contact</Link></li>
          </ul>
        </div>

        {/* Service Areas Snippet */}
        <div>
          <h3 className="text-xl font-bold mb-6 text-blue-400">Popular Service Areas</h3>
          <ul className="grid grid-cols-2 gap-2 text-gray-400 text-sm">
             <li><Link href="/airport-shuttle/kansas-city/" className="hover:text-white transition">Kansas City</Link></li>
             <li><Link href="/airport-shuttle/overland-park/" className="hover:text-white transition">Overland Park</Link></li>
             <li><Link href="/airport-shuttle/olathe/" className="hover:text-white transition">Olathe</Link></li>
             <li><Link href="/airport-shuttle/lees-summit-mo/" className="hover:text-white transition">Lee\'s Summit</Link></li>
             <li><Link href="/airport-shuttle/shawnee/" className="hover:text-white transition">Shawnee</Link></li>
             <li><Link href="/airport-shuttle/lenexa/" className="hover:text-white transition">Lenexa</Link></li>
             <li><Link href="/airport-shuttle/blue-springs/" className="hover:text-white transition">Blue Springs</Link></li>
             <li><Link href="/airport-shuttle/lawrence/" className="hover:text-white transition">Lawrence</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-800 pt-8 mt-8 text-center text-sm text-gray-500 container mx-auto px-4">
        <p>Quicksilver Airport Shuttle Since 1982. Oldest Kansas City Airport Transportation service.</p>
        <p className="mt-2">© {new Date().getFullYear()} Quicksilver Airport Shuttle. All rights reserved.</p>
      </div>
    </footer>
  );
}
