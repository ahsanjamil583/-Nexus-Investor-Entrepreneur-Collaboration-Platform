// import { useContext } from "react";
// import Footer from "../../component/footer/Footer";
// import LeftSideBar from "../../component/left-side-bar/LeftSideBar";
// import Navbar from "../../component/navbar/Navbar";
// import { InternshipContext } from "../../context/Context";
// import { VscAccount } from "react-icons/vsc";
// import { useNavigate } from "react-router-dom";

// export default function EntreProfile() {
//   const navigate = useNavigate();
//   const {
//     userDetails,
//     user,
//     specificStartup,
//     sendCollabrationRequest,
//     currentStatus,
//   } = useContext(InternshipContext);

//   return (
//     <>
//       <div>
//         <Navbar />
//         <div className="flex bg-gray-100">
//           <LeftSideBar />

//           <div className="p-6 bg-gray-100 min-h-screen">
//             <div className="bg-white p-6 rounded-lg shadow-md flex justify-between items-center">
//               <div className="flex items-center space-x-4">
//                 {userDetails.length > 0 && specificStartup
//                   ? userDetails
//                       .filter(
//                         (specific) =>
//                           specific.user?._id === specificStartup?.user?._id
//                       )
//                       .map((item) => (
//                         <img
//                           src={item?.image}
//                           alt="profile"
//                           className="w-20 h-20 rounded-full object-contain"
//                         />
//                       ))
//                   : userDetails
//                       .filter((specific) => specific.user?._id === user?.id)
//                       .map((item) => (
//                         <img
//                           src={item?.image}
//                           alt="profile"
//                           className="w-20 h-20 rounded-full object-contain"
//                         />
//                       ))}
//                 <div>
//                   <h2 className="text-xl font-bold">
//                     {specificStartup ? specificStartup?.user?.name : user?.name}
//                   </h2>
//                   <p className="text-gray-500 flex ">
//                     {specificStartup ? specificStartup?.user?.role : user?.role}{" "}
//                     •{" "}
//                     {specificStartup
//                       ? userDetails
//                           .filter(
//                             (item) =>
//                               item.user?._id === specificStartup?.user?._id
//                           )
//                           .map((arr) => (
//                             <p className="ml-2">{arr.investments}</p>
//                           ))
//                       : userDetails
//                           .filter((item) => item.user?._id === user?.id)
//                           .map((arr) => (
//                             <p className="ml-2">{arr.investments}</p>
//                           ))}
//                   </p>
//                   <span className="flex space-x-2 w-72">
//                     {userDetails.length > 0 && specificStartup
//                       ? userDetails
//                           .filter(
//                             (specific) =>
//                               specific.user?._id === specificStartup?.user?._id
//                           )
//                           .map((item) => (
//                             <div className="flex gap-2 mt-1">
//                               <p className="bg-green-100 text-green-600 px-2 py-1 text-xs rounded flex">
//                                 {item?.stage &&
//                                   JSON.parse(item?.stage).map((stage, i) => (
//                                     <span key={i}>{stage}</span>
//                                   ))}
//                               </p>
//                             </div>
//                           ))
//                       : userDetails
//                           .filter((specific) => specific.user?._id === user?.id)
//                           .map((item) => (
//                             <div className="text-center text-sm w-24 h-6 rounded mt-2 bg-green-200 text-green-700">
//                               <p>
//                                 {item?.stage &&
//                                   JSON.parse(item?.stage).map((stage, i) => (
//                                     <span key={i}>{stage}</span>
//                                   ))}
//                               </p>
//                             </div>
//                           ))}
//                   </span>
//                 </div>
//               </div>
//               {specificStartup ? (
//                 <span className="space-x-3">
//                   <button className="text-black bg-white border-1 border-black">
//                     Message
//                   </button>
//                   <button
//                     className={`${
//                       currentStatus === "pending"
//                         ? "bg-blue-300 text-white"
//                         : "bg-blue-500 text-white"
//                     }`}
//                     onClick={() =>
//                       sendCollabrationRequest(
//                         user?.id,
//                         specificStartup?.user?._id
//                       )
//                     }
//                   >
//                     Collab Request
//                   </button>
//                 </span>
//               ) : (
//                 <button className="border px-4 py-2 rounded text-gray-600 hover:bg-gray-100 border-1 border-black flex space-x-2">
//                   <VscAccount className="text-xl m-[3px]" /> Edit Profile
//                 </button>
//               )}
//             </div>

