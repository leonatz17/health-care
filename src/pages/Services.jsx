import { useState } from "react"
import ServicesModal from "../modals/Servicesmodal"
import Pedia from "../modals/Pediamodal"
import Mental from "../modals/Mentalmodal"

export default function Services() {
    const [serviceModal, setServicemodal] = useState(false)
    const [pediaeModal, setPediamodal] = useState(false)
    const [mentalModal, setMentalmodal] = useState(false)

    
    const openModal = () =>{
        setServicemodal(true)
    }
    const closeModal = () => {
        setServicemodal(false)
    }
    const openPedia = () => {
        setPediamodal(true)
    }
    const closePedia = () => {
        setPediamodal(false)
    }
    const openMental = () => {
        setMentalmodal(true)
    }
    const closeMental = () => {
        setMentalmodal(false)
    }


    return (
        <>
            <div className="relative bg-blue-100 px-[105px]">


                <div className="container mx-auto px-[105px] py-30 ">
                    <h1 className="text-[27px] font-bold text-center text-blue-950/90 mb-6 animate-fade-in">Our Services</h1>
                    <div className="h-1 w-20 bg-gradient-to-r from-indigo-600 to-blue-600 mx-auto mb-12 rounded-full"></div>

                    <div className="grid grid-cols-4 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        <div className="w-[276px] bg-blue-100 shadow-xl/20 rounded-xl shadow-lg p-6 transform transition-all duration-300 hover:scale-105 animate-fade-in ">
                            <svg xmlns="http://www.w3.org/2000/svg" className=" h-12 w-12 text-indigo-800 dark:text-indigo-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            <h2 className="text-[20px] font-semibold text-blue-950/90 mb-2 text-center">Telehealth Consultations</h2>
                            <p className="text-[18px] text-blue-500 text-center">Speak with certified medical experts from the comfort of your home through secure video calls and online chat.</p>
                            <div className="text-white font-semibold" >
                                <button className="px-3 py-1 text-[15px] mt-3 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-lg" onClick={openModal}>Book a Virtual Visit</button>
                            </div>
                        </div>

                        <div className="w-[276px] bg-blue-100 shadow-xl/20 rounded-xl shadow-lg p-6 transform transition-all duration-300 hover:scale-105 animate-fade-in ">

                            <svg className="h-12 w-12 text-indigo-800 dark:text-indigo-400 mb-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7.5 15C6.11929 15 5 16.1193 5 17.5S6.11929 20 7.5 20s2.5-1.1193 2.5-2.5S8.88071 15 7.5 15Zm0 0 1.67693-4.1693m6.69787-3.82761C17.0117 7.00309 18 6.10457 18 5c0-1.10457-.9217-2-2.0586-2-.8963 0-1.6853.74312-1.9679 1.51992M8.12719 6.99544C7.00181 6.99544 6 6.10457 6 5s.9123-2 2.03768-2c.93446 0 1.70666.67806 1.94698 1.51992M14 18h-4m6-3-1.4578-3.8912m-6.63506 2.8789-.44889.1929C6.24889 14.5837 5 13.6836 5 12.4088c0-.8339.55278-1.5667 1.35457-1.7958L8.5 10m7.1055 3.9877.4133.1446c1.2127.4242 2.4812-.476 2.4812-1.7607 0-.8159-.5302-1.5371-1.309-1.7805l-1.7458-.5575M12 9.06243v-.01m-1.3779-1.55397v-.01m3.0337.01v-.01M16 8c0 2.2091-1.7909 4-4 4-2.20914 0-4-1.7909-4-4 0-2.20914 1.79086-4 4-4 2.2091 0 4 1.79086 4 4Zm3 9.5c0 1.3807-1.1193 2.5-2.5 2.5S14 18.8807 14 17.5s1.1193-2.5 2.5-2.5 2.5 1.1193 2.5 2.5Z" />
                            </svg>

                            <h2 className="text-[20px] font-semibold text-blue-950/90 mb-2 text-center">Pediatric Care & Wellness</h2>
                            <p className="text-[18px] text-blue-500 text-center">Comprehensive healthcare services for infants, children, and teens, including growth monitoring and developmental guides.</p>
                            <div className="text-white font-semibold">
                                <button className=" text-[15px] mt-3 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-lg px-3 py-1" onClick={openPedia}>Schedule check-up</button>
                            </div>
                        </div>

                        <div className="w-[276px] bg-blue-100 shadow-xl/20 rounded-xl shadow-lg p-6 transform transition-all duration-300 hover:scale-105 animate-fade-in ">

                            <svg className="h-12 w-12 text-indigo-800 dark:text-indigo-400 mb-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18.5A2.493 2.493 0 0 1 7.51 20H7.5a2.468 2.468 0 0 1-2.4-3.154 2.98 2.98 0 0 1-.85-5.274 2.468 2.468 0 0 1 .92-3.182 2.477 2.477 0 0 1 1.876-3.344 2.5 2.5 0 0 1 3.41-1.856A2.5 2.5 0 0 1 12 5.5m0 13v-13m0 13a2.493 2.493 0 0 0 4.49 1.5h.01a2.468 2.468 0 0 0 2.403-3.154 2.98 2.98 0 0 0 .847-5.274 2.468 2.468 0 0 0-.921-3.182 2.477 2.477 0 0 0-1.875-3.344A2.5 2.5 0 0 0 14.5 3 2.5 2.5 0 0 0 12 5.5m-8 5a2.5 2.5 0 0 1 3.48-2.3m-.28 8.551a3 3 0 0 1-2.953-5.185M20 10.5a2.5 2.5 0 0 0-3.481-2.3m.28 8.551a3 3 0 0 0 2.954-5.185" />
                            </svg>


                            <h2 className="text-[20px] font-semibold text-blue-950/90 mb-2 text-center">Mental Health Support</h2>
                            <p className="text-[18px] text-blue-500 text-center">Professional and confidential counseling sessions to help you manage stress, anxiety, and everyday emotional challenges.</p>
                            <div className="text-white font-semibold">
                                <button className=" text-[15px] mt-3 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-lg px-3 py-1" onClick={openMental}>Speak with a Counselor</button>
                            </div>
                        </div>

                        <div className="w-[276px] bg-blue-100 shadow-xl/20 rounded-xl shadow-lg p-6 transform transition-all duration-300 hover:scale-105 animate-fade-in ">

                            <svg className="h-12 w-12 text-indigo-800 dark:text-indigo-400 mb-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.011 13H20c-.367 2.5551-2.32 4.6825-4.9766 5.6162V20H8.97661v-1.3838C6.31996 17.6825 4.36697 15.5551 4 13h14.011Zm0 0c1.0995-.0059 1.989-.8991 1.989-2 0-.8637-.5475-1.59948-1.3143-1.87934M18.011 13H18m0-3.99997c.2409 0 .4718.04258.6857.12063m0 0c.8367-1.0335.7533-2.67022-.2802-3.50694-1.0335-.83672-2.5496-.6772-3.3864.35631-.293-1.50236-1.7485-2.15377-3.2509-1.8607-1.5023.29308-2.48263 1.74856-2.18956 3.25092C8.9805 6.17263 7.6182 5.26418 6.15462 6.00131 4.967 6.59945 4.45094 8.19239 5.04909 9.38002m0 0C4.37083 9.66467 4 10.3357 4 11.1174 4 12.1571 4.84288 13 5.88263 13m-.83354-3.61998c.2866-.12029 1.09613-.40074 2.04494.3418m5.27497-.89091c1.0047-.4589 2.1913-.01641 2.6502.98832" />
                            </svg>



                            <h2 className="text-[20px] font-semibold text-blue-950/90 mb-2 text-ceter">Nutrition & Lifestyle Counseling</h2>
                            <p className="text-[18px] text-blue-500 text-center">Customized meal planning and personalized weight management guides designed by registered nutritionists.</p>
                            <div className="text-white font-semibold">
                                <button className=" text-[15px] mt-3 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-lg px-3 py-1"> Consult a Dietitian</button>
                            </div>
                        </div>
                    </div>
                </div>


                <div>
                    <h1 className="text-[27px] font-bold text-center text-blue-950/90 mb-6 animate-fade-in">Pricing</h1>
                    <div className="h-1 w-20 bg-gradient-to-r from-indigo-600 to-blue-600 mx-auto mb-6 rounded-full"></div>
                </div>

                <div className="container px-[105px] py-8 mx-auto">
                    <div className="grid gap-6 mt-16 -mx-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
                        <div
                            className="shadow-xl/20 w-[318px] px-6 py-4 bg-clip-padding backdrop-filter backdrop-blur-xl bg-opacity-60  duration-200 transform rounded-lg">
                            <p className="text-lg font-medium text-blue-950/90 text-[28px]">First-Time Patient Discount</p>
                            <h4 className="mt-2 text-[25px] font-semibold text-indigo-600">SAVE 20% OFF</h4>
                            <p className="mt-4 text-indigo-600 text-[18px]">Perfect for new users trying out our online health platform for the first time.</p>

                            <div className="mt-8 space-y-8">
                                <div className="flex items-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-500"
                                        viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd"
                                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                            clipRule="evenodd" />
                                    </svg>

                                    <span className="mx-4 text-[18px] text-blue-950/90">1 Telehealth or Pediatric Consultation</span>
                                </div>

                                <div className="flex items-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-500"
                                        viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd"
                                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                            clipRule="evenodd" />
                                    </svg>

                                    <span className="mx-4 text-[18px] text-blue-950/90">Free digital medical prescription</span>
                                </div>

                                <div className="flex items-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-500"
                                        viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd"
                                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                            clipRule="evenodd" />
                                    </svg>

                                    <span className="mx-4 text-[18px] text-blue-950/90">Valid for your very first booking</span>
                                </div>
                            </div>

                            <button className="w-fit px-4 py-2 mt-10 font-medium tracking-wide text-white capitalize transition-colors duration-200 transform bg-blue-500 rounded-md hover:bg-blue-600 focus:outline-none focus:bg-blue-600 text-[ ]">Claim New Patient Discount</button>
                        </div>

                        <div
                            className="shadow-xl/20 w-[318px] px-6 py-4 bg-clip-padding backdrop-filter backdrop-blur-xl bg-opacity-60 duration-200 transform rounded-lg">
                            <p className="text-lg font-medium text-blue-950/90 text-[28px]">Family Wellness Package</p>
                            <h4 className="mt-2 text-[25px] font-semibold text-indigo-600">SAVE 15% OFF</h4>
                            <h4 className="mt-2 text-[18px] font-semibold text-indigo-600">₱2,040 (Regular: ₱2,400)</h4>
                            <p className="mt-4 text-indigo-600 text-[18px]">A cost-effective bundle of credits designed to keep your whole household healthy.</p>

                            <div className="mt-8 space-y-8">
                                <div className="flex items-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-500"
                                        viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd"
                                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                            clipRule="evenodd" />
                                    </svg>

                                    <span className="mx-4 text-[18px] text-blue-950/90">4 Consultation Credits (Shared with family)</span>
                                </div>

                                <div className="flex items-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-500"
                                        viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd"
                                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                            clipRule="evenodd" />
                                    </svg>

                                    <span className="mx-4 text-[18px] text-blue-950/90">Priority booking with our medical experts</span>
                                </div>

                                <div className="flex items-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-500"
                                        viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd"
                                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                            clipRule="evenodd" />
                                    </svg>

                                    <span className="mx-4 text-[18px] text-blue-950/90">Credits are valid for 6 months</span>
                                </div>
                            </div>
                            <div className="flex justify-center">
                                <button className="w-fit px-4 py-2 mt-10 font-medium tracking-wide text-white capitalize transition-colors duration-200 transform bg-blue-500 rounded-md hover:bg-blue-600 focus:outline-none focus:bg-blue-600 text-[ ]">Buy Family Bundle</button>
                            </div>
                        </div>



                        <div
                            className="shadow-xl/20 w-[318px] px-6 py-4 bg-clip-padding backdrop-filter backdrop-blur-xl bg-opacity-60 duration-200 transform rounded-lg">
                            <p className="text-lg font-medium text-blue-950/90 text-[28px]">Holistic Wellness Bundle</p>
                            <h4 className="mt-2 text-[25px] font-semibold text-indigo-600">SAVE ₱400F</h4>
                            <h4 className="mt-2 text-[18px] font-semibold text-indigo-600">₱2,000 (Regular: ₱2,400)</h4>
                            <p className="mt-4 text-indigo-600 text-[18px]">Best for individuals committed to long-term mental health therapy or diet changes.</p>

                            <div className="mt-8 space-y-8">
                                <div className="flex items-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-500"
                                        viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd"
                                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                            clipRule="evenodd" />
                                    </svg>

                                    <span className="mx-4 text-[18px] text-blue-950/90">2 Comprehensive Therapy or Nutrition Sessions</span>
                                </div>

                                <div className="flex items-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-500"
                                        viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd"
                                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                            clipRule="evenodd" />
                                    </svg>

                                    <span className="mx-4 text-[18px] text-blue-950/90">Personalized meal plans and progress tracking</span>
                                </div>

                                <div className="flex items-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-500"
                                        viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd"
                                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                            clipRule="evenodd" />
                                    </svg>

                                    <span className="mx-4 text-[18px] text-blue-950/90">Direct chat access to your expert for 1 week</span>
                                </div>
                            </div>
                            <div className="flex justify-center">
                                <button className="w-fit px-4 py-2 mt-10 font-medium tracking-wide text-white capitalize transition-colors duration-200 transform bg-blue-500 rounded-md hover:bg-blue-600 focus:outline-none focus:bg-blue-600 text-[18px]">Start Wellness Journey</button>
                            </div>
                        </div>
                    </div>
                </div>


                {
                    serviceModal &&
                    <ServicesModal onclose={closeModal} />
                    
                }
                {
                    pediaeModal &&
                    <Pedia closePediamodal={closePedia} />
                }
                {
                    mentalModal &&
                    <Mental closeMentalmodal={closeMental} />
                }

            </div>
        </>
    )
}