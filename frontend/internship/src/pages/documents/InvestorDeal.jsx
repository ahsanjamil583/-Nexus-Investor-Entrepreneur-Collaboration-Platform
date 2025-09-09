// import React, { useContext } from "react";
// import InvesterNavbar from "../../component/navbar/investerNavbar";
// import InvesterSideBar from "../../component/invester-side-bar/InvesterSideBar";
// import { InternshipContext } from "../../context/Context";
// import { BsGraphUp } from "react-icons/bs";
// import { ImProfile } from "react-icons/im";
// import { IoCalendarNumberOutline } from "react-icons/io5";

// export default function InvestorDeal() {
//   const { deals } = useContext(InternshipContext);
//   console.log(deals);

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
//                   <h2 className="font-bold text-2xl">Investment Deals</h2>
//                   <p className="text-gray-400">
//                     Track and manage your investment pipeline
//                   </p>
//                 </div>
//               </div>
//               <div className="flex gap-6 mt-6 ml-16 ">
//                 <div className="flex items-center gap-4 bg-white shadow-md rounded-xl p-6">
//                   <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-blue-100 text-blue-600 text-2xl">
//                     $
//                   </div>
//                   <div>
//                     <p className="text-gray-500 text-sm">Total Investment</p>
//                     <p className="text-xl font-bold">$4.3M</p>
//                   </div>
//                 </div>

//                 <div className="flex items-center gap-4 bg-white shadow-md rounded-xl p-4">
//                   <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-green-100 text-green-600 text-2xl">
//                     <BsGraphUp />
//                   </div>
//                   <div>
//                     <p className="text-gray-500 text-sm">Active Deals</p>
//                     <p className="text-xl font-bold">8</p>
//                   </div>
//                 </div>

//                 <div className="flex items-center gap-4 bg-white shadow-md rounded-xl p-4">
//                   <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-yellow-100 text-yellow-600 text-2xl">
//                     <ImProfile />
//                   </div>
//                   <div>
//                     <p className="text-gray-500 text-sm">Portfolio Companies</p>
//                     <p className="text-xl font-bold">12</p>
//                   </div>
//                 </div>

//                 <div className="flex items-center gap-4 bg-white shadow-md rounded-xl p-4">
//                   <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-100 text-gray-700 text-2xl">
//                     <IoCalendarNumberOutline />
//                   </div>
//                   <div>
//                     <p className="text-gray-500 text-sm">Closed This Month</p>
//                     <p className="text-xl font-bold">2</p>
//                   </div>
//                 </div>
//               </div>
//               <div className="w-[900px] rounded-lg shadow-xl bg-white mx-auto mt-10">
//                 <div className="p-5">
//                   <p className="font-semibold text-xl">Active Deals</p>
//                 </div>{" "}
//                 <div className="w-full h-[1px] bg-gray-200"></div>
//                 <div className="grid grid-cols-7 text-gray-500 text-sm font-semibold px-4 py-3">
//                   <p>STARTUP</p>
//                   <p>AMOUNT</p>
//                   <p>EQUITY</p>
//                   <p>STATUS</p>
//                   <p>STAGE</p>
//                   <p>LAST ACTIVITY</p>
//                   <p>ACTIONS</p>
//                 </div>
//                 <div className="w-full h-[1px] bg-gray-100"></div>
//                 {deals.length > 0
//                   ? deals
//                       .map((item) => (
//                         <div className="grid grid-cols-7 px-4 py-4 text-gray-700">
//                           <div className="flex gap-1">
//                             <img
//                               src={item?.userDetail?.image}
//                               className="w-12 h-12 rounded-full object-contain"
//                             />
//                             <p className="text-gray-400 ">
//                               {item?.userDetail?.company}
//                             </p>
//                           </div>
//                           <p className="ml-2">{item?.userDetail?.fund}</p>
//                           <p>{item?.equity}</p>
//                           <p className="bg-amber-200 text-amber-900 w-28 h-8 p-1  text-center rounded-lg">{item?.status}</p>
//                           <div className="text-center text-sm w-24 h-6 rounded mt-2 bg-green-200 text-green-700">
//                             <p className="space-x-2">
//                               {item?.userDetail?.stage &&
//                                 JSON.parse(item?.userDetail?.stage).map(
//                                   (stage, i) => <span key={i}>{stage}</span>
//                                 )}
//                             </p>
//                           </div>
//                           <p>{new Date(item?.date).toLocaleDateString()}</p>
//                           <div>
//                             <button className="border-1 border-black">
//                               View Details
//                             </button>
//                           </div>
//                         </div>
//                       ))
//                   : null}
//               </div>
//             </div>
//           </div>
//         </div>
//       </>
//     </div>
//   );
// }


import React, { useContext } from "react";
import InvesterNavbar from "../../component/navbar/investerNavbar";
import InvesterSideBar from "../../component/invester-side-bar/InvesterSideBar";
import { InternshipContext } from "../../context/Context";
import { BsGraphUp } from "react-icons/bs";
import { ImProfile } from "react-icons/im";
import { IoCalendarNumberOutline } from "react-icons/io5";

