// import React, { useContext } from "react";
// import InvesterSideBar from "../../component/invester-side-bar/InvesterSideBar";
// import { InternshipContext } from "../../context/Context";
// import { VscAccount } from "react-icons/vsc";
// import InvesterNavbar from "../../component/navbar/investerNavbar";


// export default function InvesterProfile() {
//   const { user, userDetails } = useContext(InternshipContext);
  

//   return (
//     <>
//       <div>
//         <InvesterNavbar />
//         <div className="flex bg-gray-100">
//           <InvesterSideBar />

//           <div className="p-6 bg-gray-100 min-h-screen">
//             <div className="bg-white p-6 rounded-lg shadow-md flex justify-between items-center">
//               <div className="flex items-center space-x-4">
//                 {
//                   userDetails.length>0?
//                   userDetails
//                   .filter((specific) => (specific.user?._id === user?.id))
//                   .map((item) => (
//                     <img
//                   src={item?.image}
//                   alt="profile"
//                   className="w-20 h-20 rounded-full"
//                 />
//                   ))
//                   :null
//                 }
//                 <div>
//                   <h2 className="text-xl font-bold">{user?.name}</h2>
//                   <p className="text-gray-500"> {user?.role} • 12 investments</p>
//                   <div className="flex gap-2 mt-1">
//                     <span className="bg-green-100 text-green-600 px-2 py-1 text-xs rounded">
//                       {
//                         userDetails.length>0?
//                         userDetails.filter((specific) => specific?.user?._id === user?.id)
//                         .map((item) => (
//                           <>
//                             <p className="space-x-3">
//                               {item?.stage &&
//                                 JSON.parse(item?.stage).map((stage, i) => (
//                                   <span key={i}>{stage}</span>
//                                 ))
//                               }
//                             </p>
//                           </>
//                         ))
//                         :null
//                       }
//                     </span>
//                   </div>
//                 </div>
//               </div>
//               <button className="border px-4 py-2 rounded text-gray-600 hover:bg-gray-100 border-1 border-black flex space-x-2">
//                 <VscAccount className="text-xl m-[3px]" /> Edit Profile
//               </button>
//             </div>

//             <div className="bg-white p-6 rounded-lg shadow-md mt-6">
//               <h3 className="font-bold text-lg"></h3>
//               {
//                   userDetails.length>0?
//                   userDetails
//                   .filter((specific) => specific.user?._id === user?.id)
//                   .map((item) => (
//                     <p className="text-gray-600 mt-2">
//                       {item?.about}
//                     </p>
//                   ))
//                   :null
//                 }
//             </div>

//             <div className="grid grid-cols-3 gap-6 mt-6">
//               <div className="col-span-2 bg-white p-6 rounded-lg shadow-md">
//                 <h3 className="font-bold text-lg">Investment Interests</h3>
//                 <div className="mt-4">
//                   <p className="font-semibold">Industries</p>
//                   <div className="flex gap-2 mt-2">
//                     <span className="bg-blue-100 text-blue-600 px-2 py-1 text-xs rounded">
//                       {
//                         userDetails.length>0?
//                         userDetails.filter((specific) => specific?.user?._id === user?.id)
//                         .map((item) => (
//                           <>
//                             <p className="space-x-3">
//                               {item?.interests &&
//                                 JSON.parse(item?.interests).map((interest, i) => (
//                                   <span key={i}>{interest}</span>
//                                 ))
//                               }
//                             </p>
//                           </>
//                         ))
//                         :null
//                       }
//                     </span>
//                   </div>
//                 </div>

//                 <div className="mt-4">
//                   <p className="font-semibold">Investment Stages</p>
//                   <div className="flex gap-2 mt-2">
//                     <span className="bg-green-100 text-green-600 px-2 py-1 text-xs rounded">
//                       {
//                         userDetails.length>0?
//                         userDetails.filter((specific) => specific?.user?._id === user?.id)
//                         .map((item) => (
//                           <>
//                             <p className="space-x-3">
//                               {item?.stage &&
//                                 JSON.parse(item?.stage).map((stage, i) => (
//                                   <span key={i}>{stage}</span>
//                                 ))
//                               }
//                             </p>
//                           </>
//                         ))
//                         :null
//                       }
//                     </span>
//                   </div>
//                 </div>

//                 <div className="mt-4">
//                   <p className="font-semibold">Investment Criteria</p>
//                   <ul className="list-disc ml-6 text-gray-600 mt-2">
//                     <li>Strong founding team with domain expertise</li>
//                     <li>Clear market opportunity and product-market fit</li>
//                     <li>Scalable business model with strong unit economics</li>
//                     <li>Potential for significant growth and market impact</li>
//                   </ul>
//                 </div>
//               </div>

