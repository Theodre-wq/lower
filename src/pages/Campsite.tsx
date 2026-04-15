import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Users, Check, ArrowLeft } from 'lucide-react';

interface CampsiteData {
  name: string;
  description: string;
  longDescription: string;
  image: string;
  location: string;
  capacity: string;
  features: string[];
  activities: string[];
  amenities: string[];
}

const campsitesData: Record<string, CampsiteData> = {
  'wakumbe-hills': {
    name: 'Wakumbe Hills Campsite',
    description: 'Panoramic views of the conservancy from elevated terrain.',
    longDescription: 'Perched on the rolling hills of Naibunga Upper, Wakumbe Hills Campsite offers breathtaking panoramic views of the conservancy. Wake up to stunning sunrises over the Laikipia plateau and watch wildlife move across the landscape below. The elevated position provides excellent vantage points for photography and wildlife observation.',
    image: '/lodge_night.jpg',
    location: 'Eastern sector, Morupusi area',
    capacity: 'Up to 20 guests',
    features: [
      '360-degree panoramic views',
      'Elevated position for wildlife watching',
      'Sunrise and sunset viewing',
      'Bird watching hotspot',
    ],
    activities: [
      'Guided hill walks',
      'Sunrise photography',
      'Bird watching',
      'Game drives',
    ],
    amenities: [
      'Designated camping areas',
      'Fire pits',
      'Basic toilet facilities',
      'Drinking water',
    ],
  },
  'sunyai': {
    name: 'Sunyai Camp Site',
    description: 'Riverside camping with abundant wildlife sightings.',
    longDescription: 'Sunyai Camp Site sits along a seasonal river that draws wildlife from across the conservancy. The riverine ecosystem supports diverse birdlife and provides a natural corridor for elephants, giraffes, and other species. The sound of flowing water and birdsong creates a peaceful atmosphere for your wilderness experience.',
    image: '/landscape_acacia.jpg',
    location: 'Central sector, near Ilpolei',
    capacity: 'Up to 15 guests',
    features: [
      'Riverside location',
      'Wildlife corridor',
      'Rich birdlife',
      'Shade trees',
    ],
    activities: [
      'River walks',
      'Wildlife tracking',
      'Bird watching',
      'Fishing (seasonal)',
    ],
    amenities: [
      'Shaded camping spots',
      'River access',
      'Basic toilet facilities',
      'Drinking water',
    ],
  },
  'olare-onyokie': {
    name: 'Olare Onyokie Campsite',
    description: 'Traditional Maasai cultural experience.',
    longDescription: 'Olare Onyokie offers more than just camping—it provides an authentic cultural immersion into Maasai life. Located near a traditional manyatta, visitors can learn about Maasai customs, traditions, and daily life. Local guides share stories passed down through generations, and guests may witness traditional ceremonies and dances.',
    image: '/community_manyatta.jpg',
    location: 'Western sector, Munishoi area',
    capacity: 'Up to 25 guests',
    features: [
      'Cultural immersion experience',
      'Proximity to manyatta',
      'Local Maasai guides',
      'Traditional storytelling',
    ],
    activities: [
      'Manyatta visits',
      'Cultural demonstrations',
      'Traditional dances',
      'Craft workshops',
    ],
    amenities: [
      'Camping area',
      'Cultural center access',
      'Basic toilet facilities',
      'Drinking water',
    ],
  },
  'noonkorienito': {
    name: 'Noonkorienito Campsite',
    description: 'Secluded wilderness experience under the stars.',
    longDescription: 'For those seeking true solitude, Noonkorienito offers a remote wilderness experience far from any settlement. The dark skies here are perfect for stargazing, and the quiet allows you to hear the sounds of the African night—lion calls, hyena whoops, and the rustle of nocturnal creatures. Night drives from this location offer exceptional wildlife viewing opportunities.',
    image: '/night_sky.jpg',
    location: 'Northern sector, remote area',
    capacity: 'Up to 10 guests',
    features: [
      'Remote wilderness location',
      'Dark skies for stargazing',
      'Minimal light pollution',
      'True solitude',
    ],
    activities: [
      'Night drives',
      'Stargazing',
      'Wildlife photography',
      'Bush walks',
    ],
    amenities: [
      'Basic camping area',
      'Fire pit',
      'Basic toilet facilities',
      'Drinking water (limited)',
    ],
  },
};

