"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const properties = [
  {
    id: 1,
    title: "Modern Apartment in Westlands",
    location: "Westlands, Nairobi",
    price: "KES 85,000",
    period: "/month",
    beds: 3,
    baths: 2,
    size: 1200,
    type: "Apartment",
    image: "/modern-apartment-nairobi.jpg",
    featured: true,
    verified: true,
  },
  {
    id: 2,
    title: "Luxury Villa in Karen",
    location: "Karen, Nairobi",
    price: "KES 250,000",
    period: "/month",
    beds: 5,
    baths: 4,
    size: 3500,
    type: "Villa",
    image: "/luxury-villa-kenya.jpg",
    featured: true,
    verified: true,
  },
  {
    id: 3,
    title: "Cozy Studio in Kilimani",
    location: "Kilimani, Nairobi",
    price: "KES 35,000",
    period: "/month",
    beds: 1,
    baths: 1,
    size: 450,
    type: "Studio",
    image: "/modern-studio-apartment.png",
    featured: false,
    verified: true,
  },
  {
    id: 4,
    title: "Beachfront House in Nyali",
    location: "Nyali, Mombasa",
    price: "KES 180,000",
    period: "/month",
    beds: 4,
    baths: 3,
    size: 2800,
    type: "House",
    image: "/beach-house-kenya-mombasa.jpg",
    featured: true,
    verified: true,
  },
  {
    id: 5,
    title: "Garden Apartment in Lavington",
    location: "Lavington, Nairobi",
    price: "KES 95,000",
    period: "/month",
    beds: 3,
    baths: 2,
    size: 1400,
    type: "Apartment",
    image: "/garden-apartment-kenya.jpg",
    featured: false,
    verified: true,
  },
  {
    id: 6,
    title: "Penthouse in Upper Hill",
    location: "Upper Hill, Nairobi",
    price: "KES 320,000",
    period: "/month",
    beds: 4,
    baths: 4,
    size: 4000,
    type: "Penthouse",
    image: "/modern-penthouse-city-view.jpg",
    featured: true,
    verified: true,
  },
  {
    id: 7,
    title: "2BR Apartment in Ruaka",
    location: "Ruaka, Kiambu",
    price: "KES 45,000",
    period: "/month",
    beds: 2,
    baths: 2,
    size: 900,
    type: "Apartment",
    image: "/affordable-apartment-kenya.jpg",
    featured: false,
    verified: true,
  },
  {
    id: 8,
    title: "Townhouse in Runda",
    location: "Runda, Nairobi",
    price: "KES 160,000",
    period: "/month",
    beds: 4,
    baths: 3,
    size: 2200,
    type: "Townhouse",
    image: "/modern-townhouse-kenya.jpg",
    featured: false,
    verified: true,
  },
  {
    id: 9,
    title: "Serviced Apartment in Parklands",
    location: "Parklands, Nairobi",
    price: "KES 110,000",
    period: "/month",
    beds: 3,
    baths: 2,
    size: 1600,
    type: "Apartment",
    image: "/serviced-apartment-modern.jpg",
    featured: false,
    verified: true,
  },
]