export default function InvestorDeal() {
  const { deals } = useContext(InternshipContext);
  console.log(deals);

  return (
    <div className="min-h-screen bg-gray-100">
      <InvesterNavbar />
      <div className="flex flex-col lg:flex-row">
        <InvesterSideBar />
        <div className="flex-1 p-4 lg:p-6">
          {/* Header Section */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 lg:mb-7">
            <div className="mb-4 lg:mb-0">
              <h2 className="font-bold text-xl lg:text-2xl">Investment Deals</h2>
              <p className="text-gray-400 text-sm lg:text-base">
                Track and manage your investment pipeline
              </p>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 lg:mb-8">
            <div className="flex items-center gap-3 bg-white shadow-md rounded-xl p-4 lg:p-6">
              <div className="w-8 h-8 lg:w-10 lg:h-10 flex items-center justify-center rounded-lg bg-blue-100 text-blue-600 text-xl lg:text-2xl">
                $
              </div>
              <div>
                <p className="text-gray-500 text-xs lg:text-sm">Total Investment</p>
                <p className="text-lg lg:text-xl font-bold">$4.3M</p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-white shadow-md rounded-xl p-4">
              <div className="w-8 h-8 lg:w-10 lg:h-10 flex items-center justify-center rounded-lg bg-green-100 text-green-600 text-xl lg:text-2xl">
                <BsGraphUp />
              </div>
              <div>
                <p className="text-gray-500 text-xs lg:text-sm">Active Deals</p>
                <p className="text-lg lg:text-xl font-bold">8</p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-white shadow-md rounded-xl p-4">
              <div className="w-8 h-8 lg:w-10 lg:h-10 flex items-center justify-center rounded-lg bg-yellow-100 text-yellow-600 text-xl lg:text-2xl">
                <ImProfile />
              </div>
              <div>
                <p className="text-gray-500 text-xs lg:text-sm">Portfolio Companies</p>
                <p className="text-lg lg:text-xl font-bold">12</p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-white shadow-md rounded-xl p-4">
              <div className="w-8 h-8 lg:w-10 lg:h-10 flex items-center justify-center rounded-lg bg-gray-100 text-gray-700 text-xl lg:text-2xl">
                <IoCalendarNumberOutline />
              </div>
              <div>
                <p className="text-gray-500 text-xs lg:text-sm">Closed This Month</p>
                <p className="text-lg lg:text-xl font-bold">2</p>
              </div>
            </div>
          </div>

          {/* Active Deals Table */}
          <div className="bg-white rounded-lg shadow-xl overflow-hidden">
            <div className="p-4 lg:p-5">
              <p className="font-semibold text-lg lg:text-xl">Active Deals</p>
            </div>
            <div className="w-full h-[1px] bg-gray-200"></div>
            
            {/* Table Headers - Hidden on mobile, shown on larger screens */}
            <div className="hidden lg:grid lg:grid-cols-7 text-gray-500 text-sm font-semibold px-4 py-3">
              <p>STARTUP</p>
              <p>AMOUNT</p>
              <p>EQUITY</p>
              <p>STATUS</p>
              <p>STAGE</p>
              <p>LAST ACTIVITY</p>
              <p>ACTIONS</p>
            </div>
            <div className="w-full h-[1px] bg-gray-100 hidden lg:block"></div>
            
            {/* Deal Items */}
            {deals.length > 0 ? (
              deals.map((item, index) => (
                <div key={index} className="border-b border-gray-100 last:border-b-0">
                  {/* Mobile View */}
                  <div className="lg:hidden p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex gap-3 items-start">
                        <img
                          src={item?.userDetail?.image}
                          className="w-10 h-10 rounded-full object-cover"
                          alt="Startup"
                        />
                        <div>
                          <p className="font-medium text-gray-900">{item?.userDetail?.company}</p>
                          <p className="text-sm text-gray-500">{item?.userDetail?.fund}</p>
                        </div>
                      </div>
                      <span className="bg-amber-200 text-amber-900 text-xs px-2 py-1 rounded">
                        {item?.status}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <p className="text-gray-500">Equity</p>
                        <p className="font-medium">{item?.equity}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Stage</p>
                        <p className="bg-green-200 text-green-700 text-xs px-2 py-0.5 rounded inline-block">
                          {item?.userDetail?.stage &&
                            JSON.parse(item?.userDetail?.stage).map(
                              (stage, i) => <span key={i}>{stage}</span>
                            )}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500">Last Activity</p>
                        <p className="font-medium">{new Date(item?.date).toLocaleDateString()}</p>
                      </div>
                      <div className="flex items-end">
                        <button className="text-blue-600 text-sm font-medium">
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                  
                  {/* Desktop View */}
                  <div className="hidden lg:grid lg:grid-cols-7 px-4 py-4 text-gray-700 items-center">
                    <div className="flex gap-2 items-center">
                      <img
                        src={item?.userDetail?.image}
                        className="w-10 h-10 rounded-full object-contain"
                        alt="Startup"
                      />
                      <p className="text-gray-900">{item?.userDetail?.company}</p>
                    </div>
                    <p>{item?.userDetail?.fund}</p>
                    <p>{item?.equity}</p>
                    <p className="bg-amber-200 text-amber-900 text-xs w-28 py-1 text-center rounded-lg">
                      {item?.status}
                    </p>
                    <div className="text-sm bg-green-200 text-green-700 px-2 py-0.5 rounded inline-block w-fit">
                      {item?.userDetail?.stage &&
                        JSON.parse(item?.userDetail?.stage).map(
                          (stage, i) => <span key={i}>{stage}</span>
                        )}
                    </div>
                    <p>{new Date(item?.date).toLocaleDateString()}</p>
                    <div>
                      <button className="text-blue-600 text-sm font-medium hover:underline">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-gray-500">
                No deals found
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}