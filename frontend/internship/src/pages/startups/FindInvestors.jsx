// // import React, { useContext, useEffect, useState } from "react";
// // import { InternshipContext } from "../../context/Context";
// // import Navbar from "../../component/navbar/Navbar";
// // import LeftSideBar from "../../component/left-side-bar/LeftSideBar";
// // import { useNavigate } from "react-router-dom";

// // export default function FindInvestors() {
// //   const navigate = useNavigate();
// //   const {
// //     fetchInvestorBySearch,
// //     search,
// //     searchInvestor,
// //     userDetails,
// //     fetchInvestorByCategory,
// //     selectInvestorByCategory,
// //     setSelectInvestorByCategory,
// //   } = useContext(InternshipContext);
// //   const [selectInterests, setSelectInterests] = useState(null);
// //   const [selectStage, setSelectStage] = useState(null);
// //   const [selectLocation, setSelectLocation] = useState(null);

// //   function handleInterests(interests) {
// //     if (selectInterests === interests) {
// //       setSelectInterests(null);
// //     } else {
// //       setSelectInterests(interests);
// //     }
// //   }

// //   function handleStage(stage) {
// //     if (selectStage === stage) {
// //       setSelectStage(null);
// //     } else {
// //       setSelectStage(stage);
// //     }
// //   }

// //   function handleLocation(location) {
// //     if (selectLocation === location) {
// //       setSelectLocation(null);
// //     } else {
// //       setSelectLocation(location);
// //     }
// //   }

// //   const displayInvestors =
// //     selectInterests || selectStage || selectLocation
// //       ? selectInvestorByCategory
// //       : userDetails;
// //   const filterInvestors =
// //     search.trim() !== "" ? searchInvestor : displayInvestors;

// //   useEffect(() => {
// //     if (selectInterests || selectStage || selectLocation) {
// //       fetchInvestorByCategory(selectInterests, selectStage, selectLocation);
// //     } else {
// //       setSelectInvestorByCategory(userDetails);
// //     }
// //   }, [selectInterests, selectStage, selectLocation]);

// //   return (
// //     <>
// //       <div>
// //         <Navbar />

// //         <div className="flex justify-center py-6 bg-gray-50">
// //           <input
// //             className="bg-white rounded-lg text-black border-2 border-black w-96 p-1"
// //             type="text"
// //             placeholder="Search startups..."
// //             value={search}
// //             onChange={fetchInvestorBySearch}
// //           />
// //         </div>

// //         <div className="flex bg-gray-100">
// //           <LeftSideBar />

// //           <div className="flex gap-6 p-6 w-full">
// //             <div className="w-1/4 bg-white rounded-2xl shadow p-4">
// //               <h2 className="text-lg font-semibold mb-4">Filters</h2>
// //               <div>
// //                 <h3 className="mb-2 font-bold">Location</h3>
// //                 <ul className="space-y-1">
// //                   {userDetails.length > 0
// //                     ? userDetails
// //                         .filter(
// //                           (specific) => specific.user?.role === "entrepreneur"
// //                         )
// //                         .map((item, index) => (
// //                           <li
// //                             key={index}
// //                             className="w-44 h-10 hover:bg-blue-100 hover:rounded p-2 cursor-pointer"
// //                             onClick={() => handleLocation(item?.location)}
// //                           >
// //                             {item?.location}
// //                           </li>
// //                         ))
// //                     : null}
// //                 </ul>
// //               </div>
// //               <div className="mb-4">
// //                 <h3 className="font-bold mb-2">Investment Stage</h3>
// //                 <ul className="space-y-2">
// //                   {userDetails.length > 0
// //                     ? userDetails
// //                         .filter(
// //                           (specific) => specific.user?.role === "investor"
// //                         )
// //                         .map((item, index) => (
// //                           <li
// //                             key={index}
// //                             className="w-44 h-12 hover:bg-blue-100 hover:rounded p-2 text-sm cursor-pointer space-x-3"
// //                           >
// //                             {item?.stage.map((stage, i) => (
// //                               <span onClick={() => handleStage(stage)} key={i}>
// //                                 {stage}
// //                               </span>
// //                             ))}
// //                           </li>
// //                         ))
// //                     : null}
// //                 </ul>
// //               </div>

