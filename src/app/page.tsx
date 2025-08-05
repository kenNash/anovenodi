import Image from 'next/image'
import Link from 'next/link'
import { Anchor, MapPin, Clock, Users, Star, ArrowRight } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-100">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/40 z-10"></div>
          <Image
            src="/hero-boat.jpg"
            alt="Beautiful wooden gozzo boat in Cefalù"
            fill
            className="object-cover"
            priority
          />
        </div>
        
        <div className="relative z-20 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Experience Cefalù <em>slowly</em>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
            Discover the beauty of this Sicilian gem aboard our traditional 13-meter wooden "gozzo" boat
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/experiences"
              className="bg-white text-blue-900 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors inline-flex items-center gap-2"
            >
              Book Your Experience
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link 
              href="/about"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-colors"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Experiences Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Experiences
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose between our Morning and Evening experiences, each offering a unique perspective of Cefalù's stunning coastline
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Morning Experience */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow">
              <div className="relative h-64">
                <Image
                  src="/morning-experience.jpg"
                  alt="Morning boat experience"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-2xl font-bold">Morning Experience</h3>
                  <p className="text-sm opacity-90">Start your day with adventure</p>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-2 text-blue-600">
                    <Clock className="w-5 h-5" />
                    <span className="font-semibold">4 hours</span>
                  </div>
                  <div className="flex items-center gap-2 text-blue-600">
                    <Users className="w-5 h-5" />
                    <span className="font-semibold">Max 8 guests</span>
                  </div>
                </div>
                <p className="text-gray-600 mb-6">
                  Begin your day with a refreshing morning cruise along the stunning Cefalù coastline. 
                  Enjoy the gentle morning breeze, crystal-clear waters, and breathtaking views of the 
                  medieval town from the sea.
                </p>
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-blue-900">€120</div>
                  <Link 
                    href="/experiences/morning"
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            </div>

            {/* Evening Experience */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow">
              <div className="relative h-64">
                <Image
                  src="/evening-experience.jpg"
                  alt="Evening boat experience with dinner"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-2xl font-bold">Evening Experience</h3>
                  <p className="text-sm opacity-90">Dinner & sunset cruise</p>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-2 text-orange-600">
                    <Clock className="w-5 h-5" />
                    <span className="font-semibold">5 hours</span>
                  </div>
                  <div className="flex items-center gap-2 text-orange-600">
                    <Users className="w-5 h-5" />
                    <span className="font-semibold">Max 8 guests</span>
                  </div>
                </div>
                <p className="text-gray-600 mb-6">
                  Experience the magic of a Sicilian sunset while enjoying a delicious dinner onboard. 
                  Watch the sky transform into brilliant colors as you dine on fresh local cuisine 
                  and fine wines.
                </p>
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-orange-900">€180</div>
                  <Link 
                    href="/experiences/evening"
                    className="bg-orange-600 text-white px-6 py-2 rounded-lg hover:bg-orange-700 transition-colors"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Choose Our Boat
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience the authentic charm of traditional Sicilian boat craftsmanship
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Anchor className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Traditional Gozzo</h3>
              <p className="text-gray-600">
                Our 13-meter wooden gozzo boat is built using traditional Sicilian craftsmanship, 
                offering an authentic maritime experience.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Prime Location</h3>
              <p className="text-gray-600">
                Departing from the historic port of Cefalù, we offer the best views of the 
                medieval town and surrounding coastline.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Personalized Service</h3>
              <p className="text-gray-600">
                Small group experiences with personalized attention, ensuring an intimate 
                and memorable journey for every guest.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-blue-900">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready for Your Adventure?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Book your experience today and create memories that will last a lifetime
          </p>
          <Link 
            href="/experiences"
            className="bg-white text-blue-900 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors inline-flex items-center gap-2"
          >
            View All Experiences
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}
