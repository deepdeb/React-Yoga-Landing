import { useState } from "react"

// Testimonial profile images
const profile1 = 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80'
const profile2 = 'https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?auto=format&fit=crop&w=400&q=80'
const profile3 = 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=400&q=80'
const profile4 = 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80'
const profile5 = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'
const profile6 = 'https://images.unsplash.com/photo-1545996124-0501ebae84d0?auto=format&fit=crop&w=400&q=80'
const profile7 = 'https://images.unsplash.com/photo-1548142813-c348350df52b?auto=format&fit=crop&w=400&q=80'
const profile8 = 'https://images.unsplash.com/photo-1520813792240-56fc4a3765a7?auto=format&fit=crop&w=400&q=80'

const testimonials = [
    {
        img: profile1,
        name: "Anika T.",
        role: "Copywriter",
        quote: "Raj Yoga's morning sessions transformed my daily routine. I'm more focused and calm.",
    },
    {
        img: profile2,
        name: "Denver S.",
        role: "Dentist",
        quote: "The instructors here understand the true essence of yoga. I love the vibe.",
    },
    {
        img: profile3,
        name: "Brigette M.",
        role: "Health Blogger",
        quote: "I've practiced yoga at many places, but Raj Yoga's approach is truly holistic.",
    },
    {
        img: profile4,
        name: "Eric R.",
        role: "Software Engineer",
        quote: "Practicing yoga here helped relieve my back pain from long sitting hours.",
    },
    {
        img: profile5,
        name: "Sara D.",
        role: "Yoga Learner",
        quote: "I love the supportive community. It's my favorite part of the week!",
    },
    {
        img: profile6,
        name: "Chris J.",
        role: "Freelancer",
        quote: "Raj Yoga is peaceful and energizing. A perfect combo!",
    },
    {
        img: profile7,
        name: "Lina K.",
        role: "Dance Instructor",
        quote: "Blending yoga with music sessions here is a treat for the soul.",
    },
    {
        img: profile8,
        name: "Emily R.",
        role: "Fashion Designer",
        quote: "Among the yoga communities I've been in, Raj Yoga stands out...",
    }
];

const Testimonial = () => {
    const [activeIndex, setActiveIndex] = useState(testimonials.length - 1)
    const activeTestimonial = testimonials[activeIndex]

    return (
        <section className="py-24 px-[5%] relative bg-[#f9f9ff]" id="reviews">
            <div className="max-w-8xl mx-auto">
                <div className="text-center mb-12">
                    <span className="inline-block text-[0.9rem] font-semibold text-[#5a4fcf] uppercase tracking-[1px] mb-4">Voices of Change</span>
                    <h2 className="text-[2.5rem] bont-bold mb-4">Student Experiences</h2>
                    <p className="text-[#666666] max-w-150 mx-auto">See how our members have transformed their lives through yoga.</p>
                </div>

                <div className="flex items-center gap-12 mt-16 flex-col lg:flex-row">
                    <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 gap-8 order-2 md:order-1">
                        {testimonials.map((testimonial, index) => {
                            const isActive = index === activeIndex;
                            return (
                                <div
                                    key={index}
                                    onClick={() => setActiveIndex(index)}
                                    className={`relative group cursor-pointer transition-all duration-500 ease-in-out aspect-square rounded-full overflow-hidden ${isActive ? 'scale-110 z-10 ring-4 ring-[#5a4fcf] ring-offset-4 shadow-xl' : 'grayscale hover:grayscale-0 opacity-70 hover:opacity-100 shadow-md'}`}
                                >
                                    <img
                                        src={testimonial.img}
                                        alt={testimonial.name}
                                        className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
                                    />
                                </div>
                            )
                        })}
                    </div>

                    <div className="flex-1 bg-white p-10 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.05)] order-1 md:order-2 relative max-w-full">
                        <div className="w-24 h-24 rounded-full overflow-hidden mb-6">
                            <img src={activeTestimonial.img} alt={activeTestimonial.name} className="w-full h-full object-cover"/>
                        </div>
                        <blockquote className="text-[1.1rem] leading-[1.8] text-[#555555] mb-6 relative">{activeTestimonial.quote}</blockquote>
                        <div className="font-bold text-[#333333]">{activeTestimonial.name}<span className="block font-normal text-[0.9rem] text-[#777777] mt-1">{activeTestimonial.role}</span></div>
                        <div className="absolute -top-2 left-8 text-[5rem] text-[rgba(90,79,207,0.1)] font-serif">"</div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Testimonial