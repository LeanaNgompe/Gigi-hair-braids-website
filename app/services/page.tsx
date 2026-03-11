import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

const services = [
  {
    name: "Knotless Braids (Small)",
    description: "Small parting knotless braids. Hair included (colors 1B, 2, 4).",
    price: 220,
    duration: "6 hours",
    features: ["Hair Included", "Shampoo & Blow dry optional", "Lightweight"],
  },
  {
    name: "Knotless Braids (Medium)",
    description: "Medium parting knotless braids. Hair included (colors 1B, 2, 4).",
    price: 180,
    duration: "5 hours",
    features: ["Hair Included", "Classic Look", "Versatile"],
  },
  {
    name: "Knotless Braids (Large)",
    description: "Large parting knotless braids. Hair included (colors 1B, 2, 4).",
    price: 150,
    duration: "3.5 hours",
    features: ["Hair Included", "Quick Install", "Chunky Look"],
  },
  {
    name: "Boho Knotless (Add-on)",
    description: "Curly human hair pieces added to knotless braids for a bohemian look.",
    price: 40,
    duration: "+1 hour",
    features: ["Human Hair Curls", "Flowy Finish"],
  },
  {
    name: "Soft Locs",
    description: "Distressed or soft faux locs installed individually.",
    price: 180,
    duration: "4 hours",
    features: ["Hair Included", "Natural Look", "Low Tension"],
  },
  {
    name: "Stitch Braids (Feed-in)",
    description: "Neat stitch cornrows with feed-in hair.",
    price: 90,
    duration: "2 hours",
    features: ["Clean Parts", "Long Lasting", "Up to 6 braids"],
  },
]

export default function ServicesPage() {
  return (
    <div className="container py-12 md:py-24">
      <div className="flex flex-col items-center text-center space-y-4 mb-12">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-serif text-bronze-900">Our Services & Pricing</h1>
        <p className="max-w-[700px] text-gray-500 md:text-xl">
          All services include hair (standard colors). A $30 non-refundable deposit is required to secure your appointment.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div key={index} className="flex flex-col rounded-lg border bg-card text-card-foreground shadow-sm hover:shadow-md transition-shadow">
            <div className="p-6 flex flex-col items-start space-y-4 flex-1">
              <div>
                <h3 className="text-2xl font-bold text-bronze-800">{service.name}</h3>
                <div className="mt-2 text-3xl font-bold text-bronze-600">${service.price}</div>
                <p className="text-sm text-gray-500 font-medium">{service.duration}</p>
              </div>
              <p className="text-gray-500">{service.description}</p>
              <ul className="grid gap-2 py-4">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                    <Check className="h-4 w-4 text-bronze-500" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-6 pt-0 mt-auto">
              <Link href="/booking" className="w-full">
                <Button className="w-full bg-bronze-600 hover:bg-bronze-700 text-white">Book Now</Button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
