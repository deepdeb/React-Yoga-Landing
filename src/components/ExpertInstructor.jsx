const instructors = [
    {
        img: 'https://images.pexels.com/photos/6648534/pexels-photo-6648534.jpeg',
        name: "Ivan Carter",
        specialization: "Hatha & Ashtanga Specialist",
        badge: "500+ hours certified",
        description: "With 8 years of teaching experience, Ivan focuses on alignment and breath awareness.",
        tags: ["Beginners", "Advanced"]
    },
    {
        img: 'https://images.unsplash.com/photo-1552196563-55cd4e45efb3?auto=format&fit=crop&w=600&q=80',
        name: "Monica Alexandro",
        specialization: "Kundalini & Meditation",
        badge: "Meditation Expert",
        description: "Monica combines traditional yoga with modern mindfulness techniques for holistic wellness.",
        tags: ["Meditation", "All Levels"]
    },
    {
        img: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?auto=format&fit=crop&w=600&q=80',
        name: "Maya Reddy",
        specialization: "Vinyasa & Restorative Yoga",
        badge: "RYT Certified",
        description: "Maya's healing approach helps students find balance through gentle flows and restorative poses.",
        tags: ["Therapeutic", "Women's Health"]
    }
]

const ExpertInstructor = () => {
    return (
        <section className="py-24 px-[5%] bg-white" id="trainers">
            <div className="max-w-8xl mx-auto">
                <div className="text-center mb-16">
                    <span className="inline-block mb-4 text-[0.9rem] font-semibold text-[#5a4fcf] uppercase tracking-[1px]">Our Guides</span>
                    <h2 className="text-[2.5rem] font-bold mb-4">Meet Our Instructors</h2>
                    <p className="text-[#666666] max-w-150 mx-auto">Learn from certified yoga experts with years of experience and deep spiritual knowledge.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-16">
                    {/* Instructor card */}
                    {instructors.map((instructor, index) => (
                        <div key={index} className="group bg-[#f9f9ff] rounded-2xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.05)] transition-all hover:transform hover:shadow-[0_15px_40px_rgba(0,0,0,0.1)]">
                            <div className="h-72 relative overflow-hidden">
                                <img
                                    src={instructor.img}
                                    alt={instructor.name}
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full">
                                    <span className="text-[#5a4fcf font-medium text-sm">{instructor.badge}</span>
                                </div>
                            </div>

                            <div className="p-6">
                                <h3 className="text-[1.5rem] font-bold mb-1 text-[#333333]">{instructor.name}</h3>
                                <p className="text-[#5a4fcf] font-medium mb-4">{instructor.specialization}</p>
                                <p className="text-[#666666] mb-6">{instructor.description}</p>
                                <div className="flex items-center justify-between">
                                    <a href="#" className="text-[#5a4fcf] font-medium text-sm hover:underline">View schedule</a>
                                    <div className="flex gap-2">
                                        {instructor.tags.map((tag, index) => (
                                            <span key={index} className="text-xs bg-[#f0f0ff] text-[#5a4fcf] px-3 py-1 rounded-full" >{tag}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Join Team CTA  */}
                <div className="rounded-2xl overflow-hidden transition-all bg-linear-to-br from-[#5a4fcf] to-[#8a7cff] text-white shadow-[0_10px_30px_rgba(0,0,0,0.05)] relative">
                    <div className="h-72 bg-cover bg-center opacity-[0.2]" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1549576490-b0b4831ef60a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80)' }}></div>
                    <div className="absolute inset-0 flex flex-col justify-center items-center p-8 text-center">
                        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-6">
                            <span className="text-2xl">+</span>
                        </div>
                        <h3 className="text-[1.5rem] font-bold mb-3">Join Our Team</h3>
                        <p className="mb-6 opacity-90">Passionate about yoga? We're always looking for dedicated instructors.</p>
                        <a href="#" className="inline-block bg-white text-[#5a4fcf] px-6 py-3 rounded-4xl font-medium transition-all hover:bg-[#f0f0ff]">Apply Now</a>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ExpertInstructor