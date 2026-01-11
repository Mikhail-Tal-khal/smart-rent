import { Badge } from "@/components/ui/badge"
import { CheckCircle, Bitcoin as Button } from "lucide-react"

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-slate-500 via-slate-600 to-slate-700 py-32 md:py-40 overflow-hidden">
      {/* Background Image Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{
          backgroundImage: "url('/modern-apartment-nairobi.jpg')",
          mixBlendMode: "overlay",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          <Badge className="mb-6 bg-white/20 text-white border-white/30 backdrop-blur-sm" variant="secondary">
            <CheckCircle className="h-3 w-3 mr-1" />
            We have listed 300k+ properties
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white text-balance leading-tight">
            Find your ideal home and start your best deal with our expertise
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-12 max-w-2xl text-pretty">
            Discover a seamless journey in finding your ideal property with our expert guidance and innovative tools
          </p>

          {/* Stats */}
          <div className="flex gap-8 mb-12 text-white">
            <div>
              <div className="text-3xl font-bold">350k+</div>
              <div className="text-sm text-white/80">Properties listed</div>
            </div>
            <div>
              <div className="text-3xl font-bold">120k+</div>
              <div className="text-sm text-white/80">Happy Customers</div>
            </div>
          </div>

          {/* Search Box */}
          <div className="bg-white rounded-2xl p-6 shadow-2xl">
            <div className="flex gap-4 mb-6 border-b">
              <button className="pb-3 px-4 font-medium text-gray-900 border-b-2 border-gray-900">Buy</button>
              <button className="pb-3 px-4 font-medium text-gray-500 hover:text-gray-900">Sell</button>
              <button className="pb-3 px-4 font-medium text-gray-500 hover:text-gray-900">Rent</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="text-xs font-medium text-gray-600 mb-2 block">Location</label>
                <select className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white">
                  <option>Lisbon, Portugal</option>
                  <option>Nairobi, Kenya</option>
                  <option>Mombasa, Kenya</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 mb-2 block">Type</label>
                <select className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white">
                  <option>Mansión</option>
                  <option>Apartment</option>
                  <option>Villa</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 mb-2 block">Price</label>
                <select className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white">
                  <option>10,000 - 82,000</option>
                  <option>50,000 - 100,000</option>
                </select>
              </div>
              <div className="flex items-end">
                <Button className="w-full bg-gray-900 hover:bg-gray-800 text-white rounded-lg h-10">
                  Search Properties
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
