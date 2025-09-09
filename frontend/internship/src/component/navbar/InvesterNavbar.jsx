import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { MdOutlineBusinessCenter } from "react-icons/md";
import { MdOutlineDashboardCustomize } from "react-icons/md";
import { LuMessageCircleMore } from "react-icons/lu";
import { IoMdNotificationsOutline } from "react-icons/io";
import { VscAccount } from "react-icons/vsc";
import { MdLogout } from "react-icons/md";
import { InternshipContext } from "../../context/Context";

export default function InvesterNavbar() {
  
    const navigate = useNavigate();
    const { user, handleLoginOrLogout, isLogged, } = useContext(InternshipContext);

  return (
    <div className="w-full  p-5 text-center bg-gray-50">
      <div className="lg:flex justify-between md:flex">
        <ul className=" font-bold text-3xl">
          <li className="lg:flex justify-center items-center">
            <sapn className="bg-blue-600 text-white rounded w-8 h-8 mt-1">
              <MdOutlineBusinessCenter className="ml-[1px]" />
            </sapn>{" "}
            <span className="ml-1">Business Nexus</span>
          </li>
        </ul>
        <ul className="lg:flex  justify-center items-center  gap-7  font-semibold text-xl">
          <li className="cursor-pointer flex" onClick={() => navigate("/dashboard/investor")}>
            <span>
              <MdOutlineDashboardCustomize className="mt-[5px]" />
            </span>{" "}
            <span className="ml-2">Dashboard</span>
          </li>
          <li className="cursor-pointer flex" onClick={() => navigate("/investor-message")}>
            <span>
              <LuMessageCircleMore className="mt-[5px]" />
            </span>{" "}
            <span className="ml-2" onClick={() => navigate("/investor-message")}>Message</span>
          </li>
          <li
            className="cursor-pointer flex"
            onClick={() => navigate("/investor-notification")}
          >
            <span>
              <IoMdNotificationsOutline className="mt-[5px]" />
            </span>{" "}
            <span className="ml-2">Notification</span>
          </li>
          <li className="cursor-pointer flex" onClick={() => navigate(`/investor/profile/${user?.id}`)}>
            <span>
              <VscAccount className="mt-[5px]" />
            </span>{" "}
            <span className="ml-2">Profile</span>
          </li>
          <li className="cursor-pointer">
            <p className=" text-black lg:flex justify-center items-center">
              <span>
                <MdLogout className="mt-[5px]" />
              </span>{" "}
              <span className="ml-2" onClick={handleLoginOrLogout}>{isLogged?"Login":"Logout"}</span>
            </p>
          </li>
          <li className="cursor-pointer flex" onClick={() => navigate(`/investor/profile/${user?.id}`)}>
            <div className="w-8 h-8 rounded-full text-lg bg-slate-300 flex items-center justify-center">
              {user?.name ? user.name.split(" ").slice(0, 2).map((word) => word[0]).join(""): ""}
            </div>
            <p className=" text-black lg:flex justify-center items-center text-sm">
              {" "}
              <span className="ml-2 ">{user?.role==="investor"?user?.name:""}</span>
            </p>
          </li>
        </ul>
      </div>
    </div>
  );
}
