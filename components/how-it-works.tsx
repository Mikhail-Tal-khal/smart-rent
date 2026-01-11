import { Button } from "@/components/ui/button"
import { UserPlus, Search, Calendar, FileSignature } from "lucide-react"

const steps = [
  {
    icon: UserPlus,
    title: "Create Your Profile",
    description: "Build a personal profile and describe why you're looking for accommodation",
  },
  {
    icon: Search,
    title: "Find Your Match",
    description: "Browse properties that match your preferences and book a viewing",
  },
  {
    icon: Calendar,
    title: "Schedule a Viewing",
    description: "After viewing, SafeRent Kenya contacts both parties to confirm details",
  },
  {
    icon: FileSignature,
    title: "Sign the Contract",
    description: "A customized agreement is created based on your needs. Sign and move in!",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center text-balance">Quick Path to Your Dream Home</h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Our streamlined process makes finding and securing your perfect rental simple and stress-free
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {steps.map((step, idx) => {
            const Icon = step.icon
            return (
              <div key={idx} className="relative">
                <div className="text-center">
                  <div className="flex justify-center mb-4">
                    <div className="h-20 w-20 rounded-full bg-primary text-primary-foreground flex items-center justify-center relative">
                      <Icon className="h-10 w-10" />
                      <div className="absolute -top-2 -right-2 h-8 w-8 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-sm font-bold">
                        {idx + 1}
                      </div>
                    </div>
                  </div>
                  <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground text-pretty">{step.description}</p>
                </div>
                {idx < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-border" />
                )}
              </div>
            )
          })}
        </div>

        <div className="text-center">
          <Button size="lg">Create Your Search Profile</Button>
        </div>
      </div>
    </section>
  )
}
