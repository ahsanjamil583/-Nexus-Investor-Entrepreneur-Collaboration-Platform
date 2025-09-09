// import React, { useContext } from "react";
// import Navbar from "../../component/navbar/Navbar";
// import LeftSideBar from "../../component/left-side-bar/LeftSideBar";
// import { InternshipContext } from "../../context/Context";
// import { IoMdNotificationsOutline } from "react-icons/io";
// import { VscAccount } from "react-icons/vsc";
// import { GiExplosiveMeeting } from "react-icons/gi";
// import { GrView } from "react-icons/gr";
// import Footer from "../../component/footer/Footer";
// import { LuMessageCircleMore } from "react-icons/lu";
// import { useNavigate } from "react-router-dom";

// export default function EntreDashboard() {
//   const {
//     userDetails,
//     user,
//     accept,
//     allRequests,
//     reject,
//     events
//   } = useContext(InternshipContext);
//   // console.log(allRequests);
//   const navigate = useNavigate();

//   return (
//     <div>
//       <Navbar />
//       <div className="flex bg-gray-200">
//         <LeftSideBar />
//         <div>
//           <div>
//             <p className="ml-5 font-bold text-xl mt-5">Welcome, {user?.name}</p>
//             <p className="ml-5   mt-1">
//               Here's what's happening with your startup today
//             </p>
//           </div>
//           <div className="grid grid-cols-4 space-x-5 ml-5">
//             <div className="w-52 h-24 shadow-xl bg-white mt-5 rounded flex flex-col items-center justify-center">
//               <span className="text-blue-500 text-2xl">
//                 <IoMdNotificationsOutline />
//               </span>
//               <p className="text-blue-500 font-semibold">Pending Requests</p>
//               <p className="text-lg font-bold text-blue-500">{allRequests.length>0?allRequests.filter((specific) => specific?.status==="pending").length:null}</p>
//             </div>

//             <div className="w-52 h-24 shadow-xl bg-white mt-5 rounded flex flex-col items-center justify-center">
//               <span className="text-green-500 text-2xl">
//                 <VscAccount />
//               </span>
//               <p className="text-green-500 font-semibold">Total Connections</p>
//               <p className="text-lg font-bold text-green-500">{allRequests.length>0?allRequests.filter((specific) => specific?.status==="accepted").length:null}</p>
//             </div>

//             <div className="w-52 h-24 shadow-xl bg-white mt-5 rounded flex flex-col items-center justify-center">
//               <span className="text-yellow-500 text-2xl">
//                 <GiExplosiveMeeting />
//               </span>
//               <p className="text-yellow-500 font-semibold">Upcoming Meetings</p>
//               <p className="text-lg font-bold text-yellow-500">{events.length}</p>
//             </div>

