export default function AboutPage() {
  return (
    <div className="container py-12 md:py-24">
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
        <div className="h-[500px] w-full bg-bronze-200 rounded-xl flex items-center justify-center text-bronze-500">
          [Gigi's Photo Placeholder]
        </div>
        <div className="space-y-4">
          <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-serif text-bronze-900">About Gigi</h1>
          <p className="text-gray-500 md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed">
            Welcome to Gigi Hair Braids! I am a passionate hair braider with over a decade of experience in protective styling. My journey began...
          </p>
          <p className="text-gray-500 md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed">
            I specialize in Knotless Braids, Box Braids, and Faux Locs. My goal is to provide not just a hairstyle, but a confidence boost. I take pride in my neat parts, tension-free technique, and speed.
          </p>
          <p className="text-gray-500 md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed">
            When you sit in my chair, you are guaranteed professional service in a comfortable environment.
          </p>
        </div>
      </div>
    </div>
  )
}
