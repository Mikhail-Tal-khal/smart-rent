import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Shield, FileCheck, CreditCard } from "lucide-react"

export function SecurityPackage() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center text-balance">
          Our Security Package Protects You
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Comprehensive protection for both landlords and tenants throughout the rental process
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <Card className="text-center">
            <CardContent className="pt-8 pb-8">
              <div className="flex justify-center mb-4">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <FileCheck className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3">Secure Contracts</h3>
              <p className="text-sm text-muted-foreground text-pretty">
                Our legal experts have created specialized rental agreements so you can feel secure and not miss any
                important details.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="pt-8 pb-8">
              <div className="flex justify-center mb-4">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3">Fraud-Free</h3>
              <p className="text-sm text-muted-foreground text-pretty">
                SafeRent Kenya handles all payments and deposits, minimizing the risk of fraud and ensuring secure
                transactions.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="pt-8 pb-8">
              <div className="flex justify-center mb-4">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <CreditCard className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3">Insurance Coverage</h3>
              <p className="text-sm text-muted-foreground text-pretty">
                For peace of mind, we have tailored insurance that covers what your home insurance doesn't cover.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <Button size="lg" variant="outline">
            Learn More About Our Security Package
          </Button>
        </div>
      </div>
    </section>
  )
}
