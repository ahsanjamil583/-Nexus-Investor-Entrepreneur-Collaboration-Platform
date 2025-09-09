// import Navbar from "../../component/navbar/Navbar";
// import { VscAccount } from "react-icons/vsc";
// import { GiExplosiveMeeting } from "react-icons/gi";
// import { PiShootingStarThin } from "react-icons/pi";
// import { useContext } from "react";
// import { InternshipContext } from "../../context/Context";
// import { LuMessageCircleMore } from "react-icons/lu";
// import { GrView } from "react-icons/gr";
// import Footer from "../../component/footer/Footer";
// import InvesterSideBar from "../../component/invester-side-bar/InvesterSideBar";
// import InvesterNavbar from "../../component/navbar/investerNavbar";
// import { useNavigate } from "react-router-dom";

// export default function InvestorDashboard() {
//   const { userDetails, allRequests, user } = useContext(InternshipContext);
//   const navigate = useNavigate();
//   // console.log(allRequests.filter((specific) => specific?.status==="accepted" && specific?.investor._id===user?.id).map((item) => (console.log(item?.investor._id))))

//   return (
//     <>
//       <div>
//         <InvesterNavbar />
//         <div className="flex bg-gray-100">
//           <InvesterSideBar />
//           <div>
//             <div>
//               <p className="ml-5 font-bold text-xl mt-5">Discover Startups</p>
//               <div className="flex">
//                 <p className="ml-5   mt-1">
//                   Find and connect with promising entrepreneurs
//                 </p>
//                 <button
//                   className="bg-blue-500 text-white ml-96"
//                   onClick={() => navigate("/startup")}
//                 >
//                   + View All Startups
//                 </button>
//               </div>
//               <div className="grid grid-cols-3 space-x-5 mt-5 ml-24">
//                 <div className="w-52 h-24 shadow-xl bg-white mt-5 rounded flex flex-col items-center justify-center">
//                   <span className="text-blue-500 text-2xl">
//                     <PiShootingStarThin />
//                   </span>
//                   <p className="text-blue-500 font-semibold">Total Startups</p>
//                   <p className="text-lg font-bold text-blue-500">
//                     {
//                       userDetails.filter(
//                         (specific) => specific?.user?.role === "entrepreneur"
//                       ).length
//                     }
//                   </p>
//                 </div>

//                 <div className="w-52 h-24 shadow-xl bg-white mt-5 rounded flex flex-col items-center justify-center">
//                   <span className="text-green-500 text-2xl">
//                     <VscAccount />
//                   </span>
//                   <p className="text-green-500 font-semibold">
//                     Your Connections
//                   </p>
//                   <p className="text-lg font-bold text-green-500">
//                     {
//                       allRequests.filter(
//                         (specific) =>
//                           specific?.status === "accepted" &&
//                           specific?.user?._id === specific.investor?._d
//                       ).length
//                     }
//                   </p>
//                 </div>