//             <div className="bg-white p-6 rounded-lg shadow-md mt-6">
//               <h3 className="font-bold text-lg"></h3>
//               {userDetails.length > 0 && specificStartup
//                 ? userDetails
//                     .filter(
//                       (specific) =>
//                         specific.user?._id === specificStartup?.user?._id
//                     )
//                     .map((item) => (
//                       <p className="text-gray-600 mt-2">{item?.about}</p>
//                     ))
//                 : userDetails
//                     .filter((specific) => specific.user?._id === user?.id)
//                     .map((item) => (
//                       <p className="text-gray-600 mt-2">{item?.about}</p>
//                     ))}
//             </div>

//             <div className="grid grid-cols-3 gap-6 mt-6">
//               <div className="col-span-2 bg-white p-6 rounded-lg shadow-md">
//                 <h3 className="font-bold text-lg">Startup Overview</h3>
//                 <div className="mt-4">
//                   {userDetails.length > 0 && specificStartup
//                     ? userDetails
//                         .filter(
//                           (specific) =>
//                             specific.user?._id === specificStartup?.user?._id
//                         )
//                         .map((item) => (
//                           <div>
//                             <p>{item?.overview}</p>
//                           </div>
//                         ))
//                     : userDetails
//                         .filter((specific) => specific.user?._id === user?.id)
//                         .map((item) => (
//                           <div>
//                             <p>{item?.overview}</p>
//                           </div>
//                         ))}
//                 </div>
//               </div>

//               <div className="bg-white p-6 rounded-lg shadow-md">
//                 <h3 className="font-bold text-lg">Funding</h3>
//                 <p className="mt-3 text-gray-600 space-y-1">
//                   <p className="font-semibold">Current Round</p>{" "}
//                   <p className="text-black font-semibold">$1.5M</p>
//                 </p>
//                 <p className="mt-2 text-gray-600 space-y-1">
//                   <p className="font-semibold">Valuation</p>{" "}
//                   <p className="text-black font-semibold">$8M - $12M</p>
//                 </p>
//                 <p className="mt-2 text-gray-600 space-y-1">
//                   <p className="font-semibold">Previous Funding</p>{" "}
//                   <p className="text-black font-semibold">$750K Seed (2025)</p>
//                 </p>
//                 <div className="mt-4 space-y-3">
//                   <p className="font-semibold mt-8">Funding Timeline</p>
//                   <div className="mt-2">
//                     <span className=" space-x-2 w-72 space-y-2">
//                       {userDetails.length > 0 && specificStartup
//                         ? userDetails
//                             .filter(
//                               (specific) =>
//                                 specific.user?._id ===
//                                 specificStartup?.user?._id
//                             )
//                             .map((item) => (
//                               <div className="flex justify-between ">
//                                 <span className="bg-amber-100 text-amber-600 px-2 py-1 text-xs rounded flex">
//                                   {item?.stage &&
//                                     JSON.parse(item?.stage).map((stage, i) => (
//                                       <div className="">
//                                         <p className=" w-11 ">{stage}</p>
//                                       </div>
//                                     ))}
//                                 </span>
//                                 <span className="bg-green-200 rounded-lg text-green-700 w-24 text-center h-7">
//                                   Completed
//                                 </span>
//                               </div>
//                             ))
//                         : userDetails
//                             .filter(
//                               (specific) => specific.user?._id === user?.id
//                             )
//                             .map((item) => (
//                               <div className="flex justify-between ">
//                                 <span className="bg-amber-100 text-amber-600 px-2 py-1 text-xs rounded flex">
//                                   {item?.stage &&
//                                     JSON.parse(item?.stage).map((stage, i) => (
//                                       <div className="">
//                                         <p className=" w-11 ">{stage}</p>
//                                       </div>
//                                     ))}
//                                 </span>
//                                 <span className="bg-green-200 rounded-lg text-green-700 w-24 text-center h-7">
//                                   Completed
//                                 </span>
//                               </div>
//                             ))}
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="grid grid-cols-3 gap-6 mt-6">
//               <div className="col-span-2 bg-white p-6 rounded-lg shadow-md">
//                 <h3 className="font-bold text-lg ml-7">Team</h3>
//                 <div className="grid grid-cols-2 gap-4 mt-4">
//                   {userDetails.length > 0 && specificStartup
//                     ? userDetails
//                         .filter(
//                           (specific) =>
//                             specific.user?.role === "entrepreneur" &&
//                             specific.user?._id !== specificStartup?.user?._id
//                         )
//                         .map((item) => (
//                           <div className="flex w-56 h-20 border-2 border-gray-200 items-center mx-auto space-x-3 rounded-lg">
//                             <img
//                               src={item?.image}
//                               className="w-10 h-10 rounded-full object-contain mt-2 ml-4 "
//                             />
//                             <div>
//                               <p>{item.user?.name}</p>
//                               <p className="text-sm text-gray-500">
//                                 {item?.company
//                                   .split(" ")
//                                   .splice(2, 4)
//                                   .join(" ")}
//                               </p>
//                             </div>
//                           </div>
//                         ))
//                     : userDetails
//                         .filter(
//                           (specific) =>
//                             specific.user?.role === "entrepreneur" &&
//                             specific.user?._id !== user?.id
//                         )
//                         .map((item) => (
//                           <div className="flex w-56 h-20 border-2 border-gray-200 items-center mx-auto space-x-3 rounded-lg">
//                             <img
//                               src={item?.image}
//                               className="w-10 h-10 rounded-full object-contain mt-2 ml-4 "
//                             />
//                             <div>
//                               <p>{item.user?.name}</p>
//                               <p className="text-sm text-gray-500">
//                                 {item?.company
//                                   .split(" ")
//                                   .splice(2, 4)
//                                   .join(" ")}
//                               </p>
//                             </div>
//                           </div>
//                         ))}
//                 </div>
//               </div>

