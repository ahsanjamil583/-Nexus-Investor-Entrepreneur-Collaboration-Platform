// import React, { useContext, useState } from "react";
// import InvesterNavbar from "../../component/navbar/investerNavbar";
// import InvesterSideBar from "../../component/invester-side-bar/InvesterSideBar";
// import { InternshipContext } from "../../context/Context";
// import axios from "axios";

// export default function InvestorSetting() {
//   const { user, userDetails } = useContext(InternshipContext);
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState("");
//   const [location, setLocation] = useState("");
//   const [about, setAbout] = useState("");
//   const [updateUser, setUpdateUser] = useState(null);

//   const fetchSpecificUser = async () => {
//     try {
//         let updateData = {};
//         if(name) updateData.name = name;
//         if(email) updateData.email = email;
//         if(password) updateData.password = password;
//         if(role) updateData.role = role;
//         if(location) updateData.location = location;
//         if(about) updateData.about = about;

//         const response = await axios.put(`http://localhost:4013/users/${user?.id}`, updateData);
//         setUpdateUser(response.data);
//     } catch (error) {
//         console.log(error);
//     }
//   }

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
//                   <h2 className="font-bold text-2xl">Help & Support</h2>
//                   <p className="text-gray-400">
//                     Find answers to common questions or get in touch with our
//                     support team
//                   </p>
//                 </div>
//               </div>
//               <div className="w-[900px] h-auto shadow-xl shadow-gray-400 rounded-lg ml-10 mt-7 bg-white p-6">
//                 {userDetails.length > 0
//                   ? userDetails
//                       .filter((specific) => specific?.user?._id === user?.id)
//                       .map((item) => (
//                         <div key={item._id}>
//                           <div className="flex items-center border-b pb-6 mb-6">
//                             <img
//                               className="w-32 h-32 rounded-full bg-gray-100 ml-4"
//                               src={item?.image}
//                               alt="profile"
//                             />
//                             <div className="ml-6">
//                               <input
//                                 type="file"
//                                 className="block text-sm text-gray-500"
//                               />
//                               <p className="text-gray-400 mt-2 text-sm">
//                                 JPG, GIF or PNG. Max size of 800K
//                               </p>
//                             </div>
//                           </div>

//                           <div className="grid grid-cols-2 gap-6">
//                             <div>
//                               <label className="block text-sm font-medium">
//                                 Full Name
//                               </label>
//                               <input
//                                 value={name || item?.user?.name}
//                                 onChange={(e) => setName(e.target.value)}
//                                 className="w-full mt-1 px-3 py-2 border rounded-md bg-white"
//                               />
//                             </div>
//                             <div>
//                               <label className="block text-sm font-medium">
//                                 Email
//                               </label>
//                               <input
//                                 value={email || item?.user?.email}
//                                 onChange={(e) => setEmail(e.target.value)}
//                                 className="w-full mt-1 px-3 py-2 border rounded-md bg-white"
//                               />
//                             </div>
//                             <div>
//                               <label className="block text-sm font-medium">
//                                 Role
//                               </label>
//                               <input
//                                 value={role || item?.user?.role}
//                                 onChange={(e) => setRole(e.target.value)}
//                                 className="w-full mt-1 px-3 py-2 border rounded-md bg-white"
//                               />
//                             </div>
//                             <div>
//                               <label className="block text-sm font-medium">
//                                 Location
//                               </label>
//                               <input
//                                 value={location || item?.location}
//                                 onChange={(e) => setLocation(e.target.value)}
//                                 className="w-full mt-1 px-3 py-2 border rounded-md bg-white"
//                               />
//                             </div>
//                             <div className="col-span-2">
//                               <label className="block text-sm font-medium">
//                                 About
//                               </label>
//                               <textarea
//                                 value={about || item?.about}
//                                 onChange={(e) => setAbout(e.target.value)}
//                                 rows={3}
//                                 className="w-full mt-1 px-3 py-2 border rounded-md bg-white"
//                               />
//                             </div>
//                           </div>

//                           <div className="flex justify-end mt-6 space-x-4">
//                             <button className="px-4 py-2 rounded-md border">
//                               Cancel
//                             </button>
//                             <button
//                               className="px-4 py-2 rounded-md bg-blue-600 text-white"
//                               onClick={fetchSpecificUser}
//                             >
//                               Save Changes
//                             </button>
//                           </div>
//                         </div>
//                       ))
//                   : null}
//               </div>

//               <div className="w-[900px] mt-6 ml-10 shadow-xl shadow-gray-400 rounded-lg bg-white p-6">
//                 <h2 className="text-lg font-semibold mb-4">
//                   Security Settings
//                 </h2>

//                 <div className="flex items-center justify-between border-b pb-4 mb-6">
//                   <div>
//                     <h3 className="text-sm font-medium">
//                       Two-Factor Authentication
//                     </h3>
//                     <p className="text-gray-500 text-sm">
//                       Add an extra layer of security to your account
//                     </p>
//                     <span className="inline-block mt-2 px-2 py-1 bg-red-100 text-red-600 rounded text-xs">
//                       Not Enabled
//                     </span>
//                   </div>
//                   <button className="border px-4 py-1 rounded-md hover:bg-gray-50">
//                     Enable
//                   </button>
//                 </div>

