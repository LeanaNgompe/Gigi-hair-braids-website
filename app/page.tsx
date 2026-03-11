import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-bronze-50">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none font-serif text-bronze-900">
                Elegant Hair Braiding by Gigi
              </h1>
              <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">
                Experience the art of hair braiding. Styles that protect your hair and express your beauty.
              </p>
            </div>
            <div className="space-x-4">
              <Link href="/booking">
                <Button className="bg-bronze-600 hover:bg-bronze-700 text-white" size="lg">Book Appointment</Button>
              </Link>
              <Link href="/gallery">
                <Button variant="outline" size="lg">View Gallery</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-white">
        <div className="container px-4 md:px-6">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-center mb-12 font-serif text-bronze-900">Popular Styles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Service Card 1 */}
            <div className="flex flex-col items-center space-y-2 border p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="h-48 w-full bg-bronze-100 rounded-md mb-4 flex items-center justify-center text-bronze-400">
                [Image Placeholder]
              </div>
              <h3 className="text-xl font-bold">Knotless Braids</h3>
              <p className="text-center text-gray-500">Seamless and pain-free braiding technique.</p>
              <p className="font-semibold text-bronze-600">Starting at $180</p>
            </div>
             {/* Service Card 2 */}
            <div className="flex flex-col items-center space-y-2 border p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="h-48 w-full bg-bronze-100 rounded-md mb-4 flex items-center justify-center text-bronze-400">
                [Image Placeholder]
              </div>
              <h3 className="text-xl font-bold">Box Braids</h3>
              <p className="text-center text-gray-500">Classic, versatile, and protective.</p>
               <p className="font-semibold text-bronze-600">Starting at $150</p>
            </div>
             {/* Service Card 3 */}
            <div className="flex flex-col items-center space-y-2 border p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow">
               <div className="h-48 w-full bg-bronze-100 rounded-md mb-4 flex items-center justify-center text-bronze-400">
                [Image Placeholder]
              </div>
              <h3 className="text-xl font-bold">Cornrows</h3>
              <p className="text-center text-gray-500">Intricate designs and neat lines.</p>
               <p className="font-semibold text-bronze-600">Starting at $80</p>
            </div>
          </div>
          <div className="flex justify-center mt-10">
            <Link href="/services">
                <Button variant="outline" className="border-bronze-200 text-bronze-700 hover:bg-bronze-50">View All Services</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-bronze-50">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
             <div className="h-80 w-full bg-bronze-200 rounded-xl flex items-center justify-center text-bronze-500">
                [Gigi's Photo Placeholder]
              </div>
            <div className="space-y-4">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-serif text-bronze-900">Meet Gigi</h2>
              <p className="text-gray-500 md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed">
                With over 10 years of experience, I am passionate about creating beautiful, protective hairstyles that enhance your natural beauty. Every braid is crafted with care and precision to ensure you leave feeling confident and looking your best.
              </p>
              <Link href="/about">
                 <Button variant="link" className="text-bronze-700 p-0 h-auto font-semibold">Read More About Me &rarr;</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      {/* Testimonials */}
       <section className="w-full py-12 md:py-24 lg:py-32 bg-white">
        <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-center mb-12 font-serif text-bronze-900">Client Love</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="p-6 bg-bronze-50 rounded-lg">
                    <p className="italic text-gray-600 mb-4">"Gigi is the best! My braids are always neat and last so long. She is very professional and fast."</p>
                    <p className="font-bold text-bronze-800">- Sarah J.</p>
                </div>
                 <div className="p-6 bg-bronze-50 rounded-lg">
                    <p className="italic text-gray-600 mb-4">"I love the atmosphere and the service. Highly recommend for anyone looking for quality braids."</p>
                    <p className="font-bold text-bronze-800">- Michelle K.</p>
                </div>
                 <div className="p-6 bg-bronze-50 rounded-lg">
                    <p className="italic text-gray-600 mb-4">"Hands down the best braiding experience I've had. Gentle on my edges and exactly what I wanted."</p>
                    <p className="font-bold text-bronze-800">- Amanda R.</p>
                </div>
            </div>
        </div>
       </section>

      {/* CTA */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-bronze-900 text-white text-center">
         <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-6 font-serif">Ready to Transform Your Look?</h2>
            <p className="mx-auto max-w-[600px] text-bronze-100 mb-8 md:text-lg">
              Book your appointment today and let's create something beautiful together.
            </p>
            <Link href="/booking">
                <Button className="bg-white text-bronze-900 hover:bg-bronze-100" size="lg">Book Now</Button>
            </Link>
         </div>
      </section>
    </div>
  )
}
