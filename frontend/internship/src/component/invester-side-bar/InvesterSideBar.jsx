import { IoHomeOutline } from "react-icons/io5";
import { LuMessageCircleMore } from "react-icons/lu";
import { IoMdNotificationsOutline } from "react-icons/io";
import { IoDocumentsOutline } from "react-icons/io5";
import { RiDashboard2Fill } from "react-icons/ri";
import { AiOutlineDollar } from "react-icons/ai";
import { IoSettingsOutline } from "react-icons/io5";
import { IoIosHelpCircleOutline } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { InternshipContext } from "../../context/Context";


export default function InvesterSideBar() {

  const navigate = useNavigate();
  const { user } = useContext(InternshipContext);

  return (
    <div className='bg-gray-50 w-72  h-[700px]'>
          <ul className='ml-5  space-y-5'>
            <li className='flex cursor-pointer hover:text-blue-600 w-52 rounded items-center h-10 hover:bg-gray-200 '><IoHomeOutline className=' text-2xl ' /> <span className='text-xl ml-4 ' onClick={() => navigate("/dashboard/investor")}>Dashboard</span></li>
            <li className='flex cursor-pointer hover:text-blue-600 w-52 rounded items-center h-10 hover:bg-gray-200'><RiDashboard2Fill  className='mt-[1px] text-2xl' /> <span className='text-xl ml-4' onClick={() => navigate(`/investor/profile/${user?.id}`)}>My Portfolio</span></li>
            <li className='flex cursor-pointer hover:text-blue-600 w-52 rounded items-center h-10 hover:bg-gray-200'><AiOutlineDollar  className='mt-[1px] text-2xl' /> <span className='text-xl ml-4' onClick={() => navigate("/startup")}>Find Startups</span></li>
            <li className='flex cursor-pointer hover:text-blue-600 w-52 rounded items-center h-10 hover:bg-gray-200'><LuMessageCircleMore className='mt-[1px] text-2xl' /> <span className='text-xl ml-4' onClick={() => navigate("/investor-message")}>Messages</span></li>
            <li className='flex cursor-pointer hover:text-blue-600 w-52 rounded items-center h-10 hover:bg-gray-200'><IoMdNotificationsOutline className='mt-[1px] text-2xl' /> <span className='text-xl ml-4' onClick={() => navigate("/investor-notification")}>Notification</span></li>
            <li className='flex cursor-pointer hover:text-blue-600 w-52 rounded items-center h-10 hover:bg-gray-200'><IoDocumentsOutline  className='mt-[1px] text-2xl' /> <span className='text-xl ml-4' onClick={() => navigate("/investor-deal")}>Deals</span></li>
          </ul>
          <p className='ml-5 mt-10' >Settings</p>
          <ul className='ml-5 mt-4 space-y-5'>
            <li className='flex cursor-pointer hover:text-blue-600 w-52 rounded items-center h-10 hover:bg-gray-200'><IoSettingsOutline  className='mt-[1px] text-2xl' /> <span className='text-xl ml-4' onClick={() => navigate("/investor-setting")}>Settings</span></li>
            <li className='flex cursor-pointer hover:text-blue-600 w-52 rounded items-center h-10 hover:bg-gray-200'><IoIosHelpCircleOutline  className='mt-[1px] text-2xl' /> <span className='text-xl ml-4' onClick={() => navigate("/investor-security")}>Help & Support</span></li>
          </ul>
          <div className='w-64 h-[1px] bg-gray-400 ml-5 mt-5'></div>
          <p className='ml-5 mt-5 text-sm text-gray-400'>New assistance</p>
          <p className='ml-5 mt-2 '>Contact Support</p>
          <p className='ml-5 mt-2 text-sm text-blue-600'>support@businessnexus.com</p>
        </div>  
  )
}