//               <div className="bg-white rounded-2xl shadow p-5">
//                 <h2 className="text-lg font-semibold mb-4">Documents</h2>
//                 <hr className="mb-4" />

//                 <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
//                   <div className="flex items-center gap-3">
//                     <div className="p-2 bg-blue-100 rounded-lg"></div>
//                     <div>
//                       <p className="font-medium">Pitch Deck</p>
//                       <p className="text-xs text-gray-500">
//                         Updated 2 months ago
//                       </p>
//                     </div>
//                   </div>
//                   <button className="px-4 py-1 bg-white border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-200 transition">
//                     View
//                   </button>
//                 </div>

//                 <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition mt-3">
//                   <div className="flex items-center gap-3">
//                     <div className="p-2 bg-blue-100 rounded-lg"></div>
//                     <div>
//                       <p className="font-medium">Business Plan</p>
//                       <p className="text-xs text-gray-500">
//                         Updated 1 month ago
//                       </p>
//                     </div>
//                   </div>
//                   <button className="px-4 py-1 bg-white border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-200 transition">
//                     View
//                   </button>
//                 </div>

//                 <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition mt-3">
//                   <div className="flex items-center gap-3">
//                     <div className="p-2 bg-blue-100 rounded-lg"></div>
//                     <div>
//                       <p className="font-medium">Financial Projections</p>
//                       <p className="text-xs text-gray-500">
//                         Updated 2 weeks ago
//                       </p>
//                     </div>
//                   </div>
//                   <button className="px-4 py-1 bg-white border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-200 transition">
//                     View
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }


import { useContext } from "react";
import Footer from "../../component/footer/Footer";
import LeftSideBar from "../../component/left-side-bar/LeftSideBar";
import Navbar from "../../component/navbar/Navbar";
import { InternshipContext } from "../../context/Context";
import { VscAccount } from "react-icons/vsc";
import { useNavigate } from "react-router-dom";

