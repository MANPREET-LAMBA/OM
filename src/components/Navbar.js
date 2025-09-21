function Navbar() {
    return (
        <div>
            <nav className="bg-white shadow-md py-4 px-6 flex items-center justify-between md:justify-start sticky top-0 z-20">
        {/* Logo */}
        <div className="text-2xl font-bold text-yellow-600">YourLogo</div>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-8 mx-auto">
          <a href="#home" className="text-gray-700 hover:text-yellow-600 font-medium">Home</a>
          <a href="#about" className="text-gray-700 hover:text-yellow-600 font-medium">About Us</a>
          <a href="#services" className="text-gray-700 hover:text-yellow-600 font-medium">Our Services</a>
          <a href="#contact" className="text-gray-700 hover:text-yellow-600 font-medium">Contact Us</a>
        </div>

        {/* Button (visible on both mobile and desktop) */}
        <button className="bg-yellow-600 text-white px-4 py-2 rounded-md hover:bg-yellow-700 transition">
          Book Appointment
        </button>
      </nav>
        </div>
    )
}

export default Navbar;