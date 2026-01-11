import { Button } from "@/components/ui/button"
import { Shield } from "lucide-react"
import Link from "next/link"
import { Hero } from "@/components/hero"
import { Stats } from "@/components/stats"
import { PropertyListings } from "@/components/property-listings"
import { SecurityPackage } from "@/components/security-package"
import { HowItWorks } from "@/components/how-it-works"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Shield className="h-7 w-7 text-primary" />
              <span className="font-bold text-xl text-gray-900">SafeRent Kenya</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <Link
                href="#properties"
                className="text-sm font-medium text-gray-700 hover:text-primary transition-colors"
              >
                Find Property
              </Link>
              <Link
                href="#landlords"
                className="text-sm font-medium text-gray-700 hover:text-primary transition-colors"
              >
                For Landlords
              </Link>
              <Link
                href="#how-it-works"
                className="text-sm font-medium text-gray-700 hover:text-primary transition-colors"
              >
                How It Works
              </Link>
              <Link href="#about" className="text-sm font-medium text-gray-700 hover:text-primary transition-colors">
                About Us
              </Link>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/signin">
                <Button variant="ghost" size="sm" className="text-gray-700">
                  Login
                </Button>
              </Link>
              <Link href="/register">
                <Button size="sm" className="bg-primary hover:bg-primary/90">
                  Register
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-16">
        <Hero />
        <Stats />
        <PropertyListings />
        <SecurityPackage />
        <HowItWorks />

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">Ready to Find Your Dream Home?</h2>
            <p className="text-lg mb-8 max-w-2xl mx-auto text-primary-foreground/90">
              Join thousands of Kenyans who trust SafeRent Kenya for secure, hassle-free rental experiences
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary">
                Browse Properties
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              >
                List Your Property
              </Button>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </div>
  )
}
