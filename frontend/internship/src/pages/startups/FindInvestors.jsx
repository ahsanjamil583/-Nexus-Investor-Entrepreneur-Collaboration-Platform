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

            <div className="flex-1">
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