// //               <div className="mb-4">
// //                 <h3 className="font-bold mb-2">Investment Interests</h3>
// //                 <ul className="space-y-3">
// //                   {userDetails.length > 0
// //                     ? userDetails
// //                         .filter(
// //                           (specific) => specific.user?.role === "investor"
// //                         )
// //                         .map((item, index) => (
// //                           <li key={index} className="space-x-4 ">
// //                             {item?.interests.map((interests, i) => (
// //                               <span
// //                                 onClick={() => handleInterests(interests)}
// //                                 className="cursor-pointer bg-gray-200 p-[4px]   border-gray-300 rounded"
// //                                 key={i}
// //                               >
// //                                 {interests}
// //                               </span>
// //                             ))}
// //                           </li>
// //                         ))
// //                     : null}
// //                 </ul>
// //               </div>
// //             </div>

// //             <div className="flex-1">
// //               <div className="grid grid-cols-2 gap-6">
// //                 {filterInvestors.length > 0 ? (
// //                   filterInvestors
// //                     .filter((specific) => specific.user?.role === "investor")
// //                     .map((item) => (
// //                       <div
// //                         key={item._id}
// //                         className="cursor-pointer shadow-md hover:shadow-lg hover:scale-105 transition duration-300 ease-in-out"
// //                       >
// //                         <div className="bg-white rounded-2xl shadow p-5">
// //                           <div className="flex items-center gap-3 mb-3">
// //                             <img
// //                               src={item?.image}
// //                               alt="profile"
// //                               className="w-12 h-12 rounded-full object-contain"
// //                             />
// //                             <div>
// //                               <h2 className="font-semibold text-lg">
// //                                 {item?.user?.name}
// //                               </h2>
// //                               <div className="flex space-x-4">
// //                                 <p className="text-sm  text-gray-500">
// //                                   {item.user?.role}
// //                                 </p>
// //                                 <p className="text-sm text-gray-500">
// //                                   {item?.investments}
// //                                 </p>
// //                               </div>
// //                               {item?.stage &&
// //                                 JSON.parse(item?.stage).map((stage, i) => (
// //                                   <span
// //                                     key={i}
// //                                     className="bg-amber-100  text-amber-700 px-3  rounded-lg shadow-sm mr-2 hover:bg-blue-200 hover:text-blue-700 transition"
// //                                   >
// //                                     {stage}
// //                                   </span>
// //                                 ))}
// //                             </div>
// //                           </div>

// //                           <div className="flex gap-2 text-xs mb-3 flex-wrap">
// //                             {item?.interests &&
// //                               JSON.parse(item.interests).map((interest, i) => (
// //                                 <span
// //                                   key={i}
// //                                   className="bg-green-100 text-green-700 px-3 py-1 rounded-lg shadow-sm mr-2 mb-2 hover:text-blue-700 hover:bg-blue-200 transition"
// //                                 >
// //                                   {interest}
// //                                 </span>
// //                               ))}
// //                           </div>

// //                           <p className="text-sm text-gray-600 mb-3">
// //                             {item?.about}
// //                           </p>

// //                           <div className="flex justify-between text-sm mb-4">
// //                             <span>
// //                               Funding Need: <b>{item?.fund}</b>
// //                             </span>
// //                             <span>
// //                               Team Size: <b>12 people</b>
// //                             </span>
// //                           </div>

// //                           <div className="flex justify-between">
// //                             <button className="border px-3 py-1 rounded-lg text-sm border-1 border-black">
// //                               Message
// //                             </button>
// //                             <button className="bg-blue-600 text-white px-3 py-1 rounded-lg text-sm">
// //                               View Profile
// //                             </button>
// //                           </div>
// //                         </div>
// //                       </div>
// //                     ))
// //                 ) : (
// //                   <p>No startups found</p>
// //                 )}
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </>
// //   );
// // }


