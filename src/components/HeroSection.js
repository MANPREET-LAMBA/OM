function HeroSection(){
    return(
        <div>
            <section id="home" className="relative h-80 md:h-screen flex items-center justify-center bg-gray-100 overflow-hidden">
        <div style={{ display: "flex", justifyContent: "center" }}>
      <iframe
        src="https://www.instagram.com/reel/DMXudbkOcAF/embed"
        width="400"
        height="480"
        frameBorder="0"
        scrolling="no"
        allowTransparency="true"
        allow="encrypted-media"
        title="Instagram Reel"
      ></iframe>
    </div>
        {/* <div className="relative z-10 text-center px-4">
          <h2 className="text-3xl md:text-7xl font-Vollkorn font-extrabold text-white mb-6 drop-shadow-lg">
            Unlock Elite Growth Today
          </h2>
          <button className="bg-yellow-600 text-white px-6 py-3 rounded-md text-lg hover:bg-yellow-700 transition">
            Book Appointment Now
          </button>
        </div>
        <div className="absolute inset-0 bg-black opacity-30"></div> Overlay for better text visibility */}
      </section>
        </div>
    )
}

export default HeroSection;