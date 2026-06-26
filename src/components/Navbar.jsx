export default function Navbar(props) {
    return (
        <>
            <nav className="flex flex-wrap items-center justify-between py-3 px-15 bg-blue-100/90 fixed w-full z-2000">
                <div className="text-4xl font-extrabold text-blue-900/90">˙ƆH</div>
                <div className="flex md:hidden">
                    <button id="hamburger">
                        <img className="toggle block" src="https://img.icons8.com/fluent-systems-regular/2x/menu-squared-2.png" width="40" height="40" />
                        <img className="toggle hidden" src="https://img.icons8.com/fluent-systems-regular/2x/close-window.png" width="40" height="40" />
                    </button>
                </div>
                <div className=" toggle hidden w-full md:w-auto md:flex text-right text-bold mt-5 md:mt-0 md:border-none">
                    <a href="#home" className="block md:inline-block hover:text-blue-500 px-3 py-3 md:border-none text-blue-950/90 text-[27px]"onClick={() => props.setActivepagaes("home")}>Home
                    </a>
                    <a href="#aboutus" className="block md:inline-block hover:text-blue-500 px-3 py-3 md:border-none text-blue-950/90 text-[27px]" onClick={() => props.setActivepagaes("about")}>About
                    </a>
                    <a href="#gallery" className="block md:inline-block hover:text-blue-500 px-3 py-3 md:border-none text-blue-950/90 text-[27px]" onClick={() => props.setActivepagaes("services")}>Services
                    </a>
                    <a href="#gallery" className="block md:inline-block hover:text-blue-500 px-3 py-3 md:border-none text-blue-950/90 text-[27px]" onClick={() => props.setActivepagaes("contact")}>Contact
                    </a>
                   
                </div>

                <div className="toggle w-full text-end hidden md:flex md:w-auto px-2 py-2 md:rounded">
                    <a href="tel:+123">
                        <div className="flex justify-end">
                            <div className="flex items-center justify-center h-[53px] w-[145px] rounded-md bg-blue-950/90 text-white font-medium p-2">
                                
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5"
                                    stroke="currentColor" className="w-6 h-6">
                                    <path strokeLinecap="round" strokeLinejoin="round"
                                        d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                                </svg>
                               <h1 className="text-[20px]">Call now</h1> 
                            </div>
                        </div>
                    </a>
                </div>

            </nav>
        </>
    )
}