export default function EntreProfile() {
  const navigate = useNavigate();
  const {
    userDetails,
    user,
    specificStartup,
    sendCollabrationRequest,
    currentStatus,
  } = useContext(InternshipContext);
  console.log(user)
  console.log(userDetails)
  console.log(user?.id);
console.log(userDetails.map(u => u.user?._id));


  return (
    <>
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <div className="flex flex-col lg:flex-row bg-gray-100">
          <LeftSideBar />

          <div className="flex-1 p-4 lg:p-6">
            {/* Profile Header */}
            <div className="bg-white p-4 lg:p-6 rounded-lg shadow-md flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex items-center space-x-4">
                {userDetails.length > 0 && specificStartup
                  ? userDetails
                      .filter(
                        (specific) =>
                          specific.user?._id === specificStartup?.user?._id
                      )
                      .map((item) => (
                        <img
                          src={item?.image}
                          alt="profile"
                          className="w-16 h-16 lg:w-20 lg:h-20 rounded-full object-cover"
                        />
                      ))
                  : userDetails
                      .filter((specific) => specific.user?._id === user?._id)
                      .map((item) => (
                        <img
                          src={item?.image}
                          alt="profile"
                          className="w-16 h-16 lg:w-20 lg:h-20 rounded-full object-cover"
                        />
                      ))}
                <div>
                  <h2 className="text-xl font-bold">
                    {specificStartup ? specificStartup?.user?.name : user?.name}
                  </h2>
                  <p className="text-gray-500 flex flex-wrap items-center gap-1 mt-1">
                    <span>{specificStartup ? specificStartup?.user?.role : user?.role}</span>
                    <span>•</span>
                    <span>
                      {specificStartup
                        ? userDetails
                            .filter(
                              (item) =>
                                item.user?._id === specificStartup?.user?._id
                            )
                            .map((arr) => arr.investments)
                        : userDetails
                            .filter((item) => item.user?._id === user?._id)
                            .map((arr) => arr.investments)}
                    </span>
                  </p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {userDetails.length > 0 && specificStartup
                      ? userDetails
                          .filter(
                            (specific) =>
                              specific.user?._id === specificStartup?.user?._id
                          )
                          .map((item) => (
                            <div className="flex gap-2">
                              {item?.stage &&
                                JSON.parse(item?.stage).map((stage, i) => (
                                  <span key={i} className="bg-green-100 text-green-600 px-2 py-1 text-xs rounded">
                                    {stage}
                                  </span>
                                ))}
                            </div>
                          ))
                      : userDetails
                          .filter((specific) => specific.user?._id === user?._id)
                          .map((item) => (
                            <div>
                              {item?.stage &&
                                JSON.parse(item?.stage).map((stage, i) => (
                                  <span key={i} className="bg-green-100 text-green-600 px-2 py-1 text-xs rounded">
                                    {stage}
                                  </span>
                                ))}
                            </div>
                          ))}
                  </div>
                </div>
              </div>
              {specificStartup ? (
                <div className="flex gap-2 w-full sm:w-auto justify-end">
                  <button className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg text-sm hover:bg-gray-50 transition">
                    Message
                  </button>
                  <button
                    className={`px-4 py-2 rounded-lg text-sm text-white ${
                      currentStatus === "pending"
                        ? "bg-blue-300 cursor-not-allowed"
                        : "bg-blue-500 hover:bg-blue-600"
                    } transition`}
                    onClick={() =>
                      sendCollabrationRequest(
                        user?.id,
                        specificStartup?.user?._id
                      )
                    }
                    disabled={currentStatus === "pending"}
                  >
                    {currentStatus === "pending" ? "Request Sent" : "Collab Request"}
                  </button>
                </div>
              ) : (
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition w-full sm:w-auto justify-center">
                  <VscAccount className="text-lg" />
                  <span>Edit Profile</span>
                </button>
              )}
            </div>

            {/* About Section */}
            <div className="bg-white p-4 lg:p-6 rounded-lg shadow-md mt-4 lg:mt-6">
              <h3 className="font-bold text-lg mb-2">About</h3>
              {userDetails.length > 0 && specificStartup
                ? userDetails
                    .filter(
                      (specific) =>
                        specific.user?._id === specificStartup?.user?._id
                    )
                    .map((item) => (
                      <p className="text-gray-600">{item?.about}</p>
                    ))
                : userDetails
                    .filter((specific) => specific.user?._id === user?._id)
                    .map((item) => (
                      <p className="text-gray-600">{item?.about}</p>
                    ))}
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6 mt-4 lg:mt-6">
              {/* Startup Overview */}
              <div className="lg:col-span-2 bg-white p-4 lg:p-6 rounded-lg shadow-md">
                <h3 className="font-bold text-lg mb-4">Startup Overview</h3>
                <div>
                  {userDetails.length > 0 && specificStartup
                    ? userDetails
                        .filter(
                          (specific) =>
                            specific.user?._id === specificStartup?.user?._id
                        )
                        .map((item) => (
                          <div>
                            <p className="text-gray-600">{item?.overview}</p>
                          </div>
                        ))
                    : userDetails
                        .filter((specific) => specific.user?._id === user?._id)
                        .map((item) => (
                          <div>
                            <p className="text-gray-600">{item?.overview}</p>
                          </div>
                        ))}
                </div>
              </div>

              {/* Funding Section */}
              <div className="bg-white p-4 lg:p-6 rounded-lg shadow-md">
                <h3 className="font-bold text-lg mb-4">Funding</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-500">Current Round</p>
                    <p className="text-black font-semibold">$1.5M</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Valuation</p>
                    <p className="text-black font-semibold">$8M - $12M</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Previous Funding</p>
                    <p className="text-black font-semibold">$750K Seed (2025)</p>
                  </div>
                  
                  <div className="pt-4 border-t border-gray-200">
                    <p className="font-semibold mb-3">Funding Timeline</p>
                    <div className="space-y-2">
                      {userDetails.length > 0 && specificStartup
                        ? userDetails
                            .filter(
                              (specific) =>
                                specific.user?._id ===
                                specificStartup?.user?._id
                            )
                            .map((item) => (
                              <div className="flex justify-between items-center">
                                <div className="flex gap-2">
                                  {item?.stage &&
                                    JSON.parse(item?.stage).map((stage, i) => (
                                      <span key={i} className="bg-amber-100 text-amber-600 px-2 py-1 text-xs rounded">
                                        {stage}
                                      </span>
                                    ))}
                                </div>
                                <span className="bg-green-100 text-green-700 px-2 py-1 text-xs rounded">
                                  Completed
                                </span>
                              </div>
                            ))
                        : userDetails
                            .filter(
                              (specific) => specific.user?._id === user?.id
                            )
                            .map((item) => (
                              <div className="flex justify-between items-center">
                                <div className="flex gap-2">
                                  {item?.stage &&
                                    JSON.parse(item?.stage).map((stage, i) => (
                                      <span key={i} className="bg-amber-100 text-amber-600 px-2 py-1 text-xs rounded">
                                        {stage}
                                      </span>
                                    ))}
                                </div>
                                <span className="bg-green-100 text-green-700 px-2 py-1 text-xs rounded">
                                  Completed
                                </span>
                              </div>
                            ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Team and Documents Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6 mt-4 lg:mt-6">
              {/* Team Section */}
              <div className="lg:col-span-2 bg-white p-4 lg:p-6 rounded-lg shadow-md">
                <h3 className="font-bold text-lg mb-4">Team</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {userDetails.length > 0 && specificStartup
                    ? userDetails
                        .filter(
                          (specific) =>
                            specific.user?.role === "entrepreneur" &&
                            specific.user?._id !== specificStartup?.user?._id
                        )
                        .map((item) => (
                          <div className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
                            <img
                              src={item?.image}
                              className="w-10 h-10 rounded-full object-cover"
                            />
                            <div className="ml-3">
                              <p className="font-medium">{item.user?.name}</p>
                              <p className="text-sm text-gray-500">
                                {item?.company
                                  .split(" ")
                                  .splice(2, 4)
                                  .join(" ")}
                              </p>
                            </div>
                          </div>
                        ))
                    : userDetails
                        .filter(
                          (specific) =>
                            specific.user?.role === "entrepreneur" &&
                            specific.user?._id !== user?.id
                        )
                        .map((item) => (
                          <div className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
                            <img
                              src={item?.image}
                              className="w-10 h-10 rounded-full object-cover"
                            />
                            <div className="ml-3">
                              <p className="font-medium">{item.user?.name}</p>
                              <p className="text-sm text-gray-500">
                                {item?.company
                                  .split(" ")
                                  .splice(2, 4)
                                  .join(" ")}
                              </p>
                            </div>
                          </div>
                        ))}
                </div>
              </div>

              {/* Documents Section */}
              <div className="bg-white p-4 lg:p-6 rounded-lg shadow-md">
                <h2 className="text-lg font-semibold mb-4">Documents</h2>
                <div className="border-t border-gray-200 pt-4 space-y-3">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg"></div>
                      <div>
                        <p className="font-medium text-sm">Pitch Deck</p>
                        <p className="text-xs text-gray-500">
                          Updated 2 months ago
                        </p>
                      </div>
                    </div>
                    <button className="px-3 py-1 bg-white border border-gray-300 rounded text-xs font-medium hover:bg-gray-200 transition">
                      View
                    </button>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg"></div>
                      <div>
                        <p className="font-medium text-sm">Business Plan</p>
                        <p className="text-xs text-gray-500">
                          Updated 1 month ago
                        </p>
                      </div>
                    </div>
                    <button className="px-3 py-1 bg-white border border-gray-300 rounded text-xs font-medium hover:bg-gray-200 transition">
                      View
                    </button>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg"></div>
                      <div>
                        <p className="font-medium text-sm">Financial Projections</p>
                        <p className="text-xs text-gray-500">
                          Updated 2 weeks ago
                        </p>
                      </div>
                    </div>
                    <button className="px-3 py-1 bg-white border border-gray-300 rounded text-xs font-medium hover:bg-gray-200 transition">
                      View
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}