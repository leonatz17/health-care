import { useState } from "react"
import Consult from "../modals/Consultmodal"
export default function Home({ doctors }) {

    const [showModal, setShowmodal] = useState(false)

    const openModal = () => {
        setShowmodal(true)
    }

    const closeModal = () => {
        setShowmodal(false)
    }


    return (
        <>
            <div className="bg-blue-100">

                <section className=" py-30 bg-blue-100 overflow-hidden md:px-0">
                    <div className="container items-center max-w-6xl px-8 mx-auto xl:px-5">
                        <div className="flex  gap-25 items-center sm:-mx-3">
                            <div className="w-full md:w-1/2">
                                <div className="w-[650px] h-[510px] overflow-hidden rounded-md shadow-xl sm:rounded-xl ">
                                    <img className="w-[650px] h-[510px] object-cover" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCktpAd66F3WCEyIv58w2oNXpx7uhefMg4QQ&s" />
                                </div>
                            </div>

                            <div className="w-full md:w-1/2 md:px-3">
                                <div className="w-full pb-6 space-y-6 sm:max-w-md lg:max-w-lg md:space-y-4 lg:space-y-8 xl:space-y-9 sm:pr-5 lg:pr-0 md:pb-0">
                                    <h1 className="text-[83.57px] font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-4xl lg:text-5xl xl:text-6xl">
                                        <span className="block xl:inline">Safe.</span>
                                        {/* <span className="block text-indigo-600 xl:inline">Help You Build Faster.</span> */}
                                    </h1>
                                    <h1 className="text-text-[83.57px] font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-4xl lg:text-5xl xl:text-6xl">
                                        <span className="block xl:inline">Trusted.</span>
                                        {/* <span className="block text-indigo-600 xl:inline">Help You Build Faster.</span> */}
                                    </h1>
                                    <h1 className="text-[83.57px] font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-4xl lg:text-5xl xl:text-6xl">

                                        <span className="block text-indigo-600 xl:inline">Here for You.</span>
                                    </h1>

                                    <div className="relative flex flex-col sm:flex-row sm:space-x-4">
                                        <a href="#_" className="flex items-center absolute left-70 top-15 w-full px-6 py-3 mb-3 text-lg text-white bg-indigo-600 rounded-md sm:mb-0 hover:bg-indigo-700 sm:w-auto">
                                            Learn More
                                            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 ml-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                                        </a>

                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </section>



                <div className="bg-blue-100 mb-[76px]">
                    <section className=" ">
                        <div className="container mx-auto max-w-7xl">
                            <div className="text-center max-w-3xl mx-auto mb-16">
                                <h2 className="text-[71px] md:text-4xl font-bold mb-4 bg-gradient-to-r from-indigo-600 to-blue-950/90 bg-clip-text text-transparent">Meet Our Health Experts</h2>
                                <div className="h-1 w-20 bg-gradient-to-r from-indigo-600 to-blue-600 mx-auto mb-6 rounded-full"></div>
                            </div>
                            <div className="grid grid-cols-4 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                                {doctors.map(doctor => (
                                    <div key={doctor.id} className="group h-[349px] w-[262px] shadow-lg/40 rounded-xl">
                                        <div className="relative overflow-hidden rounded-xl mb-4">
                                            <img src={doctor.img} alt="Team member" className="w-full aspect-[3/4] object-cover object-center transform group-hover:scale-105 transition duration-300 ease-in-out" />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-6">
                                                <div className="flex space-x-4">
                                                    <a href="#" className="bg-white text-indigo-600 p-2 rounded-full hover:bg-indigo-600 hover:text-white transition-colors duration-200">
                                                        <i className="fab fa-linkedin-in"></i>
                                                    </a>
                                                    <a href="#" className="bg-white text-indigo-600 p-2 rounded-full hover:bg-indigo-600 hover:text-white transition-colors duration-200">
                                                        <i className="fab fa-twitter"></i>
                                                    </a>
                                                    <a href="#" className="bg-white text-indigo-600 p-2 rounded-full hover:bg-indigo-600 hover:text-white transition-colors duration-200">
                                                        <i className="fas fa-envelope"></i>
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="text-center">
                                            <h3 className="text-xl font-bold text-blue-950/90">{doctor.name}</h3>
                                            <p className="text-blue-600 font-medium">{doctor.title}</p>
                                            <p className="text-blue-400 mt-2">{doctor.bio}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="mt-60 text-center">
                            <div className="inline-block bg-gradient-to-r from-blue-600 to-blue-300 p-px rounded-lg cursor-pointer" onClick={openModal}>
                                <p className="block bg-white hover:bg-gray-50 transition-colors duration-200 rounded-lg px-8 py-4 font-medium text-blue-950/90">
                                    Consult <span className="ml-2">→</span>
                                </p>
                            </div>
                        </div>
                    </section>
                </div>

                <div className="flex justify-center items-center mt-[76px] ">
                    <section className="w-full max-w-5xl mx-auto rounded-xl py-8 lg:py-20 px-5 lg:px-0">
                        <div
                            className="rounded-2xl p-5 py-14 bg-cover bg-[url('https://img.freepik.com/free-vector/bio-tech-health-care-blue-wallpaper-with-heart-beat-cross-design_1017-45459.jpg?semt=ais_hybrid&w=740&q=80')] mx-auto flex flex-col gap-y-5 justify-center items-center" onClick={openModal}>
                            <h3
                                className="text-[32px] md:text-4xl lg:text-5xl max-w-xl lg:max-w-3xl mx-auto font-semibold text-black dark:text-white text-center">
                                Book an Appointment</h3>

                        </div>
                    </section>
                </div>

                <div className="text-center max-w-3xl mx-auto mb-[76px] mt-[76px]">
                    <h2 className="text-[71px] md:text-4xl font-bold mb-4 bg-gradient-to-r from-indigo-600 to-blue-950/90 bg-clip-text text-transparent">Got Questions?</h2>
                    <div className="h-1 w-20 bg-gradient-to-r from-indigo-600 to-blue-600 mx-auto mb-6 rounded-full"></div>
                </div>

                <div className="flex justify-center items-center">
                    <section className="w-full max-w-5xl mx-auto rounded-xl py-10 lg:py-20 px-5 lg:px-0">
                        <div
                            className="rounded-2xl p-5 py-14 bg-cover bg-center bg-[url('https://plus.unsplash.com/premium_photo-1681843126728-04eab730febe?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Z3JvdXAlMjBvZiUyMGRvY3RvcnN8ZW58MHx8MHx8fDA%3D')] mx-auto flex flex-col gap-y-5 justify-center items-center">
                            <h3
                                className="text-3xl md:text-4xl lg:text-5xl max-w-xl lg:max-w-3xl mx-auto font-bold text-blue-950/90 text-shadow-lg/20 text-center">
                                Your health matters, so don't hesitate to ask us anything.</h3>

                            <button className="bg-blue-950/90 w-1/2 md:w-1/3 hover:shadow-lg border border-transparent hover:drop-shadow transition duration-200 lg:w-1/3 text-white font-semibold text-[27px] lg:text-base rounded px-4 py-2">Contact Us</button>
                        </div>
                    </section>
                </div>
            </div>
                {
                    showModal &&
                    <Consult onClose={closeModal} />
                }
        </>
    )
}