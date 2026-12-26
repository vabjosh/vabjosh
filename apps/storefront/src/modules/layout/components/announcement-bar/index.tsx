const announcements = [
  { icon: "🚚", text: "Free Shipping on Orders Above ₹2,999" },
  { icon: "↩️", text: "Easy Returns within 7 Days" },
  { icon: "✓", text: "Authentic Handloom & Silk Collection" },
  { icon: "🔒", text: "Secure Payments · UPI, Cards & COD" },
]

export default function AnnouncementBar() {
  return (
    <div className="bg-tantu-purple-700 text-white text-xs overflow-hidden">
      {/* Desktop: static */}
      <div className="hidden sm:flex items-center justify-center gap-6 py-1.5 px-4">
        {announcements.map((a, i) => (
          <span key={i} className="flex items-center gap-1.5 whitespace-nowrap">
            <span className="text-tantu-gold-400 text-[10px]">{a.icon}</span>
            <span className="tracking-wide">{a.text}</span>
            {i < announcements.length - 1 && (
              <span className="text-tantu-purple-400 ml-6">|</span>
            )}
          </span>
        ))}
      </div>
      {/* Mobile: scrolling marquee */}
      <div className="sm:hidden py-1.5 overflow-hidden">
        <div className="animate-marquee flex whitespace-nowrap">
          {[...announcements, ...announcements].map((a, i) => (
            <span key={i} className="flex items-center gap-1.5 mx-6">
              <span className="text-tantu-gold-400 text-[10px]">{a.icon}</span>
              <span className="tracking-wide">{a.text}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
