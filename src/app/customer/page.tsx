import Hero from "@/components/Hero";
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Customer Login | Quicksilver Airport Shuttle',
  description: 'Log in to your Quicksilver account to manage reservations.',
};

export default function Customer() {
  return (
    <>
      <Hero 
        title="Customer Portal" 
        subtitle="Manage your reservations"
      />
      
      <section className="py-16 bg-white text-gray-800">
        <div className="container mx-auto px-4 max-w-sm text-center">
            <h2 className="text-2xl font-bold mb-6 text-blue-900">Secure Login</h2>
            <form className="space-y-4">
                <div>
                    <input type="text" placeholder="Username / Email" className="w-full border p-3 rounded" />
                </div>
                <div>
                    <input type="password" placeholder="Password" className="w-full border p-3 rounded" />
                </div>
                <button type="button" className="w-full bg-blue-600 text-white font-bold py-3 rounded">Login</button>
            </form>
        </div>
      </section>
    </>
  );
}
