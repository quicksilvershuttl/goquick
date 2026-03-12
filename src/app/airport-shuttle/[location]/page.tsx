import { Metadata } from 'next';
import Hero from "@/components/Hero";

type Props = {
  params: Promise<{ location: string }>;
};

// List of locations mapped from user requested paths
const locationsInfo: Record<string, { title: string, subtitle: string }> = {
  "belton": { title: "Belton to KCI Airport Shuttle", subtitle: "Reliable airport car service for Belton, MO" },
  "blue-springs": { title: "Blue Springs to KCI Airport Shuttle", subtitle: "Premium transportation to and from Blue Springs" },
  "dodge-city": { title: "Dodge City Airport Transportation", subtitle: "Comfortable rides from Dodge City to KCI" },
  "emporia": { title: "Emporia to Kansas City Airport", subtitle: "Affordable airport shuttle for Emporia" },
  "gladstone": { title: "Gladstone Airport Car Service", subtitle: "Quick and easy shuttle from Gladstone to MCI" },
  "grandview-mo": { title: "Grandview MO Airport Shuttle", subtitle: "Safe and reliable rides from Grandview to KCI" },
  "holiday-inn": { title: "Holiday Inn Airport Shuttle", subtitle: "Direct transportation to KCI" },
  "independence-mo": { title: "Independence MO Airport Car Service", subtitle: "Premium airport transportation for Independence" },
  "kansas-city-marriott-downtown": { title: "Marriott Downtown to KCI Shuttle", subtitle: "Executive car service to Kansas City Airport" },
  "kansas-state-university": { title: "KSU to KCI Airport Shuttle", subtitle: "Specialized transportation for Kansas State University" },
  "kearny": { title: "Kearny Airport Transportation", subtitle: "Reliable airport shuttle from Kearny" },
  "lawrence": { title: "Lawrence to KCI Airport Shuttle", subtitle: "Comfortable rides for Lawrence residents and students" },
  "lees-summit-mo": { title: "Lee's Summit MO Airport Shuttle", subtitle: "Premium car service for Lee's Summit" },
  "manhattan": { title: "Manhattan KS to Kansas City Airport", subtitle: "Dependable airport transportation from Manhattan" },
  "mission": { title: "Mission KS Airport Shuttle", subtitle: "Quick and easy rides from Mission to MCI" },
  "olathe": { title: "Olathe Airport Car Service", subtitle: "Reliable airport transportation for Olathe" },
  "overland-park": { title: "Overland Park Airport Shuttle", subtitle: "Premium car service for Overland Park to KCI" },
  "prairie-village": { title: "Prairie Village to KCI Shuttle", subtitle: "Comfortable airport transportation" },
  "saint-joseph": { title: "Saint Joseph MO Airport Shuttle", subtitle: "Dependable rides from St. Joseph to Kansas City" },
  "salina": { title: "Salina to Kansas City Airport", subtitle: "Long distance airport transportation" },
  "topeka": { title: "Topeka to KCI Airport Shuttle", subtitle: "Reliable car service from Topeka to MCI" },
  "wichita": { title: "Wichita to Kansas City Airport", subtitle: "Comfortable long distance airport shuttle" },
  "shawnee": { title: "Shawnee Airport Car Service", subtitle: "Premium airport transportation for Shawnee" },
  "smithville": { title: "Smithville MO Airport Shuttle", subtitle: "Quick rides from Smithville to KCI" },
  "lenexa": { title: "Lenexa Airport Shuttle", subtitle: "Dependable airport car service for Lenexa" }
};

export async function generateStaticParams() {
  return Object.keys(locationsInfo).map((location) => ({
    location,
  }));
}

export async function generateMetadata(
  { params }: Props
): Promise<Metadata> {
  // read route params
  const { location } = await params;
  
  const formattedLocation = location.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  const info = locationsInfo[location] || { 
      title: `${formattedLocation} Airport Car Service & Shuttle - Quicksilver`,
      subtitle: `Reliable airport transportation for ${formattedLocation}`
  };

  return {
    title: info.title,
    description: `Quicksilver provides premium airport shuttle and car services for ${formattedLocation} to and from Kansas City Airport (MCI).`,
  }
}

export default async function LocationPage({ params }: Props) {
  const { location } = await params;
  const formattedLocation = location.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  const info = locationsInfo[location] || { 
      title: `${formattedLocation} Airport Car Service`,
      subtitle: `Reliable airport transportation for ${formattedLocation}`
  };

  return (
    <>
      <Hero 
        title={info.title} 
        subtitle={info.subtitle}
        ctaText="Book Your Ride"
        ctaLink="/reservation/"
      />
      
      <section className="py-16 bg-white text-gray-800">
        <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-3xl font-bold mb-6 text-blue-900 border-b-2 border-yellow-500 pb-2 inline-block">Airport Transportation for {formattedLocation}</h2>
            <div className="text-lg leading-relaxed space-y-6">
                <p>
                  Traveling to or from Kansas City International Airport (MCI) from {formattedLocation} has never been easier. At Quicksilver Airport Shuttle and Car Service, we specialize in providing reliable, affordable, and comfortable airport transportation. Whether you need a shuttle or private car service, we ensure you reach your destination on time, every time.
                </p>
                <p>
                  We are dedicated to ensuring we provide the best and most suitable shuttle services for our {formattedLocation} customers at the best prices available. Our massive fleet is equipped to handle groups of all sizes.
                </p>
            </div>
            
            <div className="mt-12 bg-gray-50 p-8 rounded-lg text-center border border-gray-100">
                <h3 className="text-2xl font-bold text-blue-900 mb-4">Book Your Ride From {formattedLocation} Today</h3>
                <p className="mb-6">Enjoy 24/7 availability, tracked flights, and professional drivers.</p>
                <a href="/reservation/" className="bg-yellow-500 text-blue-900 px-8 py-3 rounded font-bold hover:bg-yellow-400 transition inline-block shadow-md">
                    Reserve Now
                </a>
            </div>
        </div>
      </section>
    </>
  );
}
