export default function Contact() {
    return (
        <>
            <div className="bg-blue-100  ">
                <div className=" py-30 flex justify-center">
                    <div className="flex justify-center items-center w-[911px] h-[129px]">
                        <section className="w-full max-w-5xl mx-auto rounded-xl py-10 lg:py-20 px-5 lg:px-0">
                            <div
                                className="rounded-2xl p-5 py-14 bg-cover bg-center bg-[url('https://cache.aapc.com/blog/wp-content/uploads/2015/01/04123617/QHPs-scaled.jpg')] mx-auto flex flex-col gap-y-5 justify-center items-center">
                                <h3
                                    className="text-[43px] md:text-4xl lg:text-5xl max-w-xl lg:max-w-3xl mx-auto font-bold text-blue-950/90 text-shadow-lg/20 text-center">
                                    Contact Us</h3>

                            </div>
                        </section>

                    </div>
                </div>

                <div className="px-[83px] flex gap-5 ">
                    <div className=" p-5 rounded-3xl shadow-xl/20 w-full md:w-1/2 w-[200px] h-[400px] ">
                        <h2 className="text-[27px] font-bold mb-8 text-blue-950/90">Contact Information</h2>

                        <div className="space-y-5  h-fit w-auto">
                            <div className="flex items-center gap-4 group">
                                <div className="bg-blue-900 p-4 rounded-xl transform transition-transform duration-300 group-hover:translate-y-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-blue-950">Email</p>
                                    <p className="text-blue-500">support@Hc.com / info@Hc.com</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 group">
                                <div className="bg-green-900 p-4 rounded-xl transform transition-transform duration-300 group-hover:translate-y-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-blue-950 ">Phone</p>
                                    <p className="text-blue-500">+63 (2) 8123-4567 / +63 917-555-CARE (2273)</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 group">
                                <div className="bg-red-900 p-4 rounded-xl transform transition-transform duration-300 group-hover:translate-y-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-blue-950">Location</p>
                                    <p className="text-blue-500">Level 4, High-Tech Medical Tower, 123 Health Avenue, Bonifacio Global City, Taguig City, 1634 Metro Manila, Philippines</p>
                                </div>
                            </div>


                        </div>
                    </div>

                    <div class="bg-blue-100  lg:p-11 lg:rounded-r-2xl rounded-2xl w-[751px] h-[400px] shadow-xl/20 relative ">
                        <h2 class="text-blue-950/90 font-manrope text-[27px] font-semibold leading-10 mb-5">Send Us A Message</h2>
                        <div className="flex gap-4">
                            <input type="text" class="w-80 h-12 text-gray-600 placeholder-gray-400  shadow-sm bg-transparent text-[15px] font-normal leading-7 rounded-full border border-gray-200 focus:outline-none pl-4 mb-5" placeholder="Name" />
                            <input type="text" class="w-80 h-12 text-gray-600 placeholder-gray-400 shadow-sm bg-transparent text-lg font-normal leading-7 rounded-full border border-gray-200 focus:outline-none pl-4 mb-5" placeholder="Email" />
                            <input type="text" class="w-80 h-12 text-gray-600 placeholder-gray-400 shadow-sm bg-transparent text-lg font-normal leading-7 rounded-full border border-gray-200 focus:outline-none pl-4 mb-5" placeholder="Phone" />
                        </div>
                        <div class="mb-10">
                            <h4 class="text-gray-500 text-[15px] font-normal  ">Preferred method  of communication</h4>
                            <div class="flex">
                                <div class="flex items-center mr-11">
                                    <input id="radio-group-1" type="radio" name="radio-group" class="hidden checked:bg-no-repeat checked:bg-center checked:border-indigo-500 checked:bg-indigo-100" />
                                    <label for="radio-group-1" class="flex items-center cursor-pointer text-gray-500 text-base text-[15px] font-normal ">
                                        <span class="border border-gray-300 rounded-full mr-2 w-4 h-4  ml-2 "></span> Email
                                    </label>
                                </div>
                                <div class="flex items-center">
                                    <input id="radio-group-2" type="radio" name="radio-group" class="hidden checked:bg-no-repeat checked:bg-center checked:border-indigo-500 checked:bg-indigo-100" />
                                    <label for="radio-group-2" class="flex items-center cursor-pointer text-gray-500 text-base font-normal leading-6">
                                        <span class="border border-gray-300  rounded-full mr-2 w-4 h-4  ml-2 "></span> Phone
                                    </label>
                                </div>
                            </div>
                        </div>
                        <input type="text" class="w-full h-12 text-gray-600 placeholder-gray-400 bg-transparent text-[15px] shadow-sm font-normal leading-7 rounded-full border border-gray-200 focus:outline-none pl-4 " placeholder="Message" />
                        <button class="absolute pl-0 w-50 h-12 text-white text-base font-semibold leading-6 rounded-full transition-all duration-700 hover:bg-indigo-800 bg-blue-950/90 shadow-sm top-85 left-130 text-[27px]">Send</button>
                    </div>

                </div>

                <div className="h-100 w-full px-[83px]">

                    <div className="flex justify-between items-center mt-[214px] ">
                        <div class="flex justify-center space-x-5">
                            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                                <img className="h-[47px] w-[41px]" src="https://img.icons8.com/fluent/30/000000/facebook-new.png" />
                            </a>
                            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                                <img className="h-[47px] w-[41px]" src="https://img.icons8.com/fluent/30/000000/linkedin-2.png" />
                            </a>
                            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                                <img className="h-[47px] w-[41px]" src="https://img.icons8.com/fluent/30/000000/instagram-new.png" />
                            </a>
                            <a href="https://messenger.com" target="_blank" rel="noopener noreferrer">
                                <img className="h-[47px] w-[41px]" src="https://img.icons8.com/fluent/30/000000/facebook-messenger--v2.png" />
                            </a>
                            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                                <img className="h-[47px] w-[41px]" src="https://img.icons8.com/fluent/30/000000/twitter.png" />
                            </a>
                        </div>


                        <div className="flex relative">
                            <section className="w-[755px] h-[105px] max-w-5xl mx-auto rounded-xl  lg:py-20 px-5 lg:px-0  bg-cover bg-center bg-[url('https://img.freepik.com/free-vector/bio-tech-health-care-blue-wallpaper-with-heart-beat-cross-design_1017-45459.jpg?semt=ais_hybrid&w=740&q=80')]">
                                <div>
                                    <h3
                                        className=" absolute left-35 top-12 text-[27px] md:text-4xl lg:text-5xl max-w-xl lg:max-w-3xl mx-auto font-semibold text-black dark:text-white text-center">
                                            Book an Appointment</h3>

                                </div>
                            </section>
                        </div>
                    </div>

                </div>

            </div>

        </>
    )
}