export default function FindPropertyPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedLocation, setSelectedLocation] = useState("all")
  const [selectedType, setSelectedType] = useState("all")
  const [priceRange, setPriceRange] = useState("all")
  const [activeFilter, setActiveFilter] = useState("all")

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
                <span className="text-lg font-bold text-white">SR</span>
              </div>
              <span className="text-xl font-bold text-slate-800">SafeRent Kenya</span>
            </Link>

            <nav className="hidden items-center gap-6 md:flex">
              <Link href="/" className="text-slate-600 hover:text-slate-900">
                Buy
              </Link>
              <Link href="/find-property" className="font-semibold text-primary">
                Rent
              </Link>
              <Link href="/sell" className="text-slate-600 hover:text-slate-900">
                Sell
              </Link>
              <Link href="/agents" className="text-slate-600 hover:text-slate-900">
                Agents
              </Link>
            </nav>

            <div className="flex items-center gap-3">
              <Link href="/signin">
                <Button variant="ghost" className="text-slate-700">
                  Login
                </Button>
              </Link>
              <Link href="/register">
                <Button className="bg-primary hover:bg-primary/90">Register</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Search Hero Section */}
      <section className="bg-gradient-to-br from-slate-600 via-slate-700 to-slate-800 py-12 text-white">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mb-4 text-4xl font-bold text-balance md:text-5xl">
              Find Your Ideal Home and Start Your Best Deal
            </h1>
            <p className="mb-8 text-lg text-slate-300">
              Discover a seamless journey in finding your ideal property with our expert guidance and innovative tools
            </p>

            {/* Search Bar */}
            <div className="rounded-2xl bg-white p-6 shadow-2xl">
              <div className="mb-4 flex gap-2">
                <Button
                  variant={activeFilter === "all" ? "default" : "ghost"}
                  className={activeFilter === "all" ? "bg-slate-800" : "text-slate-600"}
                  onClick={() => setActiveFilter("all")}
                >
                  All Properties
                </Button>
                <Button
                  variant={activeFilter === "featured" ? "default" : "ghost"}
                  className={activeFilter === "featured" ? "bg-slate-800" : "text-slate-600"}
                  onClick={() => setActiveFilter("featured")}
                >
                  Featured
                </Button>
                <Button
                  variant={activeFilter === "verified" ? "default" : "ghost"}
                  className={activeFilter === "verified" ? "bg-slate-800" : "text-slate-600"}
                  onClick={() => setActiveFilter("verified")}
                >
                  Verified
                </Button>
              </div>

              <div className="grid gap-4 md:grid-cols-4">
                <div className="md:col-span-1">
                  <Input
                    placeholder="Search location..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="h-12 border-slate-300"
                  />
                </div>

                <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Location" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Locations</SelectItem>
                    <SelectItem value="nairobi">Nairobi</SelectItem>
                    <SelectItem value="mombasa">Mombasa</SelectItem>
                    <SelectItem value="kisumu">Kisumu</SelectItem>
                    <SelectItem value="nakuru">Nakuru</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={selectedType} onValueChange={setSelectedType}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Property Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="apartment">Apartment</SelectItem>
                    <SelectItem value="house">House</SelectItem>
                    <SelectItem value="villa">Villa</SelectItem>
                    <SelectItem value="studio">Studio</SelectItem>
                    <SelectItem value="penthouse">Penthouse</SelectItem>
                    <SelectItem value="townhouse">Townhouse</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={priceRange} onValueChange={setPriceRange}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Price Range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Prices</SelectItem>
                    <SelectItem value="0-50000">Under KES 50K</SelectItem>
                    <SelectItem value="50000-100000">KES 50K - 100K</SelectItem>
                    <SelectItem value="100000-200000">KES 100K - 200K</SelectItem>
                    <SelectItem value="200000+">Above KES 200K</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button className="mt-4 h-12 w-full bg-primary text-base font-semibold hover:bg-primary/90 md:w-auto md:px-12">
                Search Properties
              </Button>
            </div>

            {/* Stats */}
            <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4">
              <div>
                <div className="text-3xl font-bold">350+</div>
                <div className="text-sm text-slate-300">Properties Listed</div>
              </div>
              <div>
                <div className="text-3xl font-bold">120+</div>
                <div className="text-sm text-slate-300">Happy Customers</div>
              </div>
              <div>
                <div className="text-3xl font-bold">50+</div>
                <div className="text-sm text-slate-300">Trusted Agents</div>
              </div>
              <div>
                <div className="text-3xl font-bold">15+</div>
                <div className="text-sm text-slate-300">Cities Covered</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Properties Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-slate-800">Available Properties</h2>
              <p className="text-slate-600">{properties.length} properties found</p>
            </div>
            <Select defaultValue="recommended">
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recommended">Recommended</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="newest">Newest First</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {properties.map((property) => (
              <div
                key={property.id}
                className="group overflow-hidden rounded-xl bg-white shadow-md transition-all hover:shadow-xl"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={property.image || "/placeholder.svg"}
                    alt={property.title}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                  {property.featured && (
                    <Badge className="absolute left-3 top-3 bg-primary hover:bg-primary/90">Featured</Badge>
                  )}
                  {property.verified && (
                    <Badge className="absolute right-3 top-3 bg-slate-800">
                      <svg className="mr-1 h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Verified
                    </Badge>
                  )}
                </div>

                <div className="p-5">
                  <div className="mb-2 flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-slate-800 text-balance">{property.title}</h3>
                      <p className="flex items-center gap-1 text-sm text-slate-600">
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                        </svg>
                        {property.location}
                      </p>
                    </div>
                  </div>

                  <div className="mb-4 flex items-center gap-4 text-sm text-slate-600">
                    <span className="flex items-center gap-1">
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                        />
                      </svg>
                      {property.beds} Beds
                    </span>
                    <span className="flex items-center gap-1">
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z"
                        />
                      </svg>
                      {property.baths} Baths
                    </span>
                    <span className="flex items-center gap-1">
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
                        />
                      </svg>
                      {property.size} sqft
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-t pt-4">
                    <div>
                      <div className="text-2xl font-bold text-primary">
                        {property.price}
                        <span className="text-sm font-normal text-slate-600">{property.period}</span>
                      </div>
                    </div>
                    <Button className="bg-slate-800 hover:bg-slate-900">View Details</Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Load More */}
          <div className="mt-12 text-center">
            <Button variant="outline" size="lg" className="border-slate-300 bg-transparent">
              Load More Properties
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-slate-800 to-slate-900 py-16 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold">Can't Find What You're Looking For?</h2>
          <p className="mb-8 text-lg text-slate-300">
            Contact our expert agents for personalized property recommendations
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Contact Our Agents
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-slate-900 bg-transparent"
            >
              Schedule a Viewing
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white py-8">
        <div className="container mx-auto px-4 text-center text-sm text-slate-600">
          <p>&copy; 2026 SafeRent Kenya. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