// import React, { useContext, useEffect, useState } from "react";
// import { InternshipContext } from "../../context/Context";
// import Navbar from "../../component/navbar/Navbar";
// import LeftSideBar from "../../component/left-side-bar/LeftSideBar";
// import { useNavigate } from "react-router-dom";

// export default function FindInvestors() {
//   const navigate = useNavigate();
//   const {
//     fetchInvestorBySearch,
//     search,
//     searchInvestor,
//     userDetails,
//     fetchInvestorByCategory,
//     selectInvestorByCategory,
//     setSelectInvestorByCategory,
//   } = useContext(InternshipContext);
//   const [selectInterests, setSelectInterests] = useState(null);
//   const [selectStage, setSelectStage] = useState(null);
//   const [selectLocation, setSelectLocation] = useState(null);
//   const [showFilters, setShowFilters] = useState(false);

//   function handleInterests(interests) {
//     if (selectInterests === interests) {
//       setSelectInterests(null);
//     } else {
//       setSelectInterests(interests);
//     }
//   }

//   function handleStage(stage) {
//     if (selectStage === stage) {
//       setSelectStage(null);
//     } else {
//       setSelectStage(stage);
//     }
//   }

//   function handleLocation(location) {
//     if (selectLocation === location) {
//       setSelectLocation(null);
//     } else {
//       setSelectLocation(location);
//     }
//   }

//   const displayInvestors =
//     selectInterests || selectStage || selectLocation
//       ? selectInvestorByCategory
//       : userDetails;
//   const filterInvestors =
//     search.trim() !== "" ? searchInvestor : displayInvestors;

//   useEffect(() => {
//     if (selectInterests || selectStage || selectLocation) {
//       fetchInvestorByCategory(selectInterests, selectStage, selectLocation);
//     } else {
//       setSelectInvestorByCategory(userDetails);
//     }
//   }, [selectInterests, selectStage, selectLocation]);

//   return (
//     <>
//       <div className="min-h-screen bg-gray-100">
//         <Navbar />

//         {/* Search Section */}
//         <div className="flex justify-center py-4 lg:py-6 bg-gray-50 px-4">
//           <div className="relative w-full max-w-2xl">
//             <input
//               className="bg-white rounded-lg text-black border border-gray-300 w-full p-3 pl-10 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//               type="text"
//               placeholder="Search investors..."
//               value={search}
//               onChange={fetchInvestorBySearch}
//             />
//             <svg className="w-5 h-5 absolute left-3 top-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
//             </svg>
            
//             {/* Mobile Filter Toggle */}
//             <button 
//               onClick={() => setShowFilters(!showFilters)}
//               className="lg:hidden absolute right-3 top-3 bg-blue-500 text-white p-1 rounded-md"
//             >
//               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"></path>
//               </svg>
//             </button>
//           </div>
//         </div>

//         <div className="flex flex-col lg:flex-row bg-gray-100">
//           <LeftSideBar />

//           <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 p-4 lg:p-6 w-full">
//             {/* Filters Sidebar */}
//             <div className={`${showFilters ? 'block' : 'hidden'} lg:block w-full lg:w-1/4 bg-white rounded-xl shadow p-4 mb-4 lg:mb-0`}>
//               <div className="flex justify-between items-center mb-4">
//                 <h2 className="text-lg font-semibold">Filters</h2>
//                 <button 
//                   onClick={() => setShowFilters(false)}
//                   className="lg:hidden text-gray-500 hover:text-gray-700"
//                 >
//                   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
//                   </svg>
//                 </button>
//               </div>

