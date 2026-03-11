export default function PoliciesPage() {
  return (
    <div className="container py-12 md:py-24 max-w-4xl">
      <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-serif text-bronze-900 mb-8 text-center">Booking Policies</h1>
      
      <div className="space-y-8">
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-bronze-800">Deposits</h2>
          <p className="text-gray-600">
            A non-refundable deposit of <strong>$30</strong> is required to secure your appointment. This goes towards the total cost of your service. The remaining balance must be paid in Cash or Zelle.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-bronze-800">Late Policy</h2>
          <p className="text-gray-600">
            Please be on time. There is a <strong>15-minute grace period</strong>. After 15 minutes, a $15 late fee will be added. After 20 minutes, your appointment may be cancelled or rescheduled depending on availability.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-bronze-800">Cancellations & Rescheduling</h2>
          <p className="text-gray-600">
            Cancellations must be made at least <strong>48 hours</strong> in advance to transfer your deposit to a new date (one time only). Cancellations within 24 hours will forfeit the deposit.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-bronze-800">Hair Prep</h2>
          <p className="text-gray-600">
            Please come with your hair <strong>washed, blow-dried, and product-free</strong>. If you need a wash and blow-dry, please select it as an add-on when booking. Detangling fees may apply for matted hair.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-bronze-800">Guests</h2>
          <p className="text-gray-600">
            No extra guests or children are allowed unless they are also being serviced. Space is limited.
          </p>
        </section>
      </div>
    </div>
  )
}
