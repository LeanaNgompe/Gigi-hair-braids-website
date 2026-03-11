import { Button } from "@/components/ui/button"

export default function BookingPage() {
  return (
    <div className="container py-12 md:py-24 flex flex-col items-center text-center">
       <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-serif text-bronze-900 mb-6">Book Your Appointment</h1>
       <p className="max-w-[700px] text-gray-500 md:text-xl mb-8">
          Ready to get slayed? Click the button below to view my availability and book your slot.
          Please read our policies before booking.
       </p>
       
       <div className="bg-bronze-50 p-8 rounded-lg border border-bronze-200 max-w-md w-full">
          <p className="mb-6 text-bronze-800 font-medium">
             A $30 non-refundable deposit is required.
          </p>
          <Button size="lg" className="w-full bg-bronze-600 hover:bg-bronze-700 text-white text-lg h-12">
            Schedule on Calendly
          </Button>
       </div>
    </div>
  )
}
