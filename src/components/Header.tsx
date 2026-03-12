import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="fixed w-full top-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center sm:hidden">
        <div className="flex items-center">
            <Link href="/">
                {/* Replaced image with text for now, should extract real image */}
                <span className="font-bold text-xl text-blue-900">Quicksilver</span>
            </Link>
        </div>
        <nav className="hidden md:flex space-x-6">
          <Link href="/" className="text-gray-700 hover:text-blue-600">Home</Link>
          <Link href="/about/" className="text-gray-700 hover:text-blue-600">About</Link>
          <Link href="/service-areas/" className="text-gray-700 hover:text-blue-600">Service Areas</Link>
          <Link href="/airport-shuttle/" className="text-gray-700 hover:text-blue-600">Airport Shuttle</Link>
          <Link href="/fare-quote/" className="text-gray-700 hover:text-blue-600">Fare Quote</Link>
          <Link href="/contact/" className="text-gray-700 hover:text-blue-600">Contact</Link>
           <Link href="/faq/" className="text-gray-700 hover:text-blue-600">FAQ</Link>
          <Link href="/reservation/" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition">Book Now</Link>
        </nav>
      </div>
      
      {/* Desktop Header Top */}
      <div className="hidden sm:block">
        <div className="bg-gray-100 py-2 border-b">
             <div className="container mx-auto px-4 flex justify-end items-center text-sm text-gray-600 space-x-6">
                 <span>8220 Travis St, Overland Park, KS 66204</span>
                 <a href="mailto:quicksilvershuttle@yahoo.com" className="hover:text-blue-600">quicksilvershuttle@yahoo.com</a>
             </div>
        </div>
        <div className="container mx-auto px-4 py-6 flex justify-between items-center">
            <Link href="/">
                 <span className="font-bold text-3xl text-blue-900">Quicksilver</span>
            </Link>
            <div className="flex items-center space-x-8">
                 <div className="text-right">
                     <p className="text-sm text-gray-500 uppercase font-semibold">For Booking</p>
                     <a href="tel:913-262-0905" className="text-2xl font-bold text-blue-600">913-262-0905</a>
                 </div>
                 <Link href="/reservation/" className="bg-blue-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-blue-700 transition shadow-lg">
                    Book A Reservation
                 </Link>
            </div>
        </div>
        {/* Navigation Bar */}
         <div className="bg-blue-900">
             <div className="container mx-auto px-4">
                 <nav className="flex space-x-1">
                     <Link href="/" className="px-4 py-3 text-white hover:bg-blue-800 transition">Home</Link>
                     <Link href="/about/" className="px-4 py-3 text-white hover:bg-blue-800 transition">About Us</Link>
                     <Link href="/service-areas/" className="px-4 py-3 text-white hover:bg-blue-800 transition">Service Areas</Link>
                     <Link href="/airport-shuttle/" className="px-4 py-3 text-white hover:bg-blue-800 transition">Airport Shuttle</Link>
                     <Link href="/fare-quote/" className="px-4 py-3 text-white hover:bg-blue-800 transition">Fare Quote</Link>
                     <Link href="/contact/" className="px-4 py-3 text-white hover:bg-blue-800 transition">Contact Us</Link>
                      <Link href="/faq/" className="px-4 py-3 text-white hover:bg-blue-800 transition">FAQ</Link>
                 </nav>
             </div>
         </div>
      </div>
    </header>
  );
}
