import React, { useContext, useEffect, useState } from "react";
import InvesterNavbar from "../../component/navbar/investerNavbar";
import InvesterSideBar from "../../component/invester-side-bar/InvesterSideBar";
import { InternshipContext } from "../../context/Context";
import { useNavigate } from "react-router-dom";

export default function Startups() {
  const navigate = useNavigate();
  const { userDetails, user, selectStartupByCategory, setSelectStartupByCategory, fetchStartupByCategory, fetchStartupsBySearch, search, searchStartup, fetchSpecificStartup } = useContext(InternshipContext);
  const [selectedCompany, setSelectedCompany] = useState(null)
  const [selectedLocation, setSelectedLocation] = useState(null)
  const [selectedFund, setSelectedFund] = useState(null)
  const [showFilters, setShowFilters] = useState(false);

  console.log(userDetails)

  function handleCompany(company) {
    if(selectedCompany === company) {
      setSelectedCompany(null);
    }else {
      setSelectedCompany(company);
    }
  }
 
  function handleLocation(location) {
    if(selectedLocation === location) {
      setSelectedLocation(null);
    }else {
      setSelectedLocation(location);
    }
  }

  function handleFund(fund) {
    if(selectedFund === fund) {
      setSelectedFund(null);
    }else {
      setSelectedFund(fund);
    }
  }

  const displayStartups = selectedCompany || selectedLocation || selectedFund ? selectStartupByCategory : userDetails;
  const filterStartups = search.trim() !=="" ? searchStartup : displayStartups
  
  useEffect(() => {
    if(selectedCompany || selectedLocation || selectedFund) {
      fetchStartupByCategory(selectedCompany, selectedLocation, selectedFund);
    }else {
      setSelectStartupByCategory(userDetails);
    }
  }, [selectedCompany, selectedLocation, selectedFund]);
 
  return (
    <>
      <div className="min-h-screen bg-gray-100">
        <InvesterNavbar />

        <div className="flex justify-center py-4 lg:py-6 bg-gray-50 px-4">
          <div className="relative w-full max-w-2xl">
            <input 
              className="bg-white rounded-lg text-black border border-gray-300 w-full p-3 pl-10 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              type="text"
              placeholder="Search startups..."
              value={search}
              onChange={fetchStartupsBySearch}
            />
            <svg className="w-5 h-5 absolute left-3 top-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
            </svg>
            
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden absolute right-3 top-3 bg-blue-500 text-white p-1 rounded-md"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"></path>
              </svg>
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row bg-gray-100">
          <InvesterSideBar />

          <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 p-4 lg:p-6 w-full">
            <div className={`${showFilters ? 'block' : 'hidden'} lg:block w-full lg:w-1/4 bg-white rounded-xl shadow p-4 mb-4 lg:mb-0`}>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">Filters</h2>
                <button 
                  onClick={() => setShowFilters(false)}
                  className="lg:hidden text-gray-500 hover:text-gray-700"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                  </svg>
                </button>
              </div>

              <div className="mb-6">
                <h3 className="font-bold mb-3 text-sm uppercase text-gray-600">Industry</h3>
                <ul className="space-y-2 max-h-40 overflow-y-auto">
                  {userDetails.length > 0
                    ? userDetails
                        .filter((specific) => specific.user?.role === "entrepreneur")
                        .map((item, index) => (
                          <li 
                            key={index}
                            className={`p-2 text-sm cursor-pointer rounded-lg transition ${
                              selectedCompany === item?.company 
                                ? 'bg-blue-100 text-blue-700' 
                                : 'hover:bg-gray-100'
                            }`}
                            onClick={() => handleCompany(item?.company)}
                          >
                            {item?.company}
                          </li>
                        ))
                    : <li className="text-gray-500 text-sm">No industries available</li>}
                </ul>
              </div>

              <div className="mb-6">
                <h3 className="font-bold mb-3 text-sm uppercase text-gray-600">Funding Range</h3>
                <ul className="space-y-2 max-h-40 overflow-y-auto">
                  {userDetails.length > 0
                    ? userDetails
                        .filter((specific) => specific.user?.role === "entrepreneur")
                        .map((item, index) => (
                          <li 
                            key={index}
                            className={`p-2 text-sm cursor-pointer rounded-lg transition ${
                              selectedFund === item?.fund 
                                ? 'bg-blue-100 text-blue-700' 
                                : 'hover:bg-gray-100'
                            }`}
                            onClick={() => handleFund(item?.fund)}
                          >
                            {item?.fund}
                          </li>
                        ))
                    : <li className="text-gray-500 text-sm">No funding data available</li>}
                </ul>
              </div>

              <div>
                <h3 className="font-bold mb-3 text-sm uppercase text-gray-600">Location</h3>
                <ul className="space-y-2 max-h-40 overflow-y-auto">
                  {userDetails.length > 0
                    ? userDetails
                        .filter((specific) => specific.user?.role === "entrepreneur")
                        .map((item, index) => (
                          <li 
                            key={index}
                            className={`p-2 text-sm cursor-pointer rounded-lg transition ${
                              selectedLocation === item?.location 
                                ? 'bg-blue-100 text-blue-700' 
                                : 'hover:bg-gray-100'
                            }`}
                            onClick={() => handleLocation(item?.location)}
                          >
                            {item?.location}
                          </li>
                        ))
                    : <li className="text-gray-500 text-sm">No locations available</li>}
                </ul>
              </div>
            </div>

            <div className="flex-1">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
                {filterStartups.length > 0
                  ? filterStartups
                      .filter((specific) => specific.user?.role === "entrepreneur")
                      .map((item) => (
                        <div
                          onClick={() => {navigate(`/entrepreneur/profile/${item._id}`), fetchSpecificStartup(item._id)}}
                          key={item._id}
                          className="cursor-pointer bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 ease-in-out transform hover:-translate-y-1"
                        >
                          <div className="p-5">
                            <div className="flex items-start gap-4 mb-4">
                              <img
                                src={item?.image}
                                alt="profile"
                                className="w-14 h-14 rounded-full object-cover flex-shrink-0"
                              />
                              <div className="flex-1 min-w-0">
                                <h2 className="font-semibold text-lg truncate">
                                  {item?.user?.name}
                                </h2>
                                <p className="text-sm text-gray-500 truncate">
                                  {item?.company
                                    .split(" ")
                                    .splice(2, 4)
                                    .join(" ")}
                                </p>
                              </div>
                            </div>
                            
                            <div className="flex flex-wrap gap-2 mb-4">
                              {userDetails.length > 0 &&
                                userDetails
                                  .filter((specific) => specific?.user?._id === user?.id)
                                  .map((userItem) => (
                                    userItem?.stage &&
                                    JSON.parse(userItem?.stage).map((stage, i) => (
                                      <span 
                                        key={i}
                                        className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium"
                                      >
                                        {stage}
                                      </span>
                                    ))
                                  ))
                              }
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
                                onClick={(e) => {
                                  e.stopPropagation();
                                  // Handle message functionality
                                }}
                                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition"
                              >
                                Message
                              </button>
                              <button className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition">
                                View Profile
                              </button>
                            </div>
                          </div>
                        </div>
                      ))
                  : <div className="col-span-2 text-center py-10 text-gray-500">No startups found</div>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}