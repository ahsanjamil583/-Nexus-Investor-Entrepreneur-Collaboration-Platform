import React, { useContext } from "react";
import InvesterNavbar from "../../component/navbar/investerNavbar";
import InvesterSideBar from "../../component/invester-side-bar/InvesterSideBar";
import { LuMessageCircleMore } from "react-icons/lu";
import { InternshipContext } from "../../context/Context";

export default function InvestorNotification() {
  const { userDetails, user, allRequests } = useContext(InternshipContext);

  return (
    <div className="min-h-screen bg-gray-100">
      <InvesterNavbar />
      <div className="flex flex-col lg:flex-row">
        <InvesterSideBar />
        <div className="flex-1 px-4 sm:px-6 lg:px-10 mt-6 lg:mt-7">
          <div className="mb-6">
            <h2 className="font-bold text-2xl">Notifications</h2>
            <p className="text-gray-400 mt-1">
              Stay updated with your network activity
            </p>
          </div>

          <div className="space-y-6">
            {allRequests.length > 0
              ? allRequests.map((item) => (
                  <div
                    key={item._id}
                    className="w-full lg:w-[900px] shadow-xl rounded-lg shadow-gray-400 bg-white p-4 sm:p-6 mx-auto"
                  >
                    {userDetails.length > 0
                      ? userDetails
                          .filter(
                            (specific) =>
                              specific?.user?._id ===
                              item?.entrepreneurer?._id
                          )
                          .map((wow) => (
                            <div key={wow._id}>
                              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
                                <img
                                  src={wow?.image}
                                  className="w-12 h-12 object-contain rounded-full"
                                />
                                <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2">
                                  <p className="font-semibold">
                                    {wow?.user?.name}
                                  </p>
                                  <p className="bg-blue-300 w-16 h-6 font-bold rounded-full text-center text-sm">
                                    new
                                  </p>
                                </div>
                              </div>
                              <p className="mt-2 text-gray-400 text-base sm:text-lg font-semibold">
                                {item?.status === "accepted"
                                  ? "Accepted your collaboration request"
                                  : item?.status === "pending"
                                  ? "Pending your collaboration request"
                                  : "Rejected your collaboration request"}
                              </p>
                              <div className="flex items-center gap-2 mt-2">
                                <LuMessageCircleMore className="text-2xl text-gray-400" />
                                <span className="text-gray-400 text-sm">
                                  10 minutes ago
                                </span>
                              </div>
                            </div>
                          ))
                      : null}
                  </div>
                ))
              : null}
          </div>
        </div>
      </div>
    </div>
  );
}