//                 <div className="w-52 h-24 shadow-xl bg-white mt-5 rounded flex flex-col items-center justify-center">
//                   <span className="text-yellow-500 text-2xl">
//                     <GiExplosiveMeeting />
//                   </span>
//                   <p className="text-yellow-500 font-semibold">Industries</p>
//                   <p className="text-lg font-bold text-yellow-500">
//                     {
//                       userDetails.filter(
//                         (specific) => specific?.user?.role === "entrepreneur"
//                       ).length
//                     }
//                   </p>
//                 </div>
//               </div>
//               <div className="w-[940px] h-[750px] bg-white ml-5 mt-10 rounded">
//                 <p className="font-bold text-xl ml-5 pt-7">Featured Startups</p>
//                 <div className="w-full h-[1px] bg-gray-300 mt-7"></div>
//                 <div>
//                   <ul className="grid grid-cols-3 gap-4">
//                     {userDetails.length > 0
//                       ? userDetails
//                           .filter(
//                             (specific) => specific.user.role === "entrepreneur"
//                           )
//                           .map((item) => (
//                             <div
//                               key={item._id}
//                               className="w-72 h-[510px] bg-gray-200 mt-10  shadow-xl shadow-gray-200 ml-2 rounded cursor-pointer"
//                             >
//                               <div className="flex">
//                                 <img
//                                   src={item?.image}
//                                   className="w-24 h-24 rounded-full mt-3 ml-2 object-contain"
//                                 />
//                                 <div className="ml-4 mt-10">
//                                   <p className="font-bold text-xl">
//                                     {item?.user?.name}
//                                   </p>
//                                   <p className="text-sm ">{item?.company}</p>
//                                   <div className="text-center text-sm w-24 h-6 rounded mt-2 bg-green-200 text-green-700">
//                                     <p className="space-x-3">
//                                       {item?.stage &&
//                                         JSON.parse(item?.stage).map(
//                                           (stage, i) => (
//                                             <span key={i}>{stage}</span>
//                                           )
//                                         )}
//                                     </p>
//                                   </div>                   
//                                 </div>
//                               </div>
//                               <p className="font-semibold ml-2 mt-6">
//                                 Pitch Summary
//                               </p>
//                               <p className="ml-2">{item?.about}</p>
//                               <div className="flex justify-between">
//                                 <p className="ml-2 mt-10">
//                                   Funding Need <br />{" "}
//                                   <span className="font-bold">$1.5M</span>{" "}
//                                 </p>
//                                 <p className="ml-2 mt-10 mr-2">
//                                   Team Size <br />{" "}
//                                   <span className="font-bold">12 people</span>{" "}
//                                 </p>
//                               </div>
//                               <div className="w-full h-[1px] bg-gray-300 mt-7"></div>
//                               <div className="flex justify-center mt-4 space-x-1">
//                                 <button className="flex" onClick={() => navigate("/investor-message")}>
//                                   <LuMessageCircleMore className="mt-[4px]  " />{" "}
//                                   <span className="ml-2 text-sm">Message</span>
//                                 </button>
//                               </div>
//                               <div className="flex justify-center mt-5">
//                                 <button className="bg-blue-500 text-white flex">
//                                   <GrView className="  mt-[4px]" />{" "}
//                                   <span className="ml-1 text-sm">View Profile</span>
//                                 </button>
//                               </div>
//                             </div>
//                           ))
//                       : null}
//                   </ul>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }



import Navbar from "../../component/navbar/Navbar";
import { VscAccount } from "react-icons/vsc";
import { GiExplosiveMeeting } from "react-icons/gi";
import { PiShootingStarThin } from "react-icons/pi";
import { useContext } from "react";
import { InternshipContext } from "../../context/Context";
import { LuMessageCircleMore } from "react-icons/lu";
import { GrView } from "react-icons/gr";
import Footer from "../../component/footer/Footer";
import InvesterSideBar from "../../component/invester-side-bar/InvesterSideBar";
import InvesterNavbar from "../../component/navbar/investerNavbar";
import { useNavigate } from "react-router-dom";