//             <div className="w-52 h-24 shadow-xl bg-white mt-5 rounded flex flex-col items-center justify-center">
//               <span className="text-green-600 text-2xl">
//                 <GrView />
//               </span>
//               <p className="text-green-600 font-semibold">Profile Views</p>
//               <p className="text-lg font-bold text-green-600">1</p>
//             </div>
//           </div>
//           <p className="text-xl font-bold ml-5 mt-10">Collabration Requests</p>
//           <span className="flex">
//             <div className="space-y-4 mt-5 ml-5">
//               {allRequests.length > 0
//                 ? allRequests.map((item) => (
//                     <div className="w-[550px] h-56  shadow-xl bg-white rounded-lg">
//                       {userDetails.length > 0
//                         ? userDetails
//                             .filter((specific) => specific?.user?._id === item?.investor?._id)
//                             .map((wow) => (
//                               <>
//                                 <span className="flex">   
//                                   <span className="flex ml-5  space-x-3 ">
//                                     <img
//                                       className="w-10 h-10 mt-3 rounded-full object-contain"
//                                       src={wow?.image}
//                                       alt=""
//                                     />
//                                     <div>
//                                       <p className="font-semibold mt-3">
//                                         {item?.investor?.name}
//                                       </p>
//                                       <p className="text-sm text-gray-400 mt-[-2px]">
//                                         about 3 days ago
//                                       </p>
//                                     </div>
//                                   </span>
//                                   <p className="w-24 h-8 ml-52 mt-4 rounded text-amber-900 items-center text-center bg-amber-200">
//                                     {item?.status}
//                                   </p>
//                                 </span>
//                                 <p className="ml-5 mt-3">{wow?.about}</p>
//                                 <span className="ml-5">
//                                   <span className="space-x-4">
//                                     {item?.status !== "accepted" ? (
//                                       <button
//                                         className="bg-red-500 text-white"
//                                         onClick={() =>
//                                           reject(item?._id, "rejected")
//                                         }
//                                       >
//                                         X Decline
//                                       </button>
//                                     ) : null}
//                                     {item?.status !== "accepted" ? (
//                                       <button
//                                         className="bg-green-500 text-white"
//                                         onClick={() =>
//                                           accept(item?._id, "accepted")
//                                         }
//                                       >
//                                         Accept
//                                       </button>
//                                     ) : null}
//                                   </span>
//                                   <button
//                                     onClick={() => navigate("/entre-message")}
//                                     className={`${
//                                       item?.status !== "accepted"
//                                         ? "bg-blue-500 text-white ml-44 mt-4"
//                                         : "bg-white border-1 border-black  mt-4"
//                                     }`}
//                                   >
//                                     Message
//                                   </button>
//                                   {item?.status === "accepted" ? (
//                                     <button
//                                       className={`${
//                                         item?.status === "accepted"
//                                           ? "bg-blue-500 text-white ml-72 mt-4"
//                                           : "bg-blue-500 text-white  mt-4"
//                                       }`}
//                                     >
//                                       Profile
//                                     </button>
//                                   ) : null}
//                                 </span>
//                               </>
//                             ))
//                         : null}
//                     </div>
//                   ))
//                 : null}
//             </div>
//             <div className="mx-auto mt-[-20px]">
//               {userDetails.length > 0
//                 ? userDetails
//                     .filter((specific) => specific?.user?.role === "investor")
//                     .map((item) => (
//                       <div
//                         key={item._id}
//                         className="w-72 h-[620px] bg-white mt-10  shadow-xl shadow-gray-200 ml-2 rounded"
//                       >
//                         <div className="flex">
//                           <img
//                             src={item?.image}
//                             className="w-24 h-24 rounded-full mt-3 ml-2"
//                           />
//                           <div className="ml-4 mt-10">
//                             <p className="font-bold text-xl">
//                               {item?.user?.name}
//                             </p>
//                             <p className="text-sm ">{item?.company}</p>
//                             <div className="text-center text-sm w-24 h-6 rounded mt-2 bg-green-200 text-green-700 ">
//                               <p className="space-x-3">{item?.stage &&
//                                 JSON.parse(item?.stage).map((stage, i) => (
//                                   <span key={i}>{stage}</span>
//                                 ))
//                                 }</p>
//                             </div>
//                           </div>
//                         </div>
//                         <p className="font-semibold ml-2 mt-6">Pitch Summary</p>
//                         <p className="ml-2">{item?.about}</p>
//                         <div className="flex justify-between">
//                           <p className="ml-2 mt-10">
//                             Funding Need <br />
//                             <span className="font-bold">{item?.fund}</span>{" "}
//                           </p>
//                           <p className="ml-2 mt-10 mr-2">
//                             Team Size <br />
//                             <span className="font-bold">12 people</span>{" "}
//                           </p>
//                         </div>
//                         <div className="w-full h-[1px] bg-gray-300 mt-7"></div>
//                         <div className="flex justify-center mt-4 space-x-1">
//                           <button className="flex border-1 border-black" onClick={() => navigate("/entre-message")}>
//                             <LuMessageCircleMore className="mt-[4px] text-xl" />{" "}
//                             <span className="ml-1">Message</span>
//                           </button>
//                           <button className="bg-blue-500 text-white flex">
//                             <GrView className="text-xl  mt-[4px]" />{" "}
//                             <span className="ml-1">View Profile</span>
//                           </button>
//                         </div>
//                         <div className="flex justify-center mt-4 space-x-1">
//                           <button className="bg-blue-500 text-white flex">
//                             <span className="ml-1">Collabration Request</span>
//                           </button>
//                         </div>
//                       </div>
//                     ))
//                 : null}
//             </div>
//           </span>
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useContext } from "react";
import Navbar from "../../component/navbar/Navbar";
import LeftSideBar from "../../component/left-side-bar/LeftSideBar";
import { InternshipContext } from "../../context/Context";
import { IoMdNotificationsOutline } from "react-icons/io";
import { VscAccount } from "react-icons/vsc";
import { GiExplosiveMeeting } from "react-icons/gi";
import { GrView } from "react-icons/gr";
import Footer from "../../component/footer/Footer";
import { LuMessageCircleMore } from "react-icons/lu";
import { useNavigate } from "react-router-dom";