//               {/* Location Filter */}
//               <div className="mb-6">
//                 <h3 className="font-bold mb-3 text-sm uppercase text-gray-600">Location</h3>
//                 <ul className="space-y-2 max-h-40 overflow-y-auto">
//                   {userDetails.length > 0
//                     ? userDetails
//                         .filter(
//                           (specific) => specific.user?.role === "entrepreneur"
//                         )
//                         .map((item, index) => (
//                           <li
//                             key={index}
//                             className={`p-2 text-sm cursor-pointer rounded-lg transition ${
//                               selectLocation === item?.location 
//                                 ? 'bg-blue-100 text-blue-700' 
//                                 : 'hover:bg-gray-100'
//                             }`}
//                             onClick={() => handleLocation(item?.location)}
//                           >
//                             {item?.location}
//                           </li>
//                         ))
//                     : <li className="text-gray-500 text-sm">No locations available</li>}
//                 </ul>
//               </div>

//               {/* Investment Stage Filter */}
//               <div className="mb-6">
//                 <h3 className="font-bold mb-3 text-sm uppercase text-gray-600">Investment Stage</h3>
//                 <ul className="space-y-2 max-h-40 overflow-y-auto">
//                   {userDetails.length > 0
//                     ? userDetails
//                         .filter(
//                           (specific) => specific.user?.role === "investor"
//                         )
//                         .map((item, index) => (
//                           <li
//                             key={index}
//                             className="p-2 text-sm cursor-pointer space-x-3"
//                           >
//                             {item?.stage && item.stage.map((stage, i) => (
//                               <span 
//                                 onClick={() => handleStage(stage)}
//                                 className={`inline-block px-2 py-1 rounded-lg text-xs ${
//                                   selectStage === stage 
//                                     ? 'bg-blue-100 text-blue-700' 
//                                     : 'bg-gray-100 hover:bg-gray-200'
//                                 } transition`}
//                                 key={i}
//                               >
//                                 {stage}
//                               </span>
//                             ))}
//                           </li>
//                         ))
//                     : <li className="text-gray-500 text-sm">No investment stages available</li>}
//                 </ul>
//               </div>

//               {/* Investment Interests Filter */}
//               <div className="mb-6">
//                 <h3 className="font-bold mb-3 text-sm uppercase text-gray-600">Investment Interests</h3>
//                 <ul className="space-y-3 max-h-40 overflow-y-auto">
//                   {userDetails.length > 0
//                     ? userDetails
//                         .filter(
//                           (specific) => specific.user?.role === "investor"
//                         )
//                         .map((item, index) => (
//                           <li key={index} className="flex flex-wrap gap-2">
//                             {item?.interests && item.interests.map((interest, i) => (
//                               <span
//                                 onClick={() => handleInterests(interest)}
//                                 className={`px-2 py-1 text-xs rounded-lg cursor-pointer ${
//                                   selectInterests === interest 
//                                     ? 'bg-blue-100 text-blue-700' 
//                                     : 'bg-gray-100 hover:bg-gray-200'
//                                 } transition`}
//                                 key={i}
//                               >
//                                 {interest}
//                               </span>
//                             ))}
//                           </li>
//                         ))
//                     : <li className="text-gray-500 text-sm">No interests available</li>}
//                 </ul>
//               </div>
//             </div>

//             {/* Investors Grid */}
//             <div className="flex-1">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
//                 {filterInvestors.length > 0 ? (
//                   filterInvestors
//                     .filter((specific) => specific.user?.role === "investor")
//                     .map((item) => (
//                       <div
//                         key={item._id}
//                         className="cursor-pointer bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 ease-in-out transform hover:-translate-y-1"
//                       >
//                         <div className="p-5">
//                           <div className="flex items-start gap-4 mb-4">
//                             <img
//                               src={item?.image}
//                               alt="profile"
//                               className="w-14 h-14 rounded-full object-cover flex-shrink-0"
//                             />
//                             <div className="flex-1 min-w-0">
//                               <h2 className="font-semibold text-lg truncate">
//                                 {item?.user?.name}
//                               </h2>
//                               <div className="flex flex-wrap gap-2 mt-1">
//                                 <p className="text-sm text-gray-500">
//                                   {item.user?.role}
//                                 </p>
//                                 <p className="text-sm text-gray-500">
//                                   {item?.investments}
//                                 </p>
//                               </div>
//                             </div>
//                           </div>