//               <div className="bg-white p-6 rounded-lg shadow-md">
//                 <h3 className="font-bold text-lg">Investment Details</h3>
//                 <p className="mt-3 text-gray-600">
//                   <span className="font-semibold">Investment Range:</span> $250K
//                   - $1.5M
//                 </p>
//                 <p className="mt-2 text-gray-600">
//                   <span className="font-semibold">Total Investments:</span> 12
//                   companies
//                 </p>
//                 <p className="mt-2 text-gray-600">
//                   <span className="font-semibold">
//                     Typical Investment Timeline:
//                   </span>{" "}
//                   3-5 years
//                 </p>
//                 <div className="mt-4">
//                   <p className="font-semibold">Investment Focus</p>
//                   <div className="mt-2">
//                     <p className="text-gray-600">SaaS & B2B</p>
//                     <div className="bg-gray-200 h-2 w-full rounded">
//                       <div className="bg-blue-500 h-2 w-3/4 rounded"></div>
//                     </div>
//                     <p className="text-gray-600 mt-2">FinTech</p>
//                     <div className="bg-gray-200 h-2 w-full rounded">
//                       <div className="bg-blue-500 h-2 w-1/2 rounded"></div>
//                     </div>
//                     <p className="text-gray-600 mt-2">HealthTech</p>
//                     <div className="bg-gray-200 h-2 w-full rounded">
//                       <div className="bg-blue-500 h-2 w-1/3 rounded"></div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="bg-white p-6 rounded-lg shadow-md mt-6">
//               <h3 className="font-bold text-lg">Portfolio Companies</h3>
//               <div className="grid grid-cols-3 gap-4 mt-4">
//                 <div className="border p-4 rounded-lg shadow-sm">
//                   <p className="font-semibold">PayStream</p>
//                   <p className="text-gray-500 text-sm">Invested in 2022</p>
//                 </div>
//                 <div className="border p-4 rounded-lg shadow-sm">
//                   <p className="font-semibold">DataSense</p>
//                   <p className="text-gray-500 text-sm">Invested in 2022</p>
//                 </div>
//                 <div className="border p-4 rounded-lg shadow-sm">
//                   <p className="font-semibold">CloudSecure</p>
//                   <p className="text-gray-500 text-sm">Invested in 2022</p>
//                 </div>
//               </div>
//             </div>

//             <div className="grid grid-cols-3 gap-6 mt-6">
//               <div className="bg-white p-6 rounded-lg shadow-md">
//                 <p className="font-semibold">Successful Exits</p>
//                 <p className="text-2xl font-bold mt-2">4</p>
//               </div>
//               <div className="bg-white p-6 rounded-lg shadow-md">
//                 <p className="font-semibold">Avg. ROI</p>
//                 <p className="text-2xl font-bold mt-2">3.2x</p>
//               </div>
//               <div className="bg-white p-6 rounded-lg shadow-md">
//                 <p className="font-semibold">Active Investments</p>
//                 <p className="text-2xl font-bold mt-2">3</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }


import React, { useContext } from "react";
import InvesterSideBar from "../../component/invester-side-bar/InvesterSideBar";
import { InternshipContext } from "../../context/Context";
import { VscAccount } from "react-icons/vsc";
import InvesterNavbar from "../../component/navbar/investerNavbar";

