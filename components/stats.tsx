import { Users, Home, MapPin } from "lucide-react"

export function Stats() {
  return (
    <section className="py-12 border-b border-border bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center">
            <Users className="h-8 w-8 text-primary mb-2" />
            <p className="text-3xl font-bold">10,457</p>
            <p className="text-sm text-muted-foreground">Property Seekers</p>
          </div>
          <div className="flex flex-col items-center">
            <Home className="h-8 w-8 text-primary mb-2" />
            <p className="text-3xl font-bold">716</p>
            <p className="text-sm text-muted-foreground">Available Properties</p>
          </div>
          <div className="flex flex-col items-center">
            <MapPin className="h-8 w-8 text-primary mb-2" />
            <p className="text-3xl font-bold">15+</p>
            <p className="text-sm text-muted-foreground">Cities Covered</p>
          </div>
        </div>
      </div>
    </section>
  )
}
