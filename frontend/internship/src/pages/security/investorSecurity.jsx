// import React from "react";
// import InvesterNavbar from "../../component/navbar/investerNavbar";
// import InvesterSideBar from "../../component/invester-side-bar/InvesterSideBar";
// import { IoCallOutline } from "react-icons/io5";
// import { LuMessageCircleMore } from "react-icons/lu";
// import { FaBook } from "react-icons/fa6";

// export default function InvestorSecurity() {
//   return (
//     <div>
//       <>
//         <div>
//           <InvesterNavbar />
//           <div className="flex bg-gray-100">
//             <InvesterSideBar />
//             <div className="flex-1">
//               <div className="flex justify-between items-center px-10 mt-7">
//                 <div>
//                   <h2 className="font-bold text-2xl">Help & Support</h2>
//                   <p className="text-gray-400">
//                     Find answers to common questions or get in touch with our
//                     support team
//                   </p>
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-10 mt-10">
//                 <div className="bg-white shadow-md rounded-2xl p-6 flex flex-col items-center text-center hover:shadow-lg transition">
//                   <div className="text-4xl mb-4">
//                     <FaBook className="text-blue-500" />
//                   </div>
//                   <h3 className="text-xl font-bold mb-2">Documentation</h3>
//                   <p className="text-gray-500 mb-4">
//                     Browse our detailed documentation and guides
//                   </p>
//                   <a
//                     href="#"
//                     className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
//                   >
//                     View Docs
//                   </a>
//                 </div>

//                 <div className="bg-white shadow-md rounded-2xl p-6 flex flex-col items-center text-center hover:shadow-lg transition">
//                   <div className="text-4xl mb-4">
//                     <LuMessageCircleMore className="text-blue-500" />
//                   </div>
//                   <h3 className="text-xl font-bold mb-2">Live Chat</h3>
//                   <p className="text-gray-500 mb-4">
//                     Chat with our support team in real-time
//                   </p>
//                   <a
//                     href="#"
//                     className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
//                   >
//                     Start Chat
//                   </a>
//                 </div>

//                 <div className="bg-white shadow-md rounded-2xl p-6 flex flex-col items-center text-center hover:shadow-lg transition">
//                   <div className="text-4xl mb-4">
//                     <IoCallOutline className="text-blue-500" />
//                   </div>
//                   <h3 className="text-xl font-bold mb-2">Contact Us</h3>
//                   <p className="text-gray-500 mb-4">
//                     Get help via email or phone
//                   </p>
//                   <a
//                     href="#"
//                     className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
//                   >
//                     Contact Support
//                   </a>
//                 </div>
//               </div>

//               <div className="w-[980px] gap-8 px-10 mt-10 ">
//                 <div className="bg-white rounded-2xl shadow-md p-6">
//                   <h2 className="text-2xl font-semibold mb-6">
//                     Frequently Asked Questions
//                   </h2>

//                   <div className="mb-6">
//                     <h3 className="font-semibold text-lg">
//                       How do I connect with investors?
//                     </h3>
//                     <p className="text-gray-600">
//                       You can browse our investor directory and send connection
//                       requests. Once an investor accepts, you can start
//                       messaging them directly through our platform.
//                     </p>
//                   </div>

//                   <div className="mb-6">
//                     <h3 className="font-semibold text-lg">
//                       What should I include in my startup profile?
//                     </h3>
//                     <p className="text-gray-600">
//                       Your startup profile should include a compelling pitch,
//                       funding needs, team information, market opportunity, and
//                       any traction or metrics that demonstrate your progress.
//                     </p>
//                   </div>

//                   <div className="mb-6">
//                     <h3 className="font-semibold text-lg">
//                       How do I share documents securely?
//                     </h3>
//                     <p className="text-gray-600">
//                       You can upload documents to your secure document vault and
//                       selectively share them with connected investors. All
//                       documents are encrypted and access-controlled.
//                     </p>
//                   </div>

//                   <div>
//                     <h3 className="font-semibold text-lg">
//                       What are collaboration requests?
//                     </h3>
//                     <p className="text-gray-600">
//                       Collaboration requests are formal expressions of interest
//                       from investors. They indicate that an investor wants to
//                       learn more about your startup and potentially discuss
//                       investment opportunities.
//                     </p>
//                   </div>
//                 </div>
//               </div>
//               <div className="bg-white shadow-md rounded-lg p-6 mt-7 w-[900px] ml-10">
//                 <h2 className="text-xl font-semibold mb-4">Still need help?</h2>
//                 <form className="space-y-4">
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                     <div>
//                       <label className="block mb-1 font-medium">Name</label>
//                       <input
//                         type="text"
//                         name="name"
//                         placeholder="Your name"
//                         className="w-full p-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300 bg-white"
//                         required
//                       />
//                     </div>