//                           <div className="flex flex-wrap gap-2 mb-4">
//                             {item?.stage &&
//                               JSON.parse(item?.stage).map((stage, i) => (
//                                 <span
//                                   key={i}
//                                   className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-xs font-medium"
//                                 >
//                                   {stage}
//                                 </span>
//                               ))}
//                           </div>

//                           <div className="flex flex-wrap gap-2 mb-4">
//                             {item?.interests &&
//                               JSON.parse(item.interests).map((interest, i) => (
//                                 <span
//                                   key={i}
//                                   className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium"
//                                 >
//                                   {interest}
//                                 </span>
//                               ))}
//                           </div>

//                           <p className="text-sm text-gray-600 mb-4 line-clamp-3">
//                             {item?.about}
//                           </p>

//                           <div className="flex justify-between text-sm mb-5">
//                             <span className="text-gray-700">
//                               Funding Need: <b className="text-gray-900">{item?.fund}</b>
//                             </span>
//                             <span className="text-gray-700">
//                               Team Size: <b className="text-gray-900">12 people</b>
//                             </span>
//                           </div>

//                           <div className="flex justify-between gap-2">
//                             <button 
//                               className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition"
//                             >
//                               Message
//                             </button>
//                             <button className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition">
//                               View Profile
//                             </button>
//                           </div>
//                         </div>
//                       </div>
//                     ))
//                 ) : (
//                   <div className="col-span-2 text-center py-10 text-gray-500">
//                     No investors found
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

import React, { useContext, useEffect, useState } from "react";
import { InternshipContext } from "../../context/Context";
import Navbar from "../../component/navbar/Navbar";
import LeftSideBar from "../../component/left-side-bar/LeftSideBar";
import { useNavigate } from "react-router-dom";