export default function EntreDashboard() {
  const {
    userDetails,
    user,
    accept,
    allRequests,
    reject,
    events
  } = useContext(InternshipContext);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="flex flex-col lg:flex-row bg-gray-100">
        <LeftSideBar />
        
        <div className="flex-1 p-4 lg:p-6">
          {/* Welcome Section */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-800">Welcome, {user?.name}</h1>
            <p className="text-gray-600 mt-1">
              Here's what's happening with your startup today
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="bg-white rounded-lg shadow p-4 flex flex-col items-center justify-center transition-transform hover:scale-105">
              <IoMdNotificationsOutline className="text-blue-500 text-2xl mb-2" />
              <p className="text-blue-500 font-semibold text-sm">Pending Requests</p>
              <p className="text-lg font-bold text-blue-500">
                {allRequests.length > 0 ? allRequests.filter((specific) => specific?.status === "pending").length : 0}
              </p>
            </div>

            <div className="bg-white rounded-lg shadow p-4 flex flex-col items-center justify-center transition-transform hover:scale-105">
              <VscAccount className="text-green-500 text-2xl mb-2" />
              <p className="text-green-500 font-semibold text-sm">Total Connections</p>
              <p className="text-lg font-bold text-green-500">
                {allRequests.length > 0 ? allRequests.filter((specific) => specific?.status === "accepted").length : 0}
              </p>
            </div>

            <div className="bg-white rounded-lg shadow p-4 flex flex-col items-center justify-center transition-transform hover:scale-105">
              <GiExplosiveMeeting className="text-yellow-500 text-2xl mb-2" />
              <p className="text-yellow-500 font-semibold text-sm">Upcoming Meetings</p>
              <p className="text-lg font-bold text-yellow-500">{events.length}</p>
            </div>

            <div className="bg-white rounded-lg shadow p-4 flex flex-col items-center justify-center transition-transform hover:scale-105">
              <GrView className="text-green-600 text-2xl mb-2" />
              <p className="text-green-600 font-semibold text-sm">Profile Views</p>
              <p className="text-lg font-bold text-green-600">1</p>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Collaboration Requests */}
            <div className="w-full lg:w-2/3">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Collaboration Requests</h2>
              <div className="space-y-4">
                {allRequests.length > 0 ? (
                  allRequests.map((item) => (
                    <div key={item._id} className="bg-white rounded-lg shadow p-4">
                      {userDetails.filter((specific) => specific?.user?._id === item?.investor?._id).map((wow) => (
                        <div key={wow._id}>
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3">
                            <div className="flex items-center space-x-3 mb-2 sm:mb-0">
                              <img
                                className="w-10 h-10 rounded-full object-cover"
                                src={wow?.image}
                                alt={item?.investor?.name}
                              />
                              <div>
                                <p className="font-semibold">{item?.investor?.name}</p>
                                <p className="text-xs text-gray-500">about 3 days ago</p>
                              </div>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                              item?.status === "pending" ? "bg-amber-100 text-amber-800" : 
                              item?.status === "accepted" ? "bg-green-100 text-green-800" : 
                              "bg-red-100 text-red-800"
                            }`}>
                              {item?.status}
                            </span>
                          </div>
                          
                          <p className="text-gray-700 mb-4 text-sm">{wow?.about}</p>
                          
                          <div className="flex flex-wrap gap-2 justify-between items-center">
                            <div className="flex gap-2">
                              {item?.status !== "accepted" && (
                                <>
                                  <button
                                    onClick={() => reject(item?._id, "rejected")}
                                    className="px-3 py-1 bg-red-100 text-red-700 rounded-lg text-sm hover:bg-red-200 transition"
                                  >
                                    Decline
                                  </button>
                                  <button
                                    onClick={() => accept(item?._id, "accepted")}
                                    className="px-3 py-1 bg-green-100 text-green-700 rounded-lg text-sm hover:bg-green-200 transition"
                                  >
                                    Accept
                                  </button>
                                </>
                              )}
                            </div>
                            
                            <div className="flex gap-2">
                              <button
                                onClick={() => navigate("/entre-message")}
                                className={`px-3 py-1 rounded-lg text-sm ${
                                  item?.status !== "accepted" 
                                    ? "bg-blue-500 text-white hover:bg-blue-600" 
                                    : "border border-gray-300 text-gray-700 hover:bg-gray-100"
                                } transition`}
                              >
                                Message
                              </button>
                              
                              {item?.status === "accepted" && (
                                <button className="px-3 py-1 bg-blue-500 text-white rounded-lg text-sm hover:bg-blue-600 transition">
                                  Profile
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 text-center py-4">No collaboration requests yet</p>
                )}
              </div>
            </div>

            {/* Investor Profiles Sidebar */}
            <div className="w-full lg:w-1/3 mt-6 lg:mt-0">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Suggested Investors</h2>
              <div className="space-y-4">
                {userDetails
                  .filter((specific) => specific?.user?.role === "investor")
                  .map((item) => (
                    <div key={item._id} className="bg-white rounded-lg shadow p-4">
                      <div className="flex items-start space-x-3 mb-4">
                        <img
                          src={item?.image}
                          alt={item?.user?.name}
                          className="w-16 h-16 rounded-full object-cover"
                        />
                        <div>
                          <p className="font-bold text-lg">{item?.user?.name}</p>
                          <p className="text-sm text-gray-600">{item?.company}</p>
                          <div className="mt-1 flex flex-wrap gap-1">
                            {item?.stage && JSON.parse(item?.stage).map((stage, i) => (
                              <span key={i} className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded">
                                {stage}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      
                      <div className="mb-4">
                        <p className="font-semibold text-sm mb-1">Pitch Summary</p>
                        <p className="text-gray-700 text-sm line-clamp-3">{item?.about}</p>
                      </div>
                      
                      <div className="flex justify-between mb-4">
                        <div>
                          <p className="text-xs text-gray-500">Funding Need</p>
                          <p className="font-bold text-sm">{item?.fund}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Team Size</p>
                          <p className="font-bold text-sm">12 people</p>
                        </div>
                      </div>
                      
                      <div className="border-t border-gray-200 pt-3">
                        <div className="flex flex-col sm:flex-row gap-2">
                          <button 
                            onClick={() => navigate("/entre-message")}
                            className="flex items-center justify-center gap-1 px-3 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 transition"
                          >
                            <LuMessageCircleMore className="text-lg" />
                            <span>Message</span>
                          </button>
                          <button className="flex items-center justify-center gap-1 px-3 py-2 bg-blue-500 text-white rounded-lg text-sm hover:bg-blue-600 transition">
                            <GrView className="text-lg" />
                            <span>View Profile</span>
                          </button>
                        </div>
                        
                        <button className="w-full mt-2 px-3 py-2 bg-blue-500 text-white rounded-lg text-sm hover:bg-blue-600 transition">
                          Collaboration Request
                        </button>
                      </div>
                    </div>
                  ))
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}