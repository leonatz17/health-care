import { useState } from "react"
import Consult from "../modals/Consultmodal"
export default function About() {
    const [appointModal, setAppointmental] = useState(false)

    const openConsult = () => {
        setAppointmental(true)
    }
    const closeConsult = () => {
        setAppointmental(false)
    }

    
    return (
        <>
            <div className="bg-blue-100 py-[85px]">
                <div className="text-center">
                    <h1 className="text-[42px] font-bold text-blue-950/90 ">About Us</h1>
                </div>

                <div className="flex justify-center mt-[34px]">
                    <div className="flex justify-center items-center shadow-lg/20 w-[1090px] h-[224px] bg-cover bg-center rounded-lg bg-[url('https://t3.ftcdn.net/jpg/06/67/60/98/360_F_667609874_Ws9AB4XEa6QPx9tGBaAL6byUZfouBXkQ.jpg')]">
                    </div>
                </div>
                <div className="flex justify-center text-center  mt-[27px]">
                    <h1 className=" text-[27px] border border-hidden w-[970px] text-blue-950/90">
                        At HC, we believe that high-quality healthcare should be simple, accessible, and deeply
                        personal. Founded with a vision to bridge the gap between patients
                        and medical experts, we have built a digital-first platform that redefines how you
                        experience medical care. We bring together trusted professionals and modern technology to
                        put your well-being right at your fingertips.
                    </h1>
                </div>

                <div className="text-center mt-[44px]">
                    <h1 className="text-[42px] font-bold text-blue-950/90 ">Core Values</h1>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-[116px] pt-12 w-">
                    <div className="max-w-[296px] h-[221px] w-full hover:-translate-y-0.5 transition duration-300">
                        <img className="rounded-xl" src="https://oculushealthstaffing.com/wp-content/uploads/2024/06/showing-some-care-comfort-cropped-shot-nurse-holding-senior-womans-hands-comfort-1024x709.jpg" alt="" />
                        <h3 className="text-base text-xl text-blue-950/90 font-medium mt-3">Safety First</h3>
                        <p className="text-xs text-indigo-600 font-medium mt-1">We enforce the highest medical standards to ensure secure clinical consultations and data privacy.</p>
                    </div>

                    <div className="max-w-[296px] h-[221px] w-full hover:-translate-y-0.5 transition duration-300">
                        <img className="rounded-xl" src="https://img.freepik.com/premium-photo/senior-patient-woman-nurse-holding-hands-support-healthcare-kindness-retirement-home-black-person-caregiver-together-trust-elderly-care-help-health-wellness_590464-185988.jpg" alt="" />
                        <h3 className="text-base  text-slate-900 font-medium mt-3">Unwavering Trust</h3>
                        <p className="text-xs text-indigo-600 font-medium mt-1">We build lasting relationships with our patients through transparency, honesty, and expert care.</p>
                    </div>

                    <div className="max-w-[296px] h-[221px] w-full hover:-translate-y-0.5 transition duration-300">
                        <img className="rounded-xl" src="https://media.istockphoto.com/id/1719539154/photo/home-care-healthcare-professional-hugging-senior-patient.jpg?s=612x612&w=0&k=20&c=t-dk4CGZ2BjGAj4XIljgMNqcPmS_h-qku70ofdyrHE4=" alt="" />
                        <h3 className="text-base text-slate-900 font-medium mt-3">Compassionate Service</h3>
                        <p className="text-xs text-indigo-600 font-medium mt-1">We treat every patient like family, listening closely to your unique health needs.</p>
                    </div>

                </div>

                <div className="flex justify-center items-center mt-[76px] " onClick={openConsult}>
                    <section className="w-full max-w-5xl mx-auto rounded-xl py-8 lg:py-20 px-5 lg:px-0">
                        <div
                            className="rounded-2xl p-5 py-14 bg-cover bg-[url('https://img.freepik.com/free-vector/bio-tech-health-care-blue-wallpaper-with-heart-beat-cross-design_1017-45459.jpg?semt=ais_hybrid&w=740&q=80')] mx-auto flex flex-col gap-y-5 justify-center items-center">
                            <h3
                                className="text-[32px] md:text-4xl lg:text-5xl max-w-xl lg:max-w-3xl mx-auto font-semibold text-black dark:text-white text-center">
                                Book an Appointment</h3>

                        </div>
                    </section>
                </div>

                {
                    appointModal &&
                    <Consult onClose={closeConsult} />
                }

            </div>
        </>
    )
}