import yogaLogo from '../assets/logos/logo.png'

const Footer = () => {
    return (
        <footer className='bg-[#1a1a2e] text-white py-16 px-[5%]'>
            <div className='flex flex-wrap justify-around mb-12'>
                <div className='flex items-center gap-3 mb-6'>
                    <div className='w-10 h-10 overflow-hidden'>
                        <img src={yogaLogo} alt="Raj Yoga" className='w-full scale-110 rounded-lg object-cover' />
                    </div>
                    <span className='font-bold text-[1.25rem]'>RAJ YOGA</span>
                </div>

                <div className='flex flex-wrap gap-20 md:gap-30'>
                    <div>
                        <h4 className='text-[1.1rem] mb-5 text-white'>About </h4>
                        <a href="#" className='block text-[#bbbbbb] no-underline mb-3 hover:text-[#5a4fcf]'>Our Story</a>
                        <a href="#" className='block text-[#bbbbbb] no-underline mb-3 hover:text-[#5a4fcf]'>Teachers</a>
                        <a href="#" className='block text-[#bbbbbb] no-underline mb-3 hover:text-[#5a4fcf]'>Philosophy</a>
                    </div>
                    <div>
                        <h4 className='text-[1.1rem] mb-5 text-white'>Classes </h4>
                        <a href="#" className='block text-[#bbbbbb] no-underline mb-3 hover:text-[#5a4fcf]'>Schedule</a>
                        <a href="#" className='block text-[#bbbbbb] no-underline mb-3 hover:text-[#5a4fcf]'>Pricing</a>
                        <a href="#" className='block text-[#bbbbbb] no-underline mb-3 hover:text-[#5a4fcf]'>Workshops</a>
                    </div>
                    <div>
                        <h4 className='text-[1.1rem] mb-5 text-white'>Connect </h4>
                        <a href="#" className='block text-[#bbbbbb] no-underline mb-3 hover:text-[#5a4fcf]'>Contact</a>
                        <a href="#" className='block text-[#bbbbbb] no-underline mb-3 hover:text-[#5a4fcf]'>Instagram</a>
                        <a href="#" className='block text-[#bbbbbb] no-underline mb-3 hover:text-[#5a4fcf]'>Facebook</a>
                    </div>
                </div>
            </div>
            <div className='text-center pt-8 border-t border-white/10 text-[#bbbbbb] text-[0.9rem]'>© {new Date().getFullYear()} Raj Yoga. All rights reserved.</div>
        </footer>
    )
}

export default Footer