import Image from 'next/image'
import Link from 'next/link'
import { Clock, Users, MapPin, Star, ArrowLeft, Calendar, Phone, Mail } from 'lucide-react'

export default function ExperiencesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-100">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <Link 
            href="/"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Our Experiences
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
            Choose your perfect adventure aboard our traditional wooden gozzo boat in the beautiful waters of Cefalù
          </p>
        </div>
      </section>

      {/* Morning Experience */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="bg-blue-50 inline-block px-4 py-2 rounded-full text-blue-700 font-semibold mb-4">
                Morning Experience
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Start Your Day with Adventure
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Begin your day with a refreshing morning cruise along the stunning Cefalù coastline. 
                Experience the gentle morning breeze, crystal-clear waters, and breathtaking views of 
                the medieval town from the sea.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="flex items-center gap-3">
                  <Clock className="w-6 h-6 text-blue-600" />
                  <div>
                    <div className="font-semibold">Duration</div>
                    <div className="text-gray-600">4 hours</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="w-6 h-6 text-blue-600" />
                  <div>
                    <div className="font-semibold">Group Size</div>
                    <div className="text-gray-600">Max 8 guests</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-6 h-6 text-blue-600" />
                  <div>
                    <div className="font-semibold">Departure</div>
                    <div className="text-gray-600">Cefalù Port</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Star className="w-6 h-6 text-blue-600" />
                  <div>
                    <div className="font-semibold">Rating</div>
                    <div className="text-gray-600">4.9/5</div>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
                <h3 className="text-xl font-semibold mb-4">What's Included</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    Professional captain and crew
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    Safety equipment and life jackets
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    Light refreshments and water
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    Swimming stops in crystal-clear waters
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    Commentary about local history and culture
                  </li>
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <div className="text-3xl font-bold text-blue-900">€120</div>
                <Link 
                  href="/booking/morning"
                  className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors text-center"
                >
                  Book Morning Experience
                </Link>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="/morning-experience.jpg"
                  alt="Morning boat experience"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Evening Experience */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2">
              <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="/evening-experience.jpg"
                  alt="Evening boat experience with dinner"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="order-1">
              <div className="bg-orange-50 inline-block px-4 py-2 rounded-full text-orange-700 font-semibold mb-4">
                Evening Experience
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Dinner & Sunset Cruise
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Experience the magic of a Sicilian sunset while enjoying a delicious dinner onboard. 
                Watch the sky transform into brilliant colors as you dine on fresh local cuisine 
                and fine wines, creating an unforgettable romantic evening.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="flex items-center gap-3">
                  <Clock className="w-6 h-6 text-orange-600" />
                  <div>
                    <div className="font-semibold">Duration</div>
                    <div className="text-gray-600">5 hours</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="w-6 h-6 text-orange-600" />
                  <div>
                    <div className="font-semibold">Group Size</div>
                    <div className="text-gray-600">Max 8 guests</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-6 h-6 text-orange-600" />
                  <div>
                    <div className="font-semibold">Departure</div>
                    <div className="text-gray-600">Cefalù Port</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Star className="w-6 h-6 text-orange-600" />
                  <div>
                    <div className="font-semibold">Rating</div>
                    <div className="text-gray-600">4.9/5</div>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-lg mb-8 border border-orange-100">
                <h3 className="text-xl font-semibold mb-4">What's Included</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                    Professional captain and crew
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                    Full dinner with local Sicilian cuisine
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                    Fine wines and beverages
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                    Sunset viewing from the best vantage points
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                    Romantic atmosphere with ambient lighting
                  </li>
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <div className="text-3xl font-bold text-orange-900">€180</div>
                <Link 
                  href="/booking/evening"
                  className="bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors text-center"
                >
                  Book Evening Experience
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Questions About Our Experiences?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            We're here to help you plan the perfect adventure. Contact us for more information or special requests.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="flex items-center justify-center gap-3">
              <Phone className="w-6 h-6 text-blue-600" />
              <span className="font-semibold">+39 123 456 789</span>
            </div>
            <div className="flex items-center justify-center gap-3">
              <Mail className="w-6 h-6 text-blue-600" />
              <span className="font-semibold">info@anovenodi.com</span>
            </div>
            <div className="flex items-center justify-center gap-3">
              <MapPin className="w-6 h-6 text-blue-600" />
              <span className="font-semibold">Cefalù Port, Sicily</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
} 