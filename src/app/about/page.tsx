import Image from 'next/image'
import Link from 'next/link'
import { MapPin, Anchor, Heart, Star, ArrowRight } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-100">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <Link 
            href="/"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors"
          >
            <ArrowRight className="w-4 h-4 rotate-180" />
            Back to Home
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Our Story
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover the passion behind our traditional wooden gozzo boat and the authentic Sicilian experiences we offer in beautiful Cefalù
          </p>
        </div>
      </section>

      {/* Boat Story */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="bg-blue-50 inline-block px-4 py-2 rounded-full text-blue-700 font-semibold mb-6">
                Our Boat
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                The Traditional Gozzo
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Our 13-meter wooden gozzo boat represents the heart of Sicilian maritime tradition. 
                Built by skilled local craftsmen using time-honored techniques, this beautiful vessel 
                combines authentic charm with modern safety standards.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                The gozzo design, perfected over centuries by Sicilian fishermen, offers exceptional 
                stability and comfort on the water. Our boat features spacious seating areas, a 
                comfortable cabin, and all the amenities needed for an unforgettable experience.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                  <div className="text-2xl font-bold text-blue-900 mb-1">13m</div>
                  <div className="text-sm text-gray-600">Length</div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                  <div className="text-2xl font-bold text-blue-900 mb-1">10</div>
                  <div className="text-sm text-gray-600">Max Guests</div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                  <div className="text-2xl font-bold text-blue-900 mb-1">Wood</div>
                  <div className="text-sm text-gray-600">Construction</div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                  <div className="text-2xl font-bold text-blue-900 mb-1">1964</div>
                  <div className="text-sm text-gray-600">Built</div>
                </div>
              </div>
            </div>

            <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/boat-detail.jpg"
                alt="Traditional wooden gozzo boat"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Cefalù Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="/cefalu-town.jpg"
                  alt="Cefalù medieval town"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="bg-orange-50 inline-block px-4 py-2 rounded-full text-orange-700 font-semibold mb-6">
                Our Location
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Beautiful Cefalù
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Cefalù is one of Sicily's most charming coastal towns, known for its stunning 
                medieval architecture, golden beaches, and crystal-clear waters. Our boat departs 
                from the historic port, offering the perfect starting point for your adventure.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                From the sea, you'll enjoy breathtaking views of the Norman Cathedral, the 
                ancient fortress, and the colorful houses cascading down to the sea. The waters 
                around Cefalù are renowned for their clarity and rich marine life.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-orange-600" />
                  <span className="text-gray-700">Historic port location</span>
                </div>
                <div className="flex items-center gap-3">
                  <Star className="w-5 h-5 text-orange-600" />
                  <span className="text-gray-700">UNESCO World Heritage site nearby</span>
                </div>
                <div className="flex items-center gap-3">
                  <Heart className="w-5 h-5 text-orange-600" />
                  <span className="text-gray-700">Authentic Sicilian atmosphere</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Our Mission
          </h2>
          <p className="text-xl text-gray-600 mb-12">
            We're passionate about sharing the authentic beauty of Sicily with our guests. 
            Our goal is to provide unforgettable experiences that combine traditional maritime 
            culture with modern comfort and safety.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Anchor className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Authentic Experience</h3>
              <p className="text-gray-600">
                Experience the real Sicily aboard our traditional wooden boat, built with 
                local craftsmanship and maritime heritage.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Personal Touch</h3>
              <p className="text-gray-600">
                Small group experiences with personalized attention, ensuring every guest 
                feels special and well-cared for.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Quality Service</h3>
              <p className="text-gray-600">
                Professional crew, safety-first approach, and attention to every detail 
                to ensure your complete satisfaction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our experienced crew is dedicated to providing you with the best possible experience
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
              <div className="text-center">
                <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-blue-600">C</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Captain Marco</h3>
                <p className="text-gray-600 mb-4">Professional captain with 15+ years of experience</p>
                <p className="text-sm text-gray-500">
                  Licensed captain with extensive knowledge of the local waters and Sicilian maritime traditions. 
                  Passionate about sharing the beauty of Cefalù with guests from around the world.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
              <div className="text-center">
                <div className="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-orange-600">S</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Sofia - Hostess</h3>
                <p className="text-gray-600 mb-4">Your onboard hostess and local expert</p>
                <p className="text-sm text-gray-500">
                  Born and raised in Cefalù, Sofia ensures every guest feels welcome and comfortable. 
                  She shares local stories and ensures your experience is truly memorable.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-blue-900">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Experience Cefalù?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Book your adventure today and discover the magic of Sicily from the sea
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/experiences"
              className="bg-white text-blue-900 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              View Experiences
            </Link>
            <Link 
              href="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
} 