//                     <div>
//                       <label className="block mb-1 font-medium">Email</label>
//                       <input
//                         type="email"
//                         name="email"
//                         placeholder="your@email.com"
//                         className="w-full p-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300 bg-white"
//                         required
//                       />
//                     </div>
//                   </div>

//                   <div>
//                     <label className="block mb-1 font-medium">Message</label>
//                     <textarea
//                       name="message"
//                       rows="4"
//                       placeholder="How can we help you?"
//                       className="w-full p-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300 bg-white"
//                       required
//                     ></textarea>
//                   </div>

//                   <button
//                     type="submit"
//                     className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition"
//                   >
//                     Send Message
//                   </button>
//                 </form>
//               </div>
//               <div className="mt-20"></div>
//             </div>
//           </div>
//         </div>
//       </>
//     </div>
//   );
// }


import React from "react";
import InvesterNavbar from "../../component/navbar/investerNavbar";
import InvesterSideBar from "../../component/invester-side-bar/InvesterSideBar";
import { IoCallOutline } from "react-icons/io5";
import { LuMessageCircleMore } from "react-icons/lu";
import { FaBook } from "react-icons/fa6";

export default function InvestorSecurity() {
  return (
    <div>
      <InvesterNavbar />
      <div className="flex flex-col lg:flex-row bg-gray-100 min-h-screen">
        <InvesterSideBar />

        <div className="flex-1 px-4 sm:px-6 lg:px-10 mt-6 lg:mt-7">
          {/* Header */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6">
            <div>
              <h2 className="font-bold text-2xl">Help & Support</h2>
              <p className="text-gray-400 mt-1">
                Find answers to common questions or get in touch with our support team
              </p>
            </div>
          </div>

          {/* Support Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            <div className="bg-white shadow-md rounded-2xl p-6 flex flex-col items-center text-center hover:shadow-lg transition">
              <div className="text-4xl mb-4">
                <FaBook className="text-blue-500" />
              </div>
              <h3 className="text-xl font-bold mb-2">Documentation</h3>
              <p className="text-gray-500 mb-4">
                Browse our detailed documentation and guides
              </p>
              <a
                href="#"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                View Docs
              </a>
            </div>

            <div className="bg-white shadow-md rounded-2xl p-6 flex flex-col items-center text-center hover:shadow-lg transition">
              <div className="text-4xl mb-4">
                <LuMessageCircleMore className="text-blue-500" />
              </div>
              <h3 className="text-xl font-bold mb-2">Live Chat</h3>
              <p className="text-gray-500 mb-4">
                Chat with our support team in real-time
              </p>
              <a
                href="#"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Start Chat
              </a>
            </div>

            <div className="bg-white shadow-md rounded-2xl p-6 flex flex-col items-center text-center hover:shadow-lg transition">
              <div className="text-4xl mb-4">
                <IoCallOutline className="text-blue-500" />
              </div>
              <h3 className="text-xl font-bold mb-2">Contact Us</h3>
              <p className="text-gray-500 mb-4">
                Get help via email or phone
              </p>
              <a
                href="#"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Contact Support
              </a>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="bg-white rounded-2xl shadow-md p-6 mb-10 w-full lg:w-[980px] mx-auto">
            <h2 className="text-2xl font-semibold mb-6">Frequently Asked Questions</h2>

            <div className="mb-6">
              <h3 className="font-semibold text-lg">How do I connect with investors?</h3>
              <p className="text-gray-600">
                You can browse our investor directory and send connection requests. Once an investor accepts, you can start messaging them directly through our platform.
              </p>
            </div>

            <div className="mb-6">
              <h3 className="font-semibold text-lg">What should I include in my startup profile?</h3>
              <p className="text-gray-600">
                Your startup profile should include a compelling pitch, funding needs, team information, market opportunity, and any traction or metrics that demonstrate your progress.
              </p>
            </div>

            <div className="mb-6">
              <h3 className="font-semibold text-lg">How do I share documents securely?</h3>
              <p className="text-gray-600">
                You can upload documents to your secure document vault and selectively share them with connected investors. All documents are encrypted and access-controlled.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg">What are collaboration requests?</h3>
              <p className="text-gray-600">
                Collaboration requests are formal expressions of interest from investors. They indicate that an investor wants to learn more about your startup and potentially discuss investment opportunities.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white shadow-md rounded-2xl p-6 mb-10 w-full lg:w-[900px] mx-auto">
            <h2 className="text-xl font-semibold mb-4">Still need help?</h2>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1 font-medium">Name</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your name"
                    className="w-full p-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300 bg-white"
                    required
                  />
                </div>

                <div>
                  <label className="block mb-1 font-medium">Email</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="your@email.com"
                    className="w-full p-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300 bg-white"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block mb-1 font-medium">Message</label>
                <textarea
                  name="message"
                  rows="4"
                  placeholder="How can we help you?"
                  className="w-full p-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300 bg-white"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition"
              >
                Send Message
              </button>
            </form>
          </div>

          <div className="mt-10"></div>
        </div>
      </div>
    </div>
  );
}
