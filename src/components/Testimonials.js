function Testimonials() {
    return (
        <div>
            <section className="py-12 px-6 bg-white">
                <h2 className="text-3xl lg:text-5xl font-condiment font-bold text-center text-yellow-600 mb-8">What Our Clients Say</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                    <div className="p-6 bg-gray-100 border border-yellow-400 rounded-lg  shadow-md shadow-yellow-600">
                        <p className="italic text-gray-700 mb-4">
                            "Crossed the $1M mark in 90 days with their elite advisory – a true game-changer!"
                        </p>
                        <p className="font-semibold text-yellow-600">- Fahad Siddque, Founder</p>
                    </div>
                    <div className="p-6 bg-gray-100 border border-yellow-400 rounded-lg  shadow-md shadow-yellow-600">
                        <p className="italic text-gray-700 mb-4">
                            "Scaled to ₹1 crore in months; the systems are unmatched."
                        </p>
                        <p className="font-semibold text-yellow-600">- Agrika Khatri, Founder</p>
                    </div>
                    <div className="p-6 bg-gray-100 border border-yellow-400 rounded-lg  shadow-md shadow-yellow-600">
                        <p className="italic text-gray-700 mb-4">
                            "India’s #1 Business Coach – helped me dominate my market."
                        </p>
                        <p className="font-semibold text-yellow-600">- Vipul N Gupta, Entrepreneur</p>
                    </div>
                    <div className="p-6 bg-gray-100 border border-yellow-400 rounded-lg  shadow-md shadow-yellow-600">
                        <p className="italic text-gray-700 mb-4">
                            "Proven scale with 0% ad spend – revolutionary!"
                        </p>
                        <p className="font-semibold text-yellow-600">- Sanjay Kathuria, Coach</p>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Testimonials;