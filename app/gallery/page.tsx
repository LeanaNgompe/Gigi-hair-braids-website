export default function GalleryPage() {
  const images = Array.from({ length: 9 }).map((_, i) => i);

  return (
    <div className="container py-12 md:py-24">
      <div className="flex flex-col items-center text-center space-y-4 mb-12">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-serif text-bronze-900">Our Gallery</h1>
        <p className="max-w-[700px] text-gray-500 md:text-xl">
          Check out our latest work and get inspired for your next style.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {images.map((i) => (
          <div key={i} className="aspect-square bg-bronze-100 rounded-lg overflow-hidden relative group">
             <div className="absolute inset-0 flex items-center justify-center text-bronze-300 font-bold text-2xl">
               Image {i + 1}
             </div>
             {/* Overlay */}
             <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white font-medium">View Style</span>
             </div>
          </div>
        ))}
      </div>
    </div>
  )
}