export default function InvesterProfile() {
  const { user, userDetails } = useContext(InternshipContext);

  return (
    <>
      <div className="min-h-screen bg-gray-100">
        <InvesterNavbar />
        <div className="flex flex-col md:flex-row">
          <InvesterSideBar />

          <div className="p-4 md:p-6 flex-1">
            {/* Profile Header */}
            <div className="bg-white p-4 md:p-6 rounded-lg shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-4 md:gap-0">
              <div className="flex items-center space-x-4">
                {userDetails.length > 0
                  ? userDetails
                      .filter((specific) => specific.user?._id === user?.id)
                      .map((item) => (
                        <img
                          key={item._id}
                          src={item?.image}
                          alt="profile"
                          className="w-20 h-20 rounded-full object-cover"
                        />
                      ))
                  : null}
                <div>
                  <h2 className="text-xl font-bold">{user?.name}</h2>
                  <p className="text-gray-500">
                    {user?.role} • 12 investments
                  </p>
                  <div className="flex gap-2 mt-1 flex-wrap">
                    {userDetails.length > 0
                      ? userDetails
                          .filter((specific) => specific?.user?._id === user?.id)
                          .map((item) =>
                            item?.stage ? (
                              <span
                                key={item._id}
                                className="bg-green-100 text-green-600 px-2 py-1 text-xs rounded"
                              >
                                {JSON.parse(item.stage).join(", ")}
                              </span>
                            ) : null
                          )
                      : null}
                  </div>
                </div>
              </div>
              <button className="border px-4 py-2 rounded text-gray-600 hover:bg-gray-100 flex items-center space-x-2 mt-2 md:mt-0">
                <VscAccount className="text-xl" /> <span>Edit Profile</span>
              </button>
            </div>

            {/* About Section */}
            <div className="bg-white p-4 md:p-6 rounded-lg shadow-md mt-6">
              {userDetails.length > 0
                ? userDetails
                    .filter((specific) => specific.user?._id === user?.id)
                    .map((item) => (
                      <p key={item._id} className="text-gray-600 mt-2">
                        {item?.about}
                      </p>
                    ))
                : null}
            </div>

            {/* Investment Interests & Details */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mt-6">
              <div className="md:col-span-2 bg-white p-4 md:p-6 rounded-lg shadow-md">
                <h3 className="font-bold text-lg">Investment Interests</h3>

                <div className="mt-4">
                  <p className="font-semibold">Industries</p>
                  <div className="flex gap-2 mt-2 flex-wrap">
                    {userDetails.length > 0
                      ? userDetails
                          .filter((specific) => specific?.user?._id === user?.id)
                          .map((item) =>
                            item?.interests ? (
                              <span
                                key={item._id}
                                className="bg-blue-100 text-blue-600 px-2 py-1 text-xs rounded"
                              >
                                {JSON.parse(item.interests).join(", ")}
                              </span>
                            ) : null
                          )
                      : null}
                  </div>
                </div>

                <div className="mt-4">
                  <p className="font-semibold">Investment Stages</p>
                  <div className="flex gap-2 mt-2 flex-wrap">
                    {userDetails.length > 0
                      ? userDetails
                          .filter((specific) => specific?.user?._id === user?.id)
                          .map((item) =>
                            item?.stage ? (
                              <span
                                key={item._id}
                                className="bg-green-100 text-green-600 px-2 py-1 text-xs rounded"
                              >
                                {JSON.parse(item.stage).join(", ")}
                              </span>
                            ) : null
                          )
                      : null}
                  </div>
                </div>

                <div className="mt-4">
                  <p className="font-semibold">Investment Criteria</p>
                  <ul className="list-disc ml-4 md:ml-6 text-gray-600 mt-2">
                    <li>Strong founding team with domain expertise</li>
                    <li>Clear market opportunity and product-market fit</li>
                    <li>Scalable business model with strong unit economics</li>
                    <li>Potential for significant growth and market impact</li>
                  </ul>
                </div>
              </div>

              <div className="bg-white p-4 md:p-6 rounded-lg shadow-md">
                <h3 className="font-bold text-lg">Investment Details</h3>
                <p className="mt-3 text-gray-600">
                  <span className="font-semibold">Investment Range:</span> $250K - $1.5M
                </p>
                <p className="mt-2 text-gray-600">
                  <span className="font-semibold">Total Investments:</span> 12 companies
                </p>
                <p className="mt-2 text-gray-600">
                  <span className="font-semibold">Typical Investment Timeline:</span> 3-5 years
                </p>

                <div className="mt-4">
                  <p className="font-semibold">Investment Focus</p>
                  <div className="mt-2 space-y-2">
                    <div>
                      <p className="text-gray-600">SaaS & B2B</p>
                      <div className="bg-gray-200 h-2 w-full rounded">
                        <div className="bg-blue-500 h-2 w-3/4 rounded"></div>
                      </div>
                    </div>
                    <div>
                      <p className="text-gray-600">FinTech</p>
                      <div className="bg-gray-200 h-2 w-full rounded">
                        <div className="bg-blue-500 h-2 w-1/2 rounded"></div>
                      </div>
                    </div>
                    <div>
                      <p className="text-gray-600">HealthTech</p>
                      <div className="bg-gray-200 h-2 w-full rounded">
                        <div className="bg-blue-500 h-2 w-1/3 rounded"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Portfolio Companies */}
            <div className="bg-white p-4 md:p-6 rounded-lg shadow-md mt-6">
              <h3 className="font-bold text-lg">Portfolio Companies</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-4">
                <div className="border p-4 rounded-lg shadow-sm">
                  <p className="font-semibold">PayStream</p>
                  <p className="text-gray-500 text-sm">Invested in 2022</p>
                </div>
                <div className="border p-4 rounded-lg shadow-sm">
                  <p className="font-semibold">DataSense</p>
                  <p className="text-gray-500 text-sm">Invested in 2022</p>
                </div>
                <div className="border p-4 rounded-lg shadow-sm">
                  <p className="font-semibold">CloudSecure</p>
                  <p className="text-gray-500 text-sm">Invested in 2022</p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
              <div className="bg-white p-4 md:p-6 rounded-lg shadow-md text-center">
                <p className="font-semibold">Successful Exits</p>
                <p className="text-2xl font-bold mt-2">4</p>
              </div>
              <div className="bg-white p-4 md:p-6 rounded-lg shadow-md text-center">
                <p className="font-semibold">Avg. ROI</p>
                <p className="text-2xl font-bold mt-2">3.2x</p>
              </div>
              <div className="bg-white p-4 md:p-6 rounded-lg shadow-md text-center">
                <p className="font-semibold">Active Investments</p>
                <p className="text-2xl font-bold mt-2">3</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