export default function FindInvestors() {
  const navigate = useNavigate();
  const {
    fetchInvestorBySearch,
    search,
    searchInvestor,
    userDetails,
    fetchInvestorByCategory,
    selectInvestorByCategory,
    setSelectInvestorByCategory,
  } = useContext(InternshipContext);
  const [selectInterests, setSelectInterests] = useState(null);
  const [selectStage, setSelectStage] = useState(null);
  const [selectLocation, setSelectLocation] = useState(null);
  const [showFilters, setShowFilters] = useState(false);

  function handleInterests(interests) {
    if (selectInterests === interests) {
      setSelectInterests(null);
    } else {
      setSelectInterests(interests);
    }
  }

  function handleStage(stage) {
    if (selectStage === stage) {
      setSelectStage(null);
    } else {
      setSelectStage(stage);
    }
  }

  function handleLocation(location) {
    if (selectLocation === location) {
      setSelectLocation(null);
    } else {
      setSelectLocation(location);
    }
  }

  const displayInvestors =
    selectInterests || selectStage || selectLocation
      ? selectInvestorByCategory
      : userDetails;
  const filterInvestors =
    search.trim() !== "" ? searchInvestor : displayInvestors;

  useEffect(() => {
    if (selectInterests || selectStage || selectLocation) {
      fetchInvestorByCategory(selectInterests, selectStage, selectLocation);
    } else {
      setSelectInvestorByCategory(userDetails);
    }
  }, [selectInterests, selectStage, selectLocation]);

  // Close filters when clicking outside on mobile
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (showFilters && window.innerWidth < 1024) {
        const filtersPanel = document.querySelector('.filters-panel');
        if (filtersPanel && !filtersPanel.contains(e.target)) {
          const filterButton = document.querySelector('.filter-button');
          if (filterButton && !filterButton.contains(e.target)) {
            setShowFilters(false);
          }
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showFilters]);

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        <Navbar />

        <div className="flex justify-center py-4 lg:py-6 bg-white border-b border-gray-200 px-4">
          <div className="relative w-full max-w-2xl flex items-center">
            <div className="relative flex-1">
              <input
                className="bg-white rounded-lg text-gray-800 border border-gray-300 w-full p-3 pl-10 pr-10 focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
                type="text"
                placeholder="Search investors..."
                value={search}
                onChange={fetchInvestorBySearch}
              />
              <svg className="w-5 h-5 absolute left-3 top-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
              </svg>
            </div>
            
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className="filter-button ml-2 lg:hidden bg-blue-600 text-white p-3 rounded-lg flex items-center justify-center shadow-md hover:bg-blue-700 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"></path>
              </svg>
              <span className="ml-1 text-sm">Filters</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row bg-gray-50">
          <LeftSideBar />

          <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 p-4 lg:p-6 w-full">
            <div className={`filters-panel ${showFilters ? 'fixed inset-0 z-50 bg-black bg-opacity-50 flex items-start justify-end lg:bg-transparent lg:relative' : 'hidden lg:block'} lg:w-1/4`}>
              <div className={`bg-white rounded-xl shadow-lg h-full lg:h-auto w-4/5 max-w-sm lg:w-full ml-auto overflow-y-auto lg:overflow-visible ${showFilters ? 'animate-slide-in' : 'lg:animate-none'}`}>
                <div className="sticky top-0 bg-white z-10 p-4 border-b border-gray-200 flex justify-between items-center">
                  <h2 className="text-lg font-semibold text-gray-800">Filters</h2>
                  <button 
                    onClick={() => setShowFilters(false)}
                    className="lg:hidden text-gray-500 hover:text-gray-700 p-1 rounded-full hover:bg-gray-100"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                  </button>
                </div>

                <div className="p-4">
                  {/* Location Filter */}
                  <div className="mb-6">
                    <h3 className="font-bold mb-3 text-sm uppercase text-gray-600">Location</h3>
                    <ul className="space-y-2 max-h-40 overflow-y-auto">
                      {userDetails.length > 0
                        ? userDetails
                            .filter(
                              (specific) => specific.user?.role === "entrepreneur"
                            )
                            .map((item, index) => (
                              <li
                                key={index}
                                className={`p-2 text-sm cursor-pointer rounded-lg transition ${
                                  selectLocation === item?.location 
                                    ? 'bg-blue-100 text-blue-700 font-medium' 
                                    : 'hover:bg-gray-100 text-gray-700'
                                }`}
                                onClick={() => handleLocation(item?.location)}
                              >
                                {item?.location}
                              </li>
                            ))
                        : <li className="text-gray-500 text-sm p-2">No locations available</li>}
                    </ul>
                  </div>

                  {/* Investment Stage Filter */}
                  <div className="mb-6">
                    <h3 className="font-bold mb-3 text-sm uppercase text-gray-600">Investment Stage</h3>
                    <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto p-1">
                      {userDetails.length > 0
                        ? Array.from(new Set(
                            userDetails
                              .filter((specific) => specific.user?.role === "investor")
                              .flatMap(item => item?.stage || [])
                          )).map((stage, index) => (
                            <div
                              key={index}
                              onClick={() => handleStage(stage)}
                              className={`px-3 py-2 rounded-lg text-xs cursor-pointer transition-colors ${
                                selectStage === stage 
                                  ? 'bg-blue-100 text-blue-700 font-medium' 
                                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                              }`}
                            >
                              {stage}
                            </div>
                          ))
                        : <span className="text-gray-500 text-sm">No investment stages available</span>}
                    </div>
                  </div>

                  {/* Investment Interests Filter */}
                  <div className="mb-6">
                    <h3 className="font-bold mb-3 text-sm uppercase text-gray-600">Investment Interests</h3>
                    <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto p-1">
                      {userDetails.length > 0
                        ? Array.from(new Set(
                            userDetails
                              .filter((specific) => specific.user?.role === "investor")
                              .flatMap(item => item?.interests || [])
                          )).map((interest, index) => (
                            <div
                              key={index}
                              onClick={() => handleInterests(interest)}
                              className={`px-3 py-2 rounded-lg text-xs cursor-pointer transition-colors ${
                                selectInterests === interest 
                                  ? 'bg-blue-100 text-blue-700 font-medium' 
                                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                              }`}
                            >
                              {interest}
                            </div>
                          ))
                        : <span className="text-gray-500 text-sm">No interests available</span>}
                    </div>
                  </div>

                  {/* Clear Filters Button */}
                  {(selectInterests || selectStage || selectLocation) && (
                    <button 
                      onClick={() => {
                        setSelectInterests(null);
                        setSelectStage(null);
                        setSelectLocation(null);
                      }}
                      className="w-full py-2 text-sm text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition-colors font-medium"
                    >
                      Clear All Filters
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Investors Grid */}
            <div className="flex-1">
              {/* Active Filters Display */}
              {(selectInterests || selectStage || selectLocation) && (
                <div className="mb-4 flex items-center flex-wrap gap-2">
                  <span className="text-sm text-gray-600">Active filters:</span>
                  {selectLocation && (
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium flex items-center">
                      Location: {selectLocation}
                      <button 
                        onClick={() => setSelectLocation(null)}
                        className="ml-1 text-blue-900 hover:text-blue-700"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                      </button>
                    </span>
                  )}
                  {selectStage && (
                    <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-xs font-medium flex items-center">
                      Stage: {selectStage}
                      <button 
                        onClick={() => setSelectStage(null)}
                        className="ml-1 text-amber-900 hover:text-amber-700"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                      </button>
                    </span>
                  )}
                  {selectInterests && (
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium flex items-center">
                      Interest: {selectInterests}
                      <button 
                        onClick={() => setSelectInterests(null)}
                        className="ml-1 text-green-900 hover:text-green-700"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                      </button>
                    </span>
                  )}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
                {filterInvestors.length > 0 ? (
                  filterInvestors
                    .filter((specific) => specific.user?.role === "investor")
                    .map((item) => (
                      <div
                        key={item._id}
                        className="cursor-pointer bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 ease-in-out border border-gray-100 overflow-hidden"
                      >
                        <div className="p-5">
                          <div className="flex items-start gap-4 mb-4">
                            <img
                              src={item?.image}
                              alt="profile"
                              className="w-14 h-14 rounded-full object-cover flex-shrink-0 border-2 border-white shadow"
                            />
                            <div className="flex-1 min-w-0">
                              <h2 className="font-semibold text-lg truncate text-gray-900">
                                {item?.user?.name}
                              </h2>
                              <div className="flex flex-wrap gap-2 mt-1">
                                <p className="text-sm text-gray-500 capitalize">
                                  {item.user?.role}
                                </p>
                                <p className="text-sm text-gray-500">
                                  {item?.investments} investments
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-2 mb-4">
                            {item?.stage &&
                              JSON.parse(item?.stage).map((stage, i) => (
                                <span
                                  key={i}
                                  className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-xs font-medium"
                                >
                                  {stage}
                                </span>
                              ))}
                          </div>

                          <div className="flex flex-wrap gap-2 mb-4">
                            {item?.interests &&
                              JSON.parse(item.interests).map((interest, i) => (
                                <span
                                  key={i}
                                  className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium"
                                >
                                  {interest}
                                </span>
                              ))}
                          </div>

                          <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                            {item?.about}
                          </p>

                          <div className="flex justify-between text-sm mb-5">
                            <span className="text-gray-700">
                              Funding Need: <b className="text-gray-900">{item?.fund}</b>
                            </span>
                            <span className="text-gray-700">
                              Team Size: <b className="text-gray-900">12 people</b>
                            </span>
                          </div>

                          <div className="flex justify-between gap-2">
                            <button 
                              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition font-medium"
                            >
                              Message
                            </button>
                            <button className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition font-medium shadow-sm">
                              View Profile
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                ) : (
                  <div className="col-span-2 text-center py-10 text-gray-500 bg-white rounded-xl shadow-sm">
                    <svg className="w-16 h-16 mx-auto text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    <p className="mt-4 text-lg font-medium">No investors found</p>
                    <p className="text-sm mt-1">Try adjusting your search or filters</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .animate-slide-in {
          animation: slideIn 0.3s ease-out forwards;
        }
      `}</style>
    </>
  );
}