export default function Mental ({closeMentalmodal}){
    return(
        <>
        <div className="bg-gray-50 absolute top-30 w-full right-0" onClick={closeMentalmodal}>
                <div className="container max-w-5xl mx-auto p-4 my-8">
                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                        {/* 
                        <!-- Header Section --> */}
                        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 animate-gradient text-white p-6 md:p-10">
                            <div className="flex flex-col md:flex-row items-center">
                                <div className="md:w-1/4 flex justify-center mb-6 md:mb-0">
                                    <div className="h-40 w-40 rounded-full border-4 border-white shadow-lg overflow-hidden bg-gray-200 flex items-center justify-center">

                                       

                                        <svg className="h-20 w-20 text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7.5 15C6.11929 15 5 16.1193 5 17.5S6.11929 20 7.5 20s2.5-1.1193 2.5-2.5S8.88071 15 7.5 15Zm0 0 1.67693-4.1693m6.69787-3.82761C17.0117 7.00309 18 6.10457 18 5c0-1.10457-.9217-2-2.0586-2-.8963 0-1.6853.74312-1.9679 1.51992M8.12719 6.99544C7.00181 6.99544 6 6.10457 6 5s.9123-2 2.03768-2c.93446 0 1.70666.67806 1.94698 1.51992M14 18h-4m6-3-1.4578-3.8912m-6.63506 2.8789-.44889.1929C6.24889 14.5837 5 13.6836 5 12.4088c0-.8339.55278-1.5667 1.35457-1.7958L8.5 10m7.1055 3.9877.4133.1446c1.2127.4242 2.4812-.476 2.4812-1.7607 0-.8159-.5302-1.5371-1.309-1.7805l-1.7458-.5575M12 9.06243v-.01m-1.3779-1.55397v-.01m3.0337.01v-.01M16 8c0 2.2091-1.7909 4-4 4-2.20914 0-4-1.7909-4-4 0-2.20914 1.79086-4 4-4 2.2091 0 4 1.79086 4 4Zm3 9.5c0 1.3807-1.1193 2.5-2.5 2.5S14 18.8807 14 17.5s1.1193-2.5 2.5-2.5 2.5 1.1193 2.5 2.5Z" />
                                        </svg>


                                    </div>
                                </div>
                                <div className="md:w-3/4 text-center md:text-left md:pl-8">
                                    <h1 className="text-3xl md:text-4xl font-bold mb-2">Mental Health Support & Counseling</h1>
                                    {/* <h2 className="text-xl md:text-2xl font-medium mb-4">Frontend Developer</h2> */}
                                    <div className="flex flex-wrap justify-center md:justify-start gap-3">

                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* <!-- Main Content --> */}
                        <div className="p-6 md:p-10">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                                {/* <!-- Left Column --> */}
                                <div className="col-span-2">
                                    {/* <!-- About Me --> */}
                                    <div className="mb-8">
                                        <h2 className="text-xl font-bold text-gray-800 mb-2 flex items-center">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                            </svg>
                                            Detailed Information
                                        </h2>
                                        <div className="w-16 h-1 bg-blue-600 mb-4"></div>
                                        <p className="text-gray-600">A 100% confidential, secure, and judgment-free space to speak with licensed mental health professionals. We use evidence-based therapy to help you navigate emotional and life challenges.</p>
                                    </div>

                                    {/* <!-- Professional Experience --> */}
                                    <div className="mb-8">
                                        <h2 className="text-xl font-bold text-gray-800 mb-2 flex items-center">

                                            <svg className="h-5 w-5 mr-2 text-blue-600" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.427 14.768 17.2 13.542a1.733 1.733 0 0 0-2.45 0l-.613.613a1.732 1.732 0 0 1-2.45 0l-1.838-1.84a1.735 1.735 0 0 1 0-2.452l.612-.613a1.735 1.735 0 0 0 0-2.452L9.237 5.572a1.6 1.6 0 0 0-2.45 0c-3.223 3.2-1.702 6.896 1.519 10.117 3.22 3.221 6.914 4.745 10.12 1.535a1.601 1.601 0 0 0 0-2.456Z" />
                                            </svg>

                                            Our Privacy Commitment:
                                        </h2>
                                        <div className="w-16 h-1 bg-blue-600 mb-4"></div>


                                        <div className="relative pl-6 border-l-2 border-blue-200">
                                            <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-blue-600"></div>

                                            <p className="font-medium text-sm text-gray-700 mt-2">We Commit:</p>
                                            <ul className="list-disc pl-5 text-sm text-gray-600 space-y-1">
                                                <li>Your data and conversations are strictly protected under the Data Privacy Act. No recordings or logs of the session are saved.</li>
                                               

                                            </ul>
                                        </div>
                                    </div>

                                    <div className="mb-8">
                                        <h2 className="text-xl font-bold text-gray-800 mb-2 flex items-center">

                                            <svg className="h-5 w-5 mr-2 text-blue-600" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.427 14.768 17.2 13.542a1.733 1.733 0 0 0-2.45 0l-.613.613a1.732 1.732 0 0 1-2.45 0l-1.838-1.84a1.735 1.735 0 0 1 0-2.452l.612-.613a1.735 1.735 0 0 0 0-2.452L9.237 5.572a1.6 1.6 0 0 0-2.45 0c-3.223 3.2-1.702 6.896 1.519 10.117 3.22 3.221 6.914 4.745 10.12 1.535a1.601 1.601 0 0 0 0-2.456Z" />
                                            </svg>

                                            Booking Form Fields
                                        </h2>
                                        <div className="w-16 h-1 bg-blue-600 mb-4"></div>


                                        <div className="relative pl-6 border-l-2 border-blue-200">
                                            <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-blue-600"></div>

                                            <p className="font-medium text-sm text-gray-700 mt-2">You'll need:</p>
                                            <ul className="list-disc pl-5 text-sm text-gray-600 space-y-1">
                                                <li>Preferred Name / Alias (For privacy, if preferred)</li>
                                                <li>Contact Number & Email</li>
                                                <li>Are you a first-time therapy seeker? (Yes/No radio buttons)</li>
                                                <li>Preferred Date & Time</li>
                                                <li>What areas would you like to focus on? (e.g., Stress, Anxiety, Work Burnout) (Checkboxes)</li>

                                            </ul>
                                        </div>
                                    </div>


                                    {/* <!-- Projects --> */}
                                    {/* <div>
                                        <h2 className="text-xl font-bold text-gray-800 mb-2 flex items-center">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path trokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                                            </svg>
                                            Certifications
                                        </h2>
                                        <div className="w-16 h-1 bg-blue-600 mb-4"></div> */}

                                    {/* <!-- Certification 1 --> */}
                                    {/* <div className="mb-4 p-4 border-l-4 border-blue-600 bg-blue-50 rounded-r">
                                            <h3 className="text-lg font-semibold text-gray-800">Agile Principles and Methodologies Course</h3>
                                        </div> */}

                                    {/* <!-- Certification 2 --> */}
                                    {/* <div className="mb-4 p-4 border-l-4 border-blue-600 bg-blue-50 rounded-r">
                                            <h3 className="text-lg font-semibold text-gray-800">Front-End Engineer Career Path</h3>
                                        </div> */}

                                    {/* <!-- Certification 3 --> */}
                                    {/* <div className="p-4 border-l-4 border-blue-600 bg-blue-50 rounded-r">
                                            <h3 className="text-lg font-semibold text-gray-800">Learn CSS: Responsive Design Course</h3>
                                        </div>
                                    </div> */}
                                </div>

                                {/* <!-- Right Column --> */}
                                <div>
                                    {/* <!-- Skills --> */}
                                    <div className="mb-8">
                                        <h2 className="text-xl font-bold text-gray-800 mb-2 flex items-center">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                            </svg>
                                            Get in Touch
                                        </h2>
                                        <div className="w-16 h-1 bg-blue-600 mb-4"></div>

                                        {/* <!-- Skill Items --> */}
                                        <div className="space-y-3">
                                            <div className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors">
                                                <div className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center mr-3">

                                                    <svg className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center mr-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                                                        <path fillRule="evenodd" d="M13.135 6H15V3h-1.865a4.147 4.147 0 0 0-4.142 4.142V9H7v3h2v9.938h3V12h2.021l.592-3H12V6.591A.6.6 0 0 1 12.592 6h.543Z" clipRule="evenodd" />
                                                    </svg>


                                                </div>
                                                <span className="font-medium">Facebook</span>
                                            </div>

                                            <div className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors">
                                                <div className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center mr-3">

                                                    <svg className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center mr-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                                        <path fill="currentColor" fillRule="evenodd" d="M3 8a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8Zm5-3a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H8Zm7.597 2.214a1 1 0 0 1 1-1h.01a1 1 0 1 1 0 2h-.01a1 1 0 0 1-1-1ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm-5 3a5 5 0 1 1 10 0 5 5 0 0 1-10 0Z" clipRule="evenodd" />
                                                    </svg>


                                                </div>
                                                <span className="font-medium">Instagram</span>
                                            </div>

                                            <div className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors">
                                                <div className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center mr-3">
                                                    <svg viewBox="0 0 24 24" version="1.1" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5">
                                                        <path fill="currentColor" d="M17.6,9.48l1.84-3.18c0.16-0.31,0.04-0.69-0.26-0.85c-0.29-0.15-0.65-0.06-0.83,0.22l-1.88,3.24 c-2.86-1.21-6.08-1.21-8.94,0L5.65,5.67c-0.19-0.29-0.58-0.38-0.87-0.2C4.5,5.65,4.41,6.01,4.56,6.3L6.4,9.48 C3.3,11.25,1.28,14.44,1,18h22C22.72,14.44,20.7,11.25,17.6,9.48z M7,15.25c-0.69,0-1.25-0.56-1.25-1.25 c0-0.69,0.56-1.25,1.25-1.25S8.25,13.31,8.25,14C8.25,14.69,7.69,15.25,7,15.25z M17,15.25c-0.69,0-1.25-0.56-1.25-1.25 c0-0.69,0.56-1.25,1.25-1.25s1.25,0.56,1.25,1.25C18.25,14.69,17.69,15.25,17,15.25z"></path>
                                                    </svg>

                                                    <svg className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center mr-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                                                        <path d="M13.795 10.533 20.68 2h-3.073l-5.255 6.517L7.69 2H1l7.806 10.91L1.47 22h3.074l5.705-7.07L15.31 22H22l-8.205-11.467Zm-2.38 2.95L9.97 11.464 4.36 3.627h2.31l4.528 6.317 1.443 2.02 6.018 8.409h-2.31l-4.934-6.89Z" />
                                                    </svg>

                                                </div>
                                                <span className="font-medium">X</span>
                                            </div>

                                            <div className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors">
                                                <div className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center mr-3">
                                                    <svg className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center mr-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                                        <path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="m3.5 5.5 7.893 6.036a1 1 0 0 0 1.214 0L20.5 5.5M4 19h16a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Z" />
                                                    </svg>

                                                </div>
                                                <span className="font-medium">Gmail</span>
                                            </div>



                                        </div>
                                    </div>






                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        
        
        </>
    )
}