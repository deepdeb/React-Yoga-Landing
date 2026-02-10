import { BiMenu } from 'react-icons/bi'
import yogaLogo from '../assets/logos/logo.png'
const Header = () => {
    return (
        <header className='flex items-center justify-between py-6 px-[5%] w-full fixed top-0 left-0 z-1000 bg-white/95 backdrop-blur-[10px] shadow-[0_2px_20px_rgba(0,0,0,0.05)]'>
            <div className='flex items-center gap-3'>
                <div className='w-10 h-10 rounded-full overflow-hidden'>
                    <img className='scale-130 object-cover' src={yogaLogo} alt="Raj Yoga" />
                </div>
                <span className='font-bold text-[1.25rem] bg-linear-to-r from-black to-[#5a4fcf] bg-clip-text text-transparent'>RAJ YOGA</span>
            </div>

            <nav className='hidden md:flex items-center gap-8'>
                <a href="#about" className='text-[#555555] font-medium text-[0.95rem] relative hover:text-[#5a4fcf]'>About Us</a>
                <a href="#reviews" className='text-[#555555] font-medium text-[0.95rem] relative hover:text-[#5a4fcf]'>Reviews</a>
                <a href="#trainers" className='text-[#555555] font-medium text-[0.95rem] relative hover:text-[#5a4fcf]'>Trainers</a>
                <a href="#classes" className='text-[#555555] font-medium text-[0.95rem] relative hover:text-[#5a4fcf]'>Classes</a>
                <a href="#join" className='bg-[#5a4fcf] text-white px-6 py-3 rounded-4xl font-medium text-[0.95rem] shadow-[0_4px_15px_rgba(90,79,207,0.3)] hover:bg-[#4a3fb8] transition-all'>Join us</a>
            </nav>

            <button className='md:hidden bg-transparent cursor-pointer p-2 '>
                <BiMenu size={25}/>
            </button>
        </header>
    )
}

export default Header