const Campsite = () => {
  const { name } = useParams<{ name: string }>();
  const campsite = name ? campsitesData[name] : null;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!campsite) {
    return (
      <div className="relative pt-32 pb-20 bg-forest min-h-screen">
        <div className="w-full px-6 lg:px-12 xl:px-20 text-center">
          <h1 className="font-cinzel text-cream text-3xl">Campsite Not Found</h1>
          <p className="mt-4 font-inter text-cream/60">
            The campsite you're looking for doesn't exist.
          </p>
          <Link to="/eco-tourism" className="mt-8 inline-block btn-primary">
            View All Campsites
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="relative pt-20">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[350px] overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
          <img
            src={campsite.image}
            alt={campsite.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-forest/50" />
          <div className="vignette" />
        </div>

        <div className="relative z-10 flex flex-col items-start justify-end h-full px-6 lg:px-12 pb-12">
          <Link
            to="/eco-tourism"
            className="flex items-center gap-2 font-inter text-cream/70 text-sm hover:text-cream transition-colors mb-4"
          >
            <ArrowLeft size={16} />
            Back to Eco-Tourism
          </Link>
          <span className="font-mono text-xs text-amber uppercase tracking-[0.2em]">
            Campsite
          </span>
          <h1 className="mt-2 font-cinzel text-cream text-[clamp(28px,4vw,56px)] leading-tight text-shadow-lg">
            {campsite.name}
          </h1>
          <p className="mt-2 font-inter text-cream/70 text-lg max-w-xl">
            {campsite.description}
          </p>
        </div>
      </section>

      {/* Details */}
      <section className="relative py-16 lg:py-24 bg-forest">
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="grid lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <h2 className="font-cinzel text-cream text-2xl mb-6">
                About This Campsite
              </h2>
              <p className="font-inter text-cream/70 text-base leading-relaxed mb-8">
                {campsite.longDescription}
              </p>

              <h3 className="font-cinzel text-cream text-xl mb-4">
                Features
              </h3>
              <ul className="space-y-3 mb-8">
                {campsite.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-amber flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                    <span className="font-inter text-cream/70 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <h3 className="font-cinzel text-cream text-xl mb-4">
                Activities
              </h3>
              <ul className="space-y-3 mb-8">
                {campsite.activities.map((activity) => (
                  <li key={activity} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-amber flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                    <span className="font-inter text-cream/70 text-sm">{activity}</span>
                  </li>
                ))}
              </ul>

              <h3 className="font-cinzel text-cream text-xl mb-4">
                Amenities
              </h3>
              <ul className="space-y-3">
                {campsite.amenities.map((amenity) => (
                  <li key={amenity} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-amber flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                    <span className="font-inter text-cream/70 text-sm">{amenity}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-cream/5 backdrop-blur-sm rounded-xl p-6 border border-cream/10 sticky top-24">
                <h3 className="font-cinzel text-cream text-lg mb-6">
                  Quick Info
                </h3>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-amber flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                    <div>
                      <span className="font-mono text-xs text-cream/50 uppercase tracking-wide block">
                        Location
                      </span>
                      <span className="font-inter text-cream/70 text-sm">
                        {campsite.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Users className="w-5 h-5 text-amber flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                    <div>
                      <span className="font-mono text-xs text-cream/50 uppercase tracking-wide block">
                        Capacity
                      </span>
                      <span className="font-inter text-cream/70 text-sm">
                        {campsite.capacity}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-cream/10">
                  <Link to="/contact-us" className="w-full btn-primary text-center block">
                    Book Now
                  </Link>
                  <p className="mt-4 font-inter text-cream/50 text-xs text-center">
                    Contact us for availability and pricing
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-16 lg:py-20 bg-sand">
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-cinzel text-[#2A2218] text-2xl">
              Ready to Experience {campsite.name}?
            </h2>
            <p className="mt-4 font-inter text-[#2A2218]/70 text-base">
              Contact us to check availability and plan your visit.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact-us" className="btn-primary">
                Contact Us
              </Link>
              <Link to="/eco-tourism" className="btn-outline border-[#2A2218]/30 text-[#2A2218] hover:bg-[#2A2218]/10">
                View Other Campsites
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Campsite;