export default function InvestorDashboard() {
  const { userDetails, allRequests, user } = useContext(InternshipContext);
  const navigate = useNavigate();

  return (
    <>
      <div className="min-h-screen bg-gray-100">
        <InvesterNavbar />
        <div className="flex flex-col md:flex-row">
          <InvesterSideBar />
          <div className="flex-1 p-4 md:p-6">
            <p className="ml-2 md:ml-5 font-bold text-xl mt-5">Discover Startups</p>
            <div className="flex flex-col md:flex-row items-start md:items-center mt-1">
              <p className="ml-2 md:ml-5 text-gray-700">
                Find and connect with promising entrepreneurs
              </p>
              <button
                className="bg-blue-500 text-white px-4 py-2 rounded mt-2 md:mt-0 md:ml-auto hover:bg-blue-600 transition"
                onClick={() => navigate("/startup")}
              >
                + View All Startups
              </button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-5">
              <div className="shadow-xl bg-white rounded p-4 flex flex-col items-center justify-center">
                <span className="text-blue-500 text-3xl">
                  <PiShootingStarThin />
                </span>
                <p className="text-blue-500 font-semibold mt-2">Total Startups</p>
                <p className="text-lg font-bold text-blue-500 mt-1">
                  {userDetails.filter((specific) => specific?.user?.role === "entrepreneur").length}
                </p>
              </div>

              <div className="shadow-xl bg-white rounded p-4 flex flex-col items-center justify-center">
                <span className="text-green-500 text-3xl">
                  <VscAccount />
                </span>
                <p className="text-green-500 font-semibold mt-2">Your Connections</p>
                <p className="text-lg font-bold text-green-500 mt-1">
                  {allRequests.filter(
                    (specific) =>
                      specific?.status === "accepted" &&
                      specific?.user?._id === specific.investor?._d
                  ).length}
                </p>
              </div>

              <div className="shadow-xl bg-white rounded p-4 flex flex-col items-center justify-center">
                <span className="text-yellow-500 text-3xl">
                  <GiExplosiveMeeting />
                </span>
                <p className="text-yellow-500 font-semibold mt-2">Industries</p>
                <p className="text-lg font-bold text-yellow-500 mt-1">
                  {userDetails.filter((specific) => specific?.user?.role === "entrepreneur").length}
                </p>
              </div>
            </div>

            {/* Featured Startups */}
            <div className="bg-white rounded p-4 mt-10 w-full overflow-x-auto">
              <p className="font-bold text-xl mb-3">Featured Startups</p>
              <div className="w-full h-[1px] bg-gray-300 mb-5"></div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {userDetails.length > 0
                  ? userDetails
                      .filter((specific) => specific.user?.role === "entrepreneur")
                      .map((item) => (
                        <div
                          key={item._id}
                          className="bg-gray-100 rounded shadow p-4 cursor-pointer hover:shadow-lg transition"
                        >
                          <div className="flex flex-col sm:flex-row items-center sm:items-start">
                            <img
                              src={item?.image}
                              className="w-24 h-24 rounded-full object-cover mb-3 sm:mb-0"
                            />
                            <div className="sm:ml-4 text-center sm:text-left">
                              <p className="font-bold text-xl">{item?.user?.name}</p>
                              <p className="text-sm text-gray-600">{item?.company}</p>
                              <div className="text-center sm:text-left text-sm w-full h-6 rounded mt-2 bg-green-200 text-green-700 flex items-center justify-center">
                                {item?.stage &&
                                  JSON.parse(item?.stage).map((stage, i) => (
                                    <span key={i} className="mx-1">{stage}</span>
                                  ))}
                              </div>
                            </div>
                          </div>
                          <p className="font-semibold mt-4">Pitch Summary</p>
                          <p className="text-gray-700">{item?.about}</p>
                          <div className="flex flex-col sm:flex-row justify-between mt-4 text-sm text-gray-700">
                            <p>
                              Funding Need <br />
                              <span className="font-bold">$1.5M</span>
                            </p>
                            <p className="mt-2 sm:mt-0">
                              Team Size <br />
                              <span className="font-bold">12 people</span>
                            </p>
                          </div>
                          <div className="w-full h-[1px] bg-gray-300 my-4"></div>
                          <div className="flex justify-around mt-2">
                            <button
                              className="flex items-center text-blue-500 hover:text-blue-700 transition"
                              onClick={() => navigate("/investor-message")}
                            >
                              <LuMessageCircleMore className="mr-1" />
                              Message
                            </button>
                            <button className="flex items-center bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition">
                              <GrView className="mr-1" />
                              View Profile
                            </button>
                          </div>
                        </div>
                      ))
                  : null}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
