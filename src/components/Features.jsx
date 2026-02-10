const yogaImg2 = 'https://images.pexels.com/photos/8436842/pexels-photo-8436842.jpeg'
const yogaImg3 = 'https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&w=1200&q=80'
const yogaImg4 = 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=80'

const Features = () => {
    return (
        <section className="py-24 px-[5%] bg-[#f9f9ff]">
            <div className="text-center mb-12">
                <span className="inlin-block text-[0.9rem] font-semibold text-[#5a4fcf] uppercase tracking-[1px] mb-4">Our Benefits</span>
                <h2>Transform Your Practice</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {/* card 1  */}
                <div className="bg-white rounded-2xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.05)] transition-all hover:transform hover:-translate-y-2.5 hover:shadow-[0_15px_40px_rgba(0,0,0,0.1)]">
                    <div className="h-72 bg-cover bg-center" style={{ backgroundImage: `url(${yogaImg3})` }}></div>
                    <div className="p-6">
                        <h3 className="text-[1.5rem] mb-3 text-[#333333]">Improved Flexibility</h3>
                        <p className="text-[#666666] mb-6">Gently increase your range of motion with guided poses and stretches.</p>
                        <a href="#" className="inline-flex text-center text-[#5a4fcf] font-medium no-underline transition-all">View video<span className="ml-2 transition-transform">→</span></a>
                    </div>
                </div>
                {/* card 2  */}
                <div className="bg-white rounded-2xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.05)] transition-all hover:transform hover:-translate-y-2.5 hover:shadow-[0_15px_40px_rgba(0,0,0,0.1)]">
                    <div className="h-72 bg-cover bg-center" style={{ backgroundImage: `url(${yogaImg4})` }}></div>
                    <div className="p-6">
                        <h3 className="text-[1.5rem] mb-3 text-[#333333]">Stress Reduction</h3>
                        <p className="text-[#666666] mb-6">Learn breathing techniques to calm your mind and reduce anxiety.</p>
                        <a href="#" className="inline-flex text-center text-[#5a4fcf] font-medium no-underline transition-all">View video<span className="ml-2 transition-transform">→</span></a>
                    </div>
                </div>
                {/* card 3  */}
                <div className="rounded-2xl overflow-hidden transition-all bg-[#5a4fcf] text-white shadow-[0_10px_30px_rgba(0,0,0,0.5) hover:transform hover:-translate-y-2.5 hover:shadow-[0_15px_40px_rgba(0,0,0,0.1)]">
                    <div className="h-72 bg-cover bg-center" style={{ backgroundImage: `url(${yogaImg2})` }}></div>
                    <div className="p-6">
                        <h3 className="text-[1.5rem] mb-3">Join Our Community</h3>
                        <p className="mb-6">Experience the power of group energy in our welcoming classes.</p>
                        <a href="#" className="inline-block bg-white text-[#5a4fcf] px-6 py-3 rounded-xl font-medium transition-all hover:bg-[#f0f0ff]">Get started</a>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Features