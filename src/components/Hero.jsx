const yogaImg2 = 'https://images.pexels.com/photos/8436842/pexels-photo-8436842.jpeg'

const Hero = () => {
  return (
    <section className="flex min-h-screen pt-24 flex-col md:flex-row">
        <div className="flex-1 p-10 md:p-20 flex flex-col justify-center">
            <span className="text-[0.9rem] font-semibold text-[#5a4fcf] uppercase tracking-[1px] mb-4">Mind-Body-Soul Balance</span>
            <h1 className="font-bold text-[3.5rem] leading-[1.2] mb-6">Achieve <span className="text-[#5a4fcf] relative">balance</span> in mind, body and soul.</h1>
            <style>{`/* underline highlight for hero span */ .hero-span-after::after{}`}</style>
            <p className="text-[1.1rem] text-[#666666] max-w-125 mb-10">Our holistic approach combines ancient wisdom with modern techniques to help you find your center.</p>
            <div className="flex gap-4">
                <a href="#classes" className="bg-[#5a4fcf] text-white px-8 py-4 rounded-full font-medium text-[1rem] shadow-[0_4px_15px_rgba(90,79,207,0.3)] hover:bg-[#4a3fb8] hover:shadow-[0_6px_20px_rgba(90,79,207,0.4)] transition-all">Start Today</a>
                <a href="#about" className="bg-transparent text-[#5a4fcf] px-8 py-4 rounded-full font-medium text-[1rem] border border-[#5a4fcf hover:bg-[#eee9ff] transition-all">Learn More</a>
            </div>
        </div>

        <div className="flex-1 bg-cover bg-center relative min-h-100 md:min-h-0" style={{ backgroundImage: `url(${yogaImg2})` }}>
        </div>
    </section>
  )
}

export default Hero