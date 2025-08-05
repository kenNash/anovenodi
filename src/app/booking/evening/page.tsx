'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Calendar, Clock, Users, MapPin, Check, Utensils } from 'lucide-react'

export default function EveningBookingPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    guests: 1,
    dietaryRestrictions: '',
    specialRequests: ''
  })

  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically send the booking data to your backend
    console.log('Booking submitted:', formData)
    setIsSubmitted(true)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-100 flex items-center justify-center px-4">
        <div className="max-w-md mx-auto text-center">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              Booking Request Sent!
            </h1>
            <p className="text-gray-600 mb-6">
              Thank you for your booking request. We'll contact you within 24 hours to confirm your reservation.
            </p>
            <Link 
              href="/experiences"
              className="bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors"
            >
              Back to Experiences
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-100">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <Link 
            href="/experiences"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Experiences
          </Link>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Booking Form */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="bg-orange-50 inline-block px-4 py-2 rounded-full text-orange-700 font-semibold mb-6">
              Evening Experience
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-6">
              Book Your Evening Adventure
            </h1>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="Your full name"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="+39 123 456 789"
                  />
                </div>
                
                <div>
                  <label htmlFor="date" className="block text-sm font-semibold text-gray-700 mb-2">
                    Preferred Date *
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    required
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="guests" className="block text-sm font-semibold text-gray-700 mb-2">
                  Number of Guests *
                </label>
                <select
                  id="guests"
                  name="guests"
                  value={formData.guests}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="dietaryRestrictions" className="block text-sm font-semibold text-gray-700 mb-2">
                  Dietary Restrictions
                </label>
                <textarea
                  id="dietaryRestrictions"
                  name="dietaryRestrictions"
                  value={formData.dietaryRestrictions}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Any dietary restrictions or allergies for dinner..."
                />
              </div>

              <div>
                <label htmlFor="specialRequests" className="block text-sm font-semibold text-gray-700 mb-2">
                  Special Requests
                </label>
                <textarea
                  id="specialRequests"
                  name="specialRequests"
                  value={formData.specialRequests}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Any special requests for your evening experience..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-orange-600 text-white py-4 rounded-lg font-semibold hover:bg-orange-700 transition-colors"
              >
                Submit Booking Request
              </button>
            </form>
          </div>

          {/* Experience Details */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Experience Details
              </h2>
              
              <div className="space-y-4">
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
                    <div className="font-semibold">Departure Point</div>
                    <div className="text-gray-600">Cefalù Port</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Utensils className="w-6 h-6 text-orange-600" />
                  <div>
                    <div className="font-semibold">Dinner Included</div>
                    <div className="text-gray-600">Full Sicilian dinner</div>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-orange-50 rounded-lg">
                <h3 className="font-semibold text-orange-900 mb-2">What's Included:</h3>
                <ul className="text-sm text-orange-800 space-y-1">
                  <li>• Professional captain and crew</li>
                  <li>• Full dinner with local Sicilian cuisine</li>
                  <li>• Fine wines and beverages</li>
                  <li>• Sunset viewing from the best vantage points</li>
                  <li>• Romantic atmosphere with ambient lighting</li>
                  <li>• Safety equipment and life jackets</li>
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Pricing
              </h2>
              <div className="text-3xl font-bold text-orange-900 mb-2">€180</div>
              <p className="text-gray-600">per person</p>
              
              <div className="mt-4 p-4 bg-green-50 rounded-lg">
                <h3 className="font-semibold text-green-900 mb-2">Important Notes:</h3>
                <ul className="text-sm text-green-800 space-y-1">
                  <li>• Booking confirmation within 24 hours</li>
                  <li>• Weather-dependent activity</li>
                  <li>• Please arrive 15 minutes before departure</li>
                  <li>• Smart casual dress code for dinner</li>
                  <li>• Sunset timing varies by season</li>
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8 border border-orange-100">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Dinner Menu Preview
              </h2>
              <div className="space-y-3 text-sm text-gray-600">
                <div>
                  <span className="font-semibold">Antipasti:</span> Local cheeses, cured meats, and Sicilian olives
                </div>
                <div>
                  <span className="font-semibold">Primo:</span> Fresh pasta with local seafood or traditional Sicilian sauce
                </div>
                <div>
                  <span className="font-semibold">Secondo:</span> Grilled fish or meat with seasonal vegetables
                </div>
                <div>
                  <span className="font-semibold">Dolce:</span> Traditional Sicilian dessert
                </div>
                <div>
                  <span className="font-semibold">Beverages:</span> Local wines, prosecco, and soft drinks
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 