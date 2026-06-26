
export default function Consult({onClose}) {
    return (
        <>
            <div class=" absolute top-250  w-full">
                <div class="min-h-screen flex items-center justify-center px-4 py-8">
                    <div class="w-full max-w-4xl">
                        <div class="bg-white rounded-xl shadow-lg overflow-hidden">
                            {/* <!-- Header --> */}
                            <div class="bg-gradient-to-r from-blue-600 to-purple-600 py-6 px-8 text-white">
                                <div class="flex justify-between items-center">
                                    <div>
                                        <h1 class="text-[27px] font-bold">˙ƆH</h1>
                                        <p class="text-blue-100 text-[24px] font-bold">Sure. Trusted. Here for you.</p>
                                    </div>
                                    <div class="text-4xl">
                                        <i class="fas fa-hotel"></i>
                                    </div>
                                </div>
                            </div>

                            {/* <!-- Booking Form --> */}
                            <form class="p-8 space-y-6">
                                <h2 class="text-[20px] font-bold text-gray-800 border-b pb-2">Book Your Appointment</h2>

                                {/* <!-- Guest Information --> */}
                                <div class="space-y-4 px-[28px]">
                                    <h3 class="text-[20px] font-semibold text-gray-700">Patient Information</h3>
                                    <div class="flex flex-col">
                                        <div className="flex justify-between ">
                                            <div>
                                                <label for="fullName" class="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                                <input type="text" id="fullName" name="fullName" required
                                                    class="w-[310px] px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
                                            </div>

                                            <div>
                                                <label for="fullName" class="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                                                <input type="text" id="fullName" name="fullName" required
                                                    class="w-[84px] px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
                                            </div>
                                            <div>
                                                <label for="fullName" class="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
                                                <input type="text" id="fullName" name="fullName" required
                                                    class="w-[189px] px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
                                            </div>
                                        </div>
                                        <div className="flex justify-between">
                                            <div>

                                                <label for="email" class="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                                <input type="email" id="email" name="email" required
                                                    class="w-[301px] px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
                                            </div>
                                            <div>
                                                <label for="phone" class="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                                                <input type="tel" id="phone" name="phone" required
                                                    class="w-[301px] px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
                                            </div>
                                        </div>
                                        {/* <div>
                                            <label for="guests" class="block text-sm font-medium text-gray-700 mb-1">Number of Guests</label>
                                            <select id="guests" name="guests" required
                                                class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                                                <option value="1">1 Guest</option>
                                                <option value="2">2 Guests</option>
                                                <option value="3">3 Guests</option>
                                                <option value="4">4 Guests</option>
                                                <option value="4+">More than 4</option>
                                            </select>
                                        </div> */}
                                    </div>
                                </div>

                                {/* <!-- Dates --> */}
                                <div class="space-y-4 px-[28px]">
                                    <h3 class="text-[20px] font-semibold text-gray-700">Appointment Details</h3>
                                    <div class="grid md:grid-cols-2 gap-6">
                                        <div>
                                            <label for="guests" class="block text-sm font-medium text-gray-700 mb-1">Service</label>
                                            <select id="guests" name="guests" required
                                                class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                                                <option value="1">Telehealth Consultations</option>
                                                <option value="2">Pediatric Care & Wellness</option>
                                                <option value="3">Mental Health Support</option>

                                            </select>
                                        </div>
                                        <div>
                                            <label for="checkOut" class="block text-sm font-medium text-gray-700 mb-1">Preferred Date</label>
                                            <input type="date" id="checkOut" name="checkOut" required
                                                class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
                                        </div>
                                    </div>
                                </div>


                                {/* <!-- Special Requests --> */}
                                <div class="space-y-2 px-[28px]">
                                    <h3 class="text-[20px] font-semibold text-gray-700">Medical Reason</h3>
                                    <label for="requests" class="block text-sm font-medium text-gray-700 mb-1">Chief complain/reason</label>
                                    <textarea id="requests" name="requests" rows="3"
                                        class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        placeholder=""></textarea>
                                </div>

                                {/* <!-- Payment and Submit --> */}
                                <div class="space-y-4 px-[28px]">
                                    {/* <div class="flex items-center">
                                        <input id="agreeTerms" name="agreeTerms" type="checkbox" required
                                            class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" />
                                        <label for="agreeTerms" class="ml-2 block text-sm text-gray-700">
                                            I agree to ˙ƆH <a href="#" class="text-blue-600 hover:underline">Terms & Conditions</a> and
                                            <a href="#" class="text-blue-600 hover:underline">Cancellation Policy</a>
                                        </label>
                                    </div> */}

                                    <div className="flex justify-center">
                                        <button type="submit"
                                            class="w-[301px] py-3 px-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-lg text-white font-bold text-lg shadow-md hover:shadow-lg transition duration-300" onClick={onClose}>
                                            <i class="fas fa-calendar-check mr-2"></i> Confirm Appointment
                                        </button>
                                    </div>
                                </div>
                            </form>

                            {/* <!-- Footer --> */}
                            <div class="bg-gray-50 px-8 py-4 border-t">
                                <div class="flex flex-col md:flex-row justify-between items-center">
                                    <div class="text-sm text-gray-600 mb-2 md:mb-0">
                                        <i class="fas fa-phone-alt mr-1"></i>+63 (2) 8123-4567 / +63 917-555-CARE (2273)
                                    </div>
                                    <div class="text-sm text-gray-600 mb-2 md:mb-0">
                                        <i class="fas fa-envelope mr-1"></i> support@Hc.com / info@Hc.com
                                    </div>
                                    <div class="text-sm text-gray-600">
                                        <i class="fas fa-map-marker-alt mr-1"></i> KN 4 Ave, Kigali, Rwanda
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