//                 <h3 className="text-sm font-medium mb-2">Change Password</h3>
//                 <div className="space-y-4">
//                   <div>
//                     <label className="block text-sm font-medium">
//                       Current Password
//                     </label>
//                     <input
//                       type="password"
//                       className="w-full mt-1 px-3 py-2 border rounded-md bg-white"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium">
//                       New Password
//                     </label>
//                     <input
//                       type="password"
//                       className="w-full mt-1 px-3 py-2 border rounded-md bg-white"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium">
//                       Confirm New Password
//                     </label>
//                     <input
//                       type="password"
//                       className="w-full mt-1 px-3 py-2 border rounded-md bg-white"
//                     />
//                   </div>
//                 </div>
//                 <div className="flex justify-end mt-6">
//                   <button
//                     className="px-4 py-2 bg-blue-600 text-white rounded-md"
//                     onClick={fetchSpecificUser}
//                   >
//                     Update Password
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </>
//     </div>
//   );
// }


import React, { useContext, useState } from "react";
import InvesterNavbar from "../../component/navbar/investerNavbar";
import InvesterSideBar from "../../component/invester-side-bar/InvesterSideBar";
import { InternshipContext } from "../../context/Context";
import axios from "axios";

export default function InvestorSetting() {
  const { user, userDetails } = useContext(InternshipContext);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [location, setLocation] = useState("");
  const [about, setAbout] = useState("");
  const [updateUser, setUpdateUser] = useState(null);

  const fetchSpecificUser = async () => {
    try {
      let updateData = {};
      if(name) updateData.name = name;
      if(email) updateData.email = email;
      if(password) updateData.password = password;
      if(role) updateData.role = role;
      if(location) updateData.location = location;
      if(about) updateData.about = about;

      const response = await axios.put(`http://localhost:4013/users/${user?.id}`, updateData);
      setUpdateUser(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <InvesterNavbar />
      <div className="flex flex-col lg:flex-row">
        <InvesterSideBar />

        <div className="flex-1 px-4 sm:px-6 lg:px-10 mt-6 lg:mt-7">
          {/* Header */}
          <div className="mb-6">
            <h2 className="font-bold text-2xl">Help & Support</h2>
            <p className="text-gray-400 mt-1">
              Find answers to common questions or get in touch with our support team
            </p>
          </div>

          {/* User Profile Form */}
          <div className="w-full lg:w-[900px] mx-auto bg-white shadow-xl shadow-gray-400 rounded-lg p-6 mb-6">
            {userDetails.length > 0 &&
              userDetails
                .filter((specific) => specific?.user?._id === user?.id)
                .map((item) => (
                  <div key={item._id}>
                    {/* Profile Image */}
                    <div className="flex flex-col sm:flex-row items-center border-b pb-6 mb-6">
                      <img
                        className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-gray-100"
                        src={item?.image}
                        alt="profile"
                      />
                      <div className="mt-4 sm:mt-0 sm:ml-6 text-center sm:text-left">
                        <input type="file" className="block text-sm text-gray-500" />
                        <p className="text-gray-400 mt-2 text-sm">
                          JPG, GIF or PNG. Max size of 800K
                        </p>
                      </div>
                    </div>

                    {/* Form Fields */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium">Full Name</label>
                        <input
                          value={name || item?.user?.name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full mt-1 px-3 py-2 border rounded-md bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium">Email</label>
                        <input
                          value={email || item?.user?.email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full mt-1 px-3 py-2 border rounded-md bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium">Role</label>
                        <input
                          value={role || item?.user?.role}
                          onChange={(e) => setRole(e.target.value)}
                          className="w-full mt-1 px-3 py-2 border rounded-md bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium">Location</label>
                        <input
                          value={location || item?.location}
                          onChange={(e) => setLocation(e.target.value)}
                          className="w-full mt-1 px-3 py-2 border rounded-md bg-white"
                        />
                      </div>
                      <div className="col-span-1 sm:col-span-2">
                        <label className="block text-sm font-medium">About</label>
                        <textarea
                          value={about || item?.about}
                          onChange={(e) => setAbout(e.target.value)}
                          rows={3}
                          className="w-full mt-1 px-3 py-2 border rounded-md bg-white"
                        />
                      </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row justify-end mt-6 space-y-2 sm:space-y-0 sm:space-x-4">
                      <button className="px-4 py-2 rounded-md border">Cancel</button>
                      <button
                        className="px-4 py-2 rounded-md bg-blue-600 text-white"
                        onClick={fetchSpecificUser}
                      >
                        Save Changes
                      </button>
                    </div>
                  </div>
                ))}
          </div>

          {/* Security Settings */}
          <div className="w-full lg:w-[900px] mx-auto bg-white shadow-xl shadow-gray-400 rounded-lg p-6 mb-10">
            <h2 className="text-lg font-semibold mb-4">Security Settings</h2>

            {/* Two-Factor Authentication */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b pb-4 mb-6">
              <div className="mb-4 sm:mb-0">
                <h3 className="text-sm font-medium">Two-Factor Authentication</h3>
                <p className="text-gray-500 text-sm mt-1">
                  Add an extra layer of security to your account
                </p>
                <span className="inline-block mt-2 px-2 py-1 bg-red-100 text-red-600 rounded text-xs">
                  Not Enabled
                </span>
              </div>
              <button className="border px-4 py-1 rounded-md hover:bg-gray-50">Enable</button>
            </div>

            {/* Change Password */}
            <h3 className="text-sm font-medium mb-2">Change Password</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium">Current Password</label>
                <input
                  type="password"
                  className="w-full mt-1 px-3 py-2 border rounded-md bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">New Password</label>
                <input
                  type="password"
                  className="w-full mt-1 px-3 py-2 border rounded-md bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Confirm New Password</label>
                <input
                  type="password"
                  className="w-full mt-1 px-3 py-2 border rounded-md bg-white"
                />
              </div>
            </div>
            <div className="flex justify-end mt-6">
              <button
                className="px-4 py-2 bg-blue-600 text-white rounded-md"
                onClick={fetchSpecificUser}
              >
                Update Password
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
