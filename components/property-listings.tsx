import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Bed } from "lucide-react"
import Link from "next/link"

const cities = [
  { name: "Nairobi", count: 342, slug: "nairobi" },
  { name: "Mombasa", count: 101, slug: "mombasa" },
  { name: "Kisumu", count: 26, slug: "kisumu" },
]

const properties = [
  {
    city: "Nairobi",
    area: "Westlands",
    street: "Mpaka Road",
    price: "KSh 85,000",
    size: "65m²",
    rooms: "2 Bedroom",
    available: "Feb 26 - Indefinite",
    image: "/modern-apartment-nairobi.jpg",
  },
  {
    city: "Nairobi",
    area: "Kilimani",
    street: "Dennis Pritt Road",
    price: "KSh 55,000",
    size: "45m²",
    rooms: "1 Bedroom",
    available: "Jan 26 - Dec 26",
    image: "/cozy-apartment-kenya.jpg",
  },
  {
    city: "Mombasa",
    area: "Nyali",
    street: "Links Road",
    price: "KSh 72,000",
    size: "70m²",
    rooms: "3 Bedroom",
    available: "Feb 26 - Feb 27",
    image: "/beach-apartment-mombasa.jpg",
  },
  {
    city: "Kisumu",
    area: "Milimani",
    street: "Oginga Odinga Road",
    price: "KSh 45,000",
    size: "55m²",
    rooms: "2 Bedroom",
    available: "Mar 26 - Indefinite",
    image: "/lakeside-apartment-kisumu.jpg",
  },
]

export function PropertyListings() {
  return (
    <section id="properties" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Updated section title styling */}
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center text-balance text-gray-900">
          Explore our latest property
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Browse through our carefully curated selection of properties across Kenya
        </p>

        {/* Filter Tabs */}
        {/* Added modern filter tabs with rounded black buttons */}
        <div className="flex flex-wrap gap-3 mb-12 justify-center">
          <button className="px-6 py-2 bg-gray-900 text-white rounded-full text-sm font-medium hover:bg-gray-800 transition-colors">
            All Type
          </button>
          <button className="px-6 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors">
            Industrial House
          </button>
          <button className="px-6 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors">
            Apartment
          </button>
          <button className="px-6 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors">
            Villa
          </button>
          <button className="px-6 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors">
            Duplex
          </button>
          <button className="px-6 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors">
            Warehouse
          </button>
          <button className="px-6 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors">
            Resort
          </button>
        </div>

        {/* Property Cards */}
        {/* Updated property cards with cleaner design and better spacing */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {properties.map((property, idx) => (
            <Card
              key={idx}
              className="overflow-hidden hover:shadow-xl transition-all border border-gray-200 rounded-2xl group"
            >
              <div className="h-48 bg-gray-100 relative overflow-hidden">
                <img
                  src={property.image || "/placeholder.svg"}
                  alt={`${property.street}, ${property.area}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{property.price}</p>
                    <p className="font-semibold text-gray-900 mt-2">{property.street}</p>
                  </div>
                  <Button size="sm" variant="outline" className="text-sm rounded-lg border-gray-200 bg-transparent">
                    View Detail
                  </Button>
                </div>
                <p className="text-sm text-gray-500 mb-3">
                  {property.area}, {property.city}
                </p>
                <div className="flex items-center gap-4 text-xs text-gray-500 pt-3 border-t border-gray-100">
                  <div className="flex items-center gap-1">
                    <Bed className="h-3.5 w-3.5" />
                    <span>{property.rooms}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span>{property.size}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Link href="/find-property">
            <Button size="lg" className="bg-primary hover:bg-primary/90 rounded-lg px-8">
              Browse All Properties
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
