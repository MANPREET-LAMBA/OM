import goldenPattern from "./image/pattrengolden.jpeg";

function About(){
    return(
        <div className="px-6">
            <section id="about" className="py-12  rounded-lg bg-gradient-to-r from-yellow-400 to-yellow-600">
        <h2 className="text-5xl text-white font-condiment font-extrabold text-center text-transparent mb-8 bg-clip-text  "  >About Us</h2>
        <p className="px-4 text-white text-justify lg:text-center max-w-3xl mx-auto text-lg">
          We empower elite infopreneurs and business owners with battle-tested systems to scale fast, maintain lean operations, and achieve 70%+ profit margins. Drawing from $50M+ in proven frameworks, we're your trusted advisory for dominating the digital space.
        </p>
      </section>
        </div>
    )
}

export default About;