// import React, { useContext } from "react";
// import LeftSideBar from "../../component/left-side-bar/LeftSideBar";
// import Navbar from "../../component/navbar/Navbar";
// import {Calendar, dateFnsLocalizer} from "react-big-calendar";
// import { IoCalendarOutline } from "react-icons/io5";
// import { InternshipContext } from "../../context/Context";
// import format from "date-fns/format";
// import parse from "date-fns/parse";
// import startOfWeek from "date-fns/startOfWeek";
// import getDay from "date-fns/getDay";

// import enUS from "date-fns/locale/en-US";
// import "react-big-calendar/lib/css/react-big-calendar.css"; 

// const locales = {
//   "en-US": enUS,
// };

// const localizer = dateFnsLocalizer({
//   format,
//   parse,
//   startOfWeek,
//   getDay,
//   locales,
// });

// export default function Calander() {
//   const { addMeeting, events } = useContext(InternshipContext);

//   const handleSelectSlot = ({ start, end }) => {
//     const title = window.prompt("Enter Meeting Title: ");
//     if (title) {
//       addMeeting(title, start, end);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-100">
//       <Navbar />

//       <div className="flex">
//         <LeftSideBar />

//         <div className="flex-1 p-6">
//           <h2 className="text-2xl font-bold mb-4 text-gray-800 flex gap-2">
//             <IoCalendarOutline className="mt-1" /> Meetings Calendar
//           </h2>

//           <div className="rounded-2xl shadow-lg bg-white p-4">
//             <Calendar
//               localizer={localizer}
//               events={events}
//               startAccessor="start"
//               endAccessor="end"
//               selectable
//               onSelectSlot={handleSelectSlot}
//               onSelectEvent={(event) =>
//                 alert(`Meeting: ${event.title}`)
//               }
//               style={{ height: 600 }}
//             />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useContext } from "react";
import LeftSideBar from "../../component/left-side-bar/LeftSideBar";
import Navbar from "../../component/navbar/Navbar";
import { Calendar, dateFnsLocalizer } from "react-big-calendar";
import { IoCalendarOutline } from "react-icons/io5";
import { InternshipContext } from "../../context/Context";
import format from "date-fns/format";
import parse from "date-fns/parse";
import startOfWeek from "date-fns/startOfWeek";
import getDay from "date-fns/getDay";

import enUS from "date-fns/locale/en-US";
import "react-big-calendar/lib/css/react-big-calendar.css";

const locales = {
  "en-US": enUS,
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

export default function Calander() {
  const { addMeeting, events } = useContext(InternshipContext);

  const handleSelectSlot = ({ start, end }) => {
    const title = window.prompt("Enter Meeting Title: ");
    if (title) {
      addMeeting(title, start, end);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="flex flex-col md:flex-row">
        {/* Sidebar for desktop, collapsible / hidden on mobile */}
        <div className="w-full md:w-1/4">
          <LeftSideBar />
        </div>

        {/* Main content */}
        <div className="flex-1 p-4 md:p-6">
          <h2 className="text-xl md:text-2xl font-bold mb-4 text-gray-800 flex items-center gap-2">
            <IoCalendarOutline className="mt-1 text-xl md:text-2xl" /> Meetings Calendar
          </h2>

          <div className="rounded-2xl shadow-lg bg-white p-2 md:p-4">
            <Calendar
              localizer={localizer}
              events={events}
              startAccessor="start"
              endAccessor="end"
              selectable
              onSelectSlot={handleSelectSlot}
              onSelectEvent={(event) => alert(`Meeting: ${event.title}`)}
              style={{ height: "60vh", minHeight: 400 }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
