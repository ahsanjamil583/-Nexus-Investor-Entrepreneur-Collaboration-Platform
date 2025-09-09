// import React, { useContext, useEffect, useRef, useState } from "react";
// import Navbar from "../../component/navbar/Navbar";
// import LeftSideBar from "../../component/left-side-bar/LeftSideBar";
// import { InternshipContext } from "../../context/Context";
// import axios from "axios";
// import io from "socket.io-client";
// import { IoCallOutline } from "react-icons/io5";
// import { CiVideoOn } from "react-icons/ci";

// const socket = io("http://localhost:4013");

// export default function EntreMessage() {
//   const { userDetails, user } = useContext(InternshipContext);
//   const [chats, setChats] = useState([]);
//   const [messages, setMessages] = useState([]);
//   const [currentChat, setCurrentChat] = useState(null);
//   const [text, setText] = useState("");

//   const [isRinging, setIsRinging] = useState(false);
//   const [incoming, setIncoming] = useState(null);
//   const [inCall, setInCall] = useState(false);

//   const localVideoRef = useRef(null);
//   const remoteVideoRef = useRef(null);
//   const peerRef = useRef(null);
//   const localStreamRef = useRef(null);
//   const iceCandidateBuffer = useRef([]); 

//   useEffect(() => {
//     if (user?.id) {
//       console.log("Registering user with ID:", user.id);
//       socket.emit("register-user", user.id);
//     }
//   }, [user?.id]);

//   useEffect(() => {
//     const load = async () => {
//       if (!user?.id) return;
//       try {
//         console.log("Fetching chats for user:", user.id);
//         const res = await axios.get(`http://localhost:4013/chats/${user.id}`);
//         setChats(res.data || []);
//       } catch (e) {
//         console.error("Error fetching chats:", e);
//       }
//     };
//     load();
//   }, [user?.id]);

//   useEffect(() => {
//     if (!currentChat) return;
//     const handle = (data) => {
//       console.log("Received message:", data);
//       if (data.chatId === currentChat._id) {
//         setMessages((prev) =>
//           prev.some((m) => m._id === data._id) ? prev : [...prev, data]
//         );
//       }
//     };
//     socket.on("receive-message", handle);
//     return () => socket.off("receive-message", handle);
//   }, [currentChat]);

//   const openChat = async (chat) => {
//     try {
//       console.log("Opening chat:", chat._id);
//       setCurrentChat(chat);
//       const res = await axios.get(`http://localhost:4013/messages/${chat._id}`);
//       setMessages(res.data || []);
//       socket.emit("join-chat", chat._id);
//     } catch (e) {
//       console.error("Error opening chat:", e);
//     }
//   };

//   const sendMessage = async () => {
//     if (!text.trim() || !currentChat) return;
//     try {
//       const body = { chatId: currentChat._id, senderId: user?.id, text };
//       console.log("Sending message:", body);
//       const res = await axios.post(`http://localhost:4013/messages`, body);
//       socket.emit("send-message", res.data);
//       setMessages((prev) => [...prev, res.data]);
//       setText("");
//     } catch (e) {
//       console.error("Error sending message:", e);
//     }
//   };

//   const otherUserId = currentChat
//     ? currentChat.members.find((m) => m !== user?.id)
//     : null;

//   const getUserName = (uid) => {
//     const found = userDetails.find((u) => u.user?._id === uid);
//     return found ? found.user?.name : "Unknown User";
//   };

//   const ensurePeer = () => {
//     if (!peerRef.current) {
//       console.log("Creating new RTCPeerConnection");
//       peerRef.current = new RTCPeerConnection({
//         iceServers: [
//           { urls: "stun:stun.l.google.com:19302" },
//           { urls: "stun:stun1.l.google.com:19302" },
//           { urls: "stun:stun2.l.google.com:19302" },
//         ],
//       });

//       peerRef.current.ontrack = (event) => {
//         console.log("📡 ontrack event:", event.streams);
//         if (event.streams && event.streams[0] && remoteVideoRef.current) {
//           setTimeout(() => {
//             console.log("Assigning remote stream to video element");
//             remoteVideoRef.current.srcObject = event.streams[0];
//             remoteVideoRef.current
//               .play()
//               .catch((err) => console.error("Remote play error:", err));
//           }, 1500);
//         } else {
//           console.warn("No remote stream or video ref unavailable");
//         }
//       };

//       peerRef.current.onicecandidate = (e) => {
//         if (e.candidate && otherUserId) {
//           console.log("Sending ICE candidate to:", otherUserId);
//           socket.emit("ice-candidate", {
//             to: otherUserId,
//             chatId: currentChat._id,
//             candidate: e.candidate,
//           });
//         }
//       };

//       peerRef.current.onconnectionstatechange = () => {
//         console.log("Connection state:", peerRef.current.connectionState);
//       };

//       peerRef.current.onsignalingstatechange = () => {
//         console.log("Signaling state:", peerRef.current.signalingState);
//       };

//       while (iceCandidateBuffer.current.length > 0) {
//         const candidate = iceCandidateBuffer.current.shift();
//         peerRef.current
//           .addIceCandidate(new RTCIceCandidate(candidate))
//           .catch((e) => console.error("Error applying buffered ICE candidate:", e));
//       }
//     }
//   };

//   const attachLocal = async () => {
//     try {
//       console.log("🎤 Requesting camera + mic...");
//       const stream = await navigator.mediaDevices.getUserMedia({
//         video: true,
//         audio: true,
//       });

//       console.log("✅ Permission granted, tracks:", stream.getTracks());
//       localStreamRef.current = stream;

//       if (peerRef.current) {
//         console.log("Adding tracks to peer connection");
//         stream.getTracks().forEach((track) => {
//           peerRef.current.addTrack(track, stream);
//         });
//       } else {
//         console.warn("No peer connection available for adding tracks");
//       }

//       if (localVideoRef.current) {
//         console.log("Assigning local stream to video element");
//         localVideoRef.current.srcObject = stream;
//         await localVideoRef.current.play().catch((err) => {
//           console.warn("⚠️ Local video play blocked:", err);
//         });
//       } else {
//         console.warn("Local video ref unavailable");
//       }

//       return true;
//     } catch (err) {
//       console.error("❌ getUserMedia failed:", err.name, err.message);
//       return false;
//     }
//   };

//   const startCall = async () => {
//     if (!currentChat || !otherUserId) {
//       console.warn("Cannot start call: missing currentChat or otherUserId");
//       return;
//     }

//     try {
//       setInCall(true);
//       setIsRinging(true);
//       ensurePeer();

//       const mediaSuccess = await attachLocal();
//       if (!mediaSuccess) {
//         console.error("Failed to access media devices");
//         alert("Could not access camera/microphone");
//         setInCall(false);
//         setIsRinging(false);
//         return;
//       }

//       console.log("Creating offer");
//       const offer = await peerRef.current.createOffer();
//       await peerRef.current.setLocalDescription(offer);
//       console.log("Offer created and set:", offer);

//       socket.emit("call-user", {
//         from: user.id,
//         to: otherUserId,
//         chatId: currentChat._id,
//         offer,
//       });

//       setTimeout(() => {
//         if (isRinging) {
//           console.log("Call timeout reached");
//           endCall(true);
//           alert("Call not answered");
//         }
//       }, 30000);
//     } catch (error) {
//       console.error("Error starting call:", error);
//       setInCall(false);
//       setIsRinging(false);
//       endCall(false);
//     }
//   };

//   const endCall = (sendSignal = true) => {
//     console.log("Ending call, sendSignal:", sendSignal);
//     setIsRinging(false);
//     setInCall(false);
//     setIncoming(null);

//     if (sendSignal && otherUserId && currentChat) {
//       socket.emit("end-call", { to: otherUserId, chatId: currentChat._id });
//     }

//     if (localStreamRef.current) {
//       console.log("Stopping local stream tracks");
//       localStreamRef.current.getTracks().forEach((track) => track.stop());
//       localStreamRef.current = null;
//     }

//     if (localVideoRef.current) {
//       localVideoRef.current.srcObject = null;
//     }

//     if (remoteVideoRef.current) {
//       remoteVideoRef.current.srcObject = null;
//     }

//     if (peerRef.current) {
//       console.log("Closing peer connection");
//       peerRef.current.close();
//       peerRef.current = null;
//     }
//   };

//   useEffect(() => {
//     const onIncoming = ({ from, chatId, offer }) => {
//       console.log("Incoming call from:", from, "for chat:", chatId);
//       if (currentChat && currentChat._id === chatId) {
//         setIncoming({ from, chatId, offer });
//       }
//     };

//     const onAccepted = async ({ answer }) => {
//       if (!peerRef.current) {
//         console.warn("No peer connection for call acceptance");
//         return;
//       }
//       try {
//         console.log("Setting remote description with answer");
//         await peerRef.current.setRemoteDescription(
//           new RTCSessionDescription(answer)
//         );
//         setIsRinging(false);
//         setInCall(true); 
//       } catch (error) {
//         console.error("Error setting remote description:", error);
//         endCall(false);
//       }
//     };

//     const onRejected = () => {
//       console.log("Call rejected by other user");
//       setIsRinging(false);
//       endCall(false);
//       alert("Call rejected");
//     };

//     const onIce = async ({ candidate }) => {
//       if (!peerRef.current) {
//         console.log("Buffering ICE candidate");
//         iceCandidateBuffer.current.push(candidate);
//         return;
//       }
//       try {
//         console.log("Adding ICE candidate");
//         await peerRef.current.addIceCandidate(new RTCIceCandidate(candidate));
//       } catch (e) {
//         console.error("ICE add error:", e);
//       }
//     };

//     const onEnded = () => {
//       console.log("Call ended by other user");
//       if (inCall || isRinging) {
//         endCall(false);
//         alert("Call ended by other user");
//       }
//     };

//     socket.on("incoming-call", onIncoming);
//     socket.on("call-accepted", onAccepted);
//     socket.on("call-rejected", onRejected);
//     socket.on("ice-candidate", onIce);
//     socket.on("call-ended", onEnded);

//     return () => {
//       socket.off("incoming-call", onIncoming);
//       socket.off("call-accepted", onAccepted);
//       socket.off("call-rejected", onRejected);
//       socket.off("ice-candidate", onIce);
//       socket.off("call-ended", onEnded);
//     };
//   }, [currentChat, otherUserId, inCall, isRinging]);

//   const acceptCall = async () => {
//     if (!incoming) {
//       console.warn("No incoming call to accept");
//       return;
//     }

//     setInCall(true); 
//     ensurePeer();

//     const mediaSuccess = await attachLocal();
//     if (!mediaSuccess) {
//       console.error("Failed to access media devices");
//       alert("Could not access camera/microphone");
//       setInCall(false);
//       return;
//     }

//     try {
//       console.log("Setting remote description with offer");
//       await peerRef.current.setRemoteDescription(
//         new RTCSessionDescription(incoming.offer)
//       );

//       console.log("Creating answer");
//       const answer = await peerRef.current.createAnswer();
//       await peerRef.current.setLocalDescription(answer);
//       console.log("Answer created and set:", answer);

//       socket.emit("accept-call", {
//         to: incoming.from,
//         chatId: incoming.chatId,
//         answer,
//       });

//       setIncoming(null);
//     } catch (error) {
//       console.error("Error accepting call:", error);
//       setInCall(false);
//       endCall(false);
//     }
//   };

//   const rejectCall = () => {
//     if (!incoming) return;
//     console.log("Rejecting call from:", incoming.from);
//     socket.emit("reject-call", { to: incoming.from, chatId: incoming.chatId });
//     setIncoming(null);
//     endCall(false);
//   };

//   return (
//     <>
//       <div>
//         <Navbar />
//         <div className="flex bg-gray-100">
//           <LeftSideBar />
//           <div className="w-full lg:w-[900px] h-[600px] shadow-xl shadow-gray-500 rounded-lg border-2 border-gray-200 mx-auto mt-7 flex flex-col lg:flex-row">
//             <div className="w-full lg:w-60 h-60 lg:h-full shadow-lg border-2 border-gray-200 rounded-lg overflow-y-auto">
//               <p className="font-semibold text-center mt-3 lg:mt-5 text-lg lg:text-2xl">
//                 Messages
//               </p>
//               {chats.map((item) => {
//                 const otherID = item.members.find((m) => m !== user?.id);
//                 if (!otherID) return null;
//                 const name = getUserName(otherID);
//                 const avatar = userDetails.find(
//                   (u) => u.user?._id === otherID
//                 )?.image;
//                 return (
//                   <div
//                     key={item._id}
//                     onClick={() => openChat(item)}
//                     className="flex items-center mt-4 lg:mt-8 gap-3 p-2 rounded-lg cursor-pointer hover:text-white hover:bg-blue-500"
//                   >
//                     <img src={avatar} className="w-10 h-10 rounded-full" />
//                     <div>
//                       <p className="font-medium text-sm lg:text-base">{name}</p>
//                       <p className="text-xs">Offline</p>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>

//             <div className="flex-1 flex flex-col">
//               <div className="w-full h-16 lg:h-20 shadow-lg border-2 border-gray-300 rounded-lg flex items-center px-4">
//                 {currentChat &&
//                   (() => {
//                     const name = getUserName(otherUserId);
//                     const avatar = userDetails.find(
//                       (u) => u.user?._id === otherUserId
//                     )?.image;
//                     return (
//                       <div className="flex items-center gap-3 w-full">
//                         <img src={avatar} className="w-10 h-10 rounded-full" />
//                         <div>
//                           <p className="font-medium">{name}</p>
//                           <p className="text-gray-400 text-sm">Online</p>
//                         </div>
//                         <div className="ml-auto flex gap-2">
//                           <IoCallOutline className="text-2xl hover:bg-gray-200 w-10 h-7 rounded p-1" />
//                           <CiVideoOn
//                             onClick={startCall}
//                             className="text-2xl hover:bg-gray-200 w-10 h-7 rounded p-1 cursor-pointer"
//                           />
//                         </div>
//                       </div>
//                     );
//                   })()}
//               </div>

//               <div className="flex-1 overflow-y-auto p-4">
//                 {currentChat ? (
//                   messages.map((msg) => (
//                     <div
//                       key={msg._id || msg.createdAt + msg.text}
//                       className={`p-2 my-2 rounded max-w-xs ${
//                         msg.senderId === user.id
//                           ? "ml-auto bg-blue-500 text-white"
//                           : "bg-gray-300"
//                       }`}
//                     >
//                       {msg.text}
//                     </div>
//                   ))
//                 ) : (
//                   <div className="h-full flex items-center justify-center text-gray-500">
//                     Select a chat to start messaging
//                   </div>
//                 )}
//               </div>

//               {currentChat && (
//                 <div className="flex items-center gap-2 p-2 border-t border-gray-200">
//                   <input
//                     className="flex-1 bg-white border-2 border-gray-200 p-2 rounded-full text-sm"
//                     placeholder="Type a message..."
//                     value={text}
//                     onChange={(e) => setText(e.target.value)}
//                   />
//                   <button
//                     onClick={sendMessage}
//                     className="px-4 py-2 bg-blue-500 text-white rounded-full font-semibold"
//                   >
//                     Send
//                   </button>
//                 </div>
//               )}

//               <div
//                 className={`fixed inset-0 bg-black z-50 flex flex-col items-center justify-center ${
//                   inCall ? "block" : "hidden"
//                 }`}
//               >
//                 <div className="relative w-full h-full max-w-4xl max-h-[80vh]">
//                   <video
//                     ref={remoteVideoRef}
//                     autoPlay
//                     playsInline
//                     className="w-full h-full bg-gray-900 rounded-lg object-cover"
//                     onLoadedMetadata={() => console.log("Remote video metadata loaded")}
//                   />

//                   <video
//                     ref={localVideoRef}
//                     autoPlay
//                     muted
//                     playsInline
//                     className="absolute bottom-4 right-4 w-40 h-30 bg-gray-800 rounded-lg border-2 border-white object-cover"
//                     onLoadedMetadata={() => console.log("Local video metadata loaded")}
//                   />
//                 </div>

//                 <div className="mt-4">
//                   <button
//                     onClick={() => endCall(true)}
//                     className="px-6 py-3 bg-red-600 text-white rounded-full flex items-center gap-2"
//                   >
//                     <svg
//                       xmlns="http://www.w3.org/2000/svg"
//                       className="h-6 w-6"
//                       fill="none"
//                       viewBox="0 0 24 24"
//                       stroke="currentColor"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth={2}
//                         d="M6 18L18 6M6 6l12 12"
//                       />
//                     </svg>
//                     End Call
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {isRinging && (
//         <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
//           <div className="bg-white p-4 rounded-lg w-80 text-center">
//             <p className="font-semibold">Calling...</p>
//             <button
//               onClick={() => endCall(true)}
//               className="mt-4 px-4 py-2 bg-red-500 text-white rounded"
//             >
//               Cancel
//             </button>
//           </div>
//         </div>
//       )}

//       {incoming && (
//         <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
//           <div className="bg-white p-4 rounded-lg w-80 text-center">
//             <p className="font-semibold mb-2">
//               {getUserName(incoming.from)} is calling
//             </p>
//             <div className="flex gap-2 justify-center">
//               <button
//                 onClick={acceptCall}
//                 className="px-4 py-2 bg-green-600 text-white rounded"
//               >
//                 Accept
//               </button>
//               <button
//                 onClick={rejectCall}
//                 className="px-4 py-2 bg-red-600 text-white rounded"
//               >
//                 Reject
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }
import React, { useContext, useEffect, useRef, useState } from "react";
import Navbar from "../../component/navbar/Navbar";
import LeftSideBar from "../../component/left-side-bar/LeftSideBar";
import { InternshipContext } from "../../context/Context";
import axios from "axios";
import io from "socket.io-client";
import { IoCallOutline, IoSend } from "react-icons/io5";
import { CiVideoOn } from "react-icons/ci";
import { RiUserSearchLine, RiUserAddLine } from "react-icons/ri";
import { BsThreeDotsVertical } from "react-icons/bs";

const socket = io("http://localhost:4013");

export default function EntreMessage() {
  const { userDetails, user } = useContext(InternshipContext);
  const [chats, setChats] = useState([]);
  const [messages, setMessages] = useState([]);
  const [currentChat, setCurrentChat] = useState(null);
  const [text, setText] = useState("");
  const [showContacts, setShowContacts] = useState(false);
  const [allUsers, setAllUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);

  const [isRinging, setIsRinging] = useState(false);
  const [incoming, setIncoming] = useState(null);
  const [inCall, setInCall] = useState(false);

  const messagesEndRef = useRef(null);
  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const peerRef = useRef(null);
  const localStreamRef = useRef(null);
  const iceCandidateBuffer = useRef([]);

  // Scroll to bottom of messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (user?.id) {
      console.log("Registering user with ID:", user.id);
      socket.emit("register-user", user.id);
    }
  }, [user?.id]);

  useEffect(() => {
    const load = async () => {
      if (!user?.id) return;
      try {
        console.log("Fetching chats for user:", user.id);
        const res = await axios.get(`http://localhost:4013/chats/${user.id}`);
        setChats(res.data || []);
      } catch (e) {
        console.error("Error fetching chats:", e);
      }
    };
    load();
  }, [user?.id]);

  useEffect(() => {
    // Load all users for contact list
    const loadUsers = async () => {
      try {
        setLoading(true);
        // Adjust this endpoint based on your API
        const res = await axios.get(`http://localhost:4013/users`);
        // Filter out current user and users already in chats
        const filteredUsers = res.data.filter(u => u._id !== user?.id);
        setAllUsers(filteredUsers);
      } catch (e) {
        console.error("Error fetching users:", e);
      } finally {
        setLoading(false);
      }
    };
    
    if (user?.id && showContacts) {
      loadUsers();
    }
  }, [user?.id, showContacts]);

  useEffect(() => {
    if (!currentChat) return;
    const handle = (data) => {
      console.log("Received message:", data);
      if (data.chatId === currentChat._id) {
        setMessages((prev) =>
          prev.some((m) => m._id === data._id) ? prev : [...prev, data]
        );
      }
    };
    socket.on("receive-message", handle);
    return () => socket.off("receive-message", handle);
  }, [currentChat]);

  const openChat = async (chat) => {
    try {
      console.log("Opening chat:", chat._id);
      setCurrentChat(chat);
      const res = await axios.get(`http://localhost:4013/messages/${chat._id}`);
      setMessages(res.data || []);
      socket.emit("join-chat", chat._id);
    } catch (e) {
      console.error("Error opening chat:", e);
    }
  };

  const startNewChat = async (otherUser) => {
    try {
      // Check if chat already exists
      const existingChat = chats.find(chat => 
        chat.members.includes(user.id) && chat.members.includes(otherUser._id)
      );
      
      if (existingChat) {
        openChat(existingChat);
        setShowContacts(false);
        return;
      }
      
      // Create new chat
      const res = await axios.post(`http://localhost:4013/chats`, {
        senderId: user.id,
        receiverId: otherUser._id
      });
      
      // Add to chats list and open it
      setChats(prev => [...prev, res.data]);
      openChat(res.data);
      setShowContacts(false);
    } catch (e) {
      console.error("Error creating new chat:", e);
    }
  };

  const sendMessage = async () => {
    if (!text.trim() || !currentChat) return;
    try {
      const body = { chatId: currentChat._id, senderId: user?.id, text };
      console.log("Sending message:", body);
      const res = await axios.post(`http://localhost:4013/messages`, body);
      socket.emit("send-message", res.data);
      setMessages((prev) => [...prev, res.data]);
      setText("");
    } catch (e) {
      console.error("Error sending message:", e);
    }
  };

  const otherUserId = currentChat
    ? currentChat.members.find((m) => m !== user?.id)
    : null;

  const getUserName = (uid) => {
    const found = userDetails.find((u) => u.user?._id === uid);
    return found ? found.user?.name : "Unknown User";
  };

  const getUserAvatar = (uid) => {
    const found = userDetails.find((u) => u.user?._id === uid);
    return found?.image || "/default-avatar.png";
  };

  // Filter users based on search term
  const filteredUsers = allUsers.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Rest of the functions (ensurePeer, attachLocal, startCall, endCall, acceptCall, rejectCall)
  // remain exactly the same as in your original code

  const ensurePeer = () => {
    if (!peerRef.current) {
      console.log("Creating new RTCPeerConnection");
      peerRef.current = new RTCPeerConnection({
        iceServers: [
          { urls: "stun:stun.l.google.com:19302" },
          { urls: "stun:stun1.l.google.com:19302" },
          { urls: "stun:stun2.l.google.com:19302" },
        ],
      });

      peerRef.current.ontrack = (event) => {
        console.log("📡 ontrack event:", event.streams);
        if (event.streams && event.streams[0] && remoteVideoRef.current) {
          setTimeout(() => {
            console.log("Assigning remote stream to video element");
            remoteVideoRef.current.srcObject = event.streams[0];
            remoteVideoRef.current
              .play()
              .catch((err) => console.error("Remote play error:", err));
          }, 1500);
        } else {
          console.warn("No remote stream or video ref unavailable");
        }
      };

      peerRef.current.onicecandidate = (e) => {
        if (e.candidate && otherUserId) {
          console.log("Sending ICE candidate to:", otherUserId);
          socket.emit("ice-candidate", {
            to: otherUserId,
            chatId: currentChat._id,
            candidate: e.candidate,
          });
        }
      };

      peerRef.current.onconnectionstatechange = () => {
        console.log("Connection state:", peerRef.current.connectionState);
      };

      peerRef.current.onsignalingstatechange = () => {
        console.log("Signaling state:", peerRef.current.signalingState);
      };

      while (iceCandidateBuffer.current.length > 0) {
        const candidate = iceCandidateBuffer.current.shift();
        peerRef.current
          .addIceCandidate(new RTCIceCandidate(candidate))
          .catch((e) => console.error("Error applying buffered ICE candidate:", e));
      }
    }
  };

  const attachLocal = async () => {
    try {
      console.log("🎤 Requesting camera + mic...");
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });

      console.log("✅ Permission granted, tracks:", stream.getTracks());
      localStreamRef.current = stream;

      if (peerRef.current) {
        console.log("Adding tracks to peer connection");
        stream.getTracks().forEach((track) => {
          peerRef.current.addTrack(track, stream);
        });
      } else {
        console.warn("No peer connection available for adding tracks");
      }

      if (localVideoRef.current) {
        console.log("Assigning local stream to video element");
        localVideoRef.current.srcObject = stream;
        await localVideoRef.current.play().catch((err) => {
          console.warn("⚠️ Local video play blocked:", err);
        });
      } else {
        console.warn("Local video ref unavailable");
      }

      return true;
    } catch (err) {
      console.error("❌ getUserMedia failed:", err.name, err.message);
      return false;
    }
  };

  const startCall = async () => {
    if (!currentChat || !otherUserId) {
      console.warn("Cannot start call: missing currentChat or otherUserId");
      return;
    }

    try {
      setInCall(true); 
      setIsRinging(true);
      ensurePeer();

      const mediaSuccess = await attachLocal();
      if (!mediaSuccess) {
        console.error("Failed to access media devices");
        alert("Could not access camera/microphone");
        setInCall(false);
        setIsRinging(false);
        return;
      }

      console.log("Creating offer");
      const offer = await peerRef.current.createOffer();
      await peerRef.current.setLocalDescription(offer);
      console.log("Offer created and set:", offer);

      socket.emit("call-user", {
        from: user.id,
        to: otherUserId,
        chatId: currentChat._id,
        offer,
      });

      setTimeout(() => {
        if (isRinging) {
          console.log("Call timeout reached");
          endCall(true);
          alert("Call not answered");
        }
      }, 30000);
    } catch (error) {
      console.error("Error starting call:", error);
      setInCall(false);
      setIsRinging(false);
      endCall(false);
    }
  };

  const endCall = (sendSignal = true) => {
    console.log("Ending call, sendSignal:", sendSignal);
    setIsRinging(false);
    setInCall(false);
    setIncoming(null);

    if (sendSignal && otherUserId && currentChat) {
      socket.emit("end-call", { to: otherUserId, chatId: currentChat._id });
    }

    if (localStreamRef.current) {
      console.log("Stopping local stream tracks");
      localStreamRef.current.getTracks().forEach((track) => track.stop());
      localStreamRef.current = null;
    }

    if (localVideoRef.current) {
      localVideoRef.current.srcObject = null;
    }

    if (remoteVideoRef.current) {
      remoteVideoRef.current.srcObject = null;
    }

    if (peerRef.current) {
      console.log("Closing peer connection");
      peerRef.current.close();
      peerRef.current = null;
    }
  };

  useEffect(() => {
    const onIncoming = ({ from, chatId, offer }) => {
      console.log("Incoming call from:", from, "for chat:", chatId);
      if (currentChat && currentChat._id === chatId) {
        setIncoming({ from, chatId, offer });
      }
    };

    const onAccepted = async ({ answer }) => {
      if (!peerRef.current) {
        console.warn("No peer connection for call acceptance");
        return;
      }
      try {
        console.log("Setting remote description with answer");
        await peerRef.current.setRemoteDescription(
          new RTCSessionDescription(answer)
        );
        setIsRinging(false);
        setInCall(true); 
      } catch (error) {
        console.error("Error setting remote description:", error);
        setInCall(false);
        endCall(false);
      }
    };

    const onRejected = () => {
      console.log("Call rejected by other user");
      setIsRinging(false);
      endCall(false);
      alert("Call rejected");
    };

    const onIce = async ({ candidate }) => {
      if (!peerRef.current) {
        console.log("Buffering ICE candidate");
        iceCandidateBuffer.current.push(candidate);
        return;
      }
      try {
        console.log("Adding ICE candidate");
        await peerRef.current.addIceCandidate(new RTCIceCandidate(candidate));
      } catch (e) {
        console.error("ICE add error:", e);
      }
    };

    const onEnded = () => {
      console.log("Call ended by other user");
      if (inCall || isRinging) {
        endCall(false);
        alert("Call ended by other user");
      }
    };

    socket.on("incoming-call", onIncoming);
    socket.on("call-accepted", onAccepted);
    socket.on("call-rejected", onRejected);
    socket.on("ice-candidate", onIce);
    socket.on("call-ended", onEnded);

    return () => {
      socket.off("incoming-call", onIncoming);
      socket.off("call-accepted", onAccepted);
      socket.off("call-rejected", onRejected);
      socket.off("ice-candidate", onIce);
      socket.off("call-ended", onEnded);
    };
  }, [currentChat, otherUserId, inCall, isRinging]);

  const acceptCall = async () => {
    if (!incoming) {
      console.warn("No incoming call to accept");
      return;
    }

    setInCall(true); 
    ensurePeer();

    const mediaSuccess = await attachLocal();
    if (!mediaSuccess) {
      console.error("Failed to access media devices");
      alert("Could not access camera/microphone");
      setInCall(false);
      return;
    }

    try {
      console.log("Setting remote description with offer");
      await peerRef.current.setRemoteDescription(
        new RTCSessionDescription(incoming.offer)
      );

      console.log("Creating answer");
      const answer = await peerRef.current.createAnswer();
      await peerRef.current.setLocalDescription(answer);
      console.log("Answer created and set:", answer);

      socket.emit("accept-call", {
        to: incoming.from,
        chatId: incoming.chatId,
        answer,
      });

      setIncoming(null);
    } catch (error) {
      console.error("Error accepting call:", error);
      setInCall(false);
      endCall(false);
    }
  };

  const rejectCall = () => {
    if (!incoming) return;
    console.log("Rejecting call from:", incoming.from);
    socket.emit("reject-call", { to: incoming.from, chatId: incoming.chatId });
    setIncoming(null);
    endCall(false);
  };

  return (
    <>
      <div>
        <Navbar />
        <div className="flex bg-gray-100">
          <LeftSideBar />
          <div className="w-full lg:w-[900px] h-[600px] shadow-xl shadow-gray-500 rounded-lg border-2 border-gray-200 mx-auto mt-7 flex flex-col lg:flex-row">
            {/* Left sidebar - Chat list */}
            <div className="w-full lg:w-60 h-60 lg:h-full shadow-lg border-2 border-gray-200 rounded-lg overflow-y-auto">
              <div className="flex justify-between items-center p-2 border-b">
                <p className="font-semibold text-center mt-3 lg:mt-5 text-lg lg:text-2xl">
                  Messages
                </p>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setShowContacts(true)}
                    className="p-2 rounded-full hover:bg-gray-200"
                    title="New conversation"
                  >
                    <RiUserAddLine className="text-xl" />
                  </button>
                  <button className="p-2 rounded-full hover:bg-gray-200">
                    <BsThreeDotsVertical className="text-xl" />
                  </button>
                </div>
              </div>
              
              {chats.length === 0 ? (
                <div className="p-4 text-center text-gray-500">
                  <RiUserSearchLine className="text-4xl mx-auto mb-3 text-blue-500" />
                  <p className="font-medium">No conversations yet</p>
                  <p className="text-sm mt-1">Click the + icon to start a new chat</p>
                  <button 
                    onClick={() => setShowContacts(true)}
                    className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-full font-medium"
                  >
                    Find People
                  </button>
                </div>
              ) : (
                chats.map((item) => {
                  const otherID = item.members.find((m) => m !== user?.id);
                  if (!otherID) return null;
                  const name = getUserName(otherID);
                  const avatar = getUserAvatar(otherID);
                  const lastMessage = item.lastMessage || "No messages yet";
                  
                  return (
                    <div
                      key={item._id}
                      onClick={() => openChat(item)}
                      className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer hover:bg-blue-50 ${currentChat?._id === item._id ? 'bg-blue-100' : ''}`}
                    >
                      <img src={avatar} className="w-12 h-12 rounded-full object-cover" alt={name} />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">{name}</p>
                        <p className="text-xs text-gray-500 truncate">{lastMessage}</p>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Right side - Chat area */}
            <div className="flex-1 flex flex-col">
              {currentChat ? (
                <>
                  <div className="w-full h-16 lg:h-20 shadow-lg border-2 border-gray-300 rounded-lg flex items-center px-4">
                    <div className="flex items-center gap-3 w-full">
                      <img src={getUserAvatar(otherUserId)} className="w-10 h-10 rounded-full" alt={getUserName(otherUserId)} />
                      <div>
                        <p className="font-medium">{getUserName(otherUserId)}</p>
                        <p className="text-gray-400 text-sm">Online</p>
                      </div>
                      <div className="ml-auto flex gap-2">
                        <button className="text-xl hover:bg-gray-200 w-10 h-10 rounded-full p-1 flex items-center justify-center">
                          <IoCallOutline />
                        </button>
                        <button
                          onClick={startCall}
                          className="text-xl hover:bg-gray-200 w-10 h-10 rounded-full p-1 flex items-center justify-center"
                        >
                          <CiVideoOn />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
                    {messages.length === 0 ? (
                      <div className="h-full flex flex-col items-center justify-center text-gray-500">
                        <div className="bg-white p-6 rounded-lg shadow-sm text-center max-w-md">
                          <CiVideoOn className="text-4xl mx-auto mb-3 text-blue-500" />
                          <h3 className="font-medium text-lg mb-2">No messages yet</h3>
                          <p className="text-sm mb-4">Send a message or start a video call to begin your conversation</p>
                          <button 
                            onClick={startCall}
                            className="px-4 py-2 bg-blue-500 text-white rounded-full font-medium flex items-center gap-2 mx-auto"
                          >
                            <CiVideoOn className="text-lg" />
                            Start Video Call
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        {messages.map((msg) => (
                          <div
                            key={msg._id || msg.createdAt + msg.text}
                            className={`p-3 my-2 rounded-lg max-w-xs lg:max-w-md ${msg.senderId === user.id
                              ? "ml-auto bg-blue-500 text-white"
                              : "bg-white border border-gray-200"
                            }`}
                          >
                            {msg.text}
                            <div className={`text-xs mt-1 ${msg.senderId === user.id ? 'text-blue-100' : 'text-gray-500'}`}>
                              {new Date(msg.createdAt).toLocaleTimeString()}
                            </div>
                          </div>
                        ))}
                        <div ref={messagesEndRef} />
                      </>
                    )}
                  </div>

                  <div className="flex items-center gap-2 p-3 border-t border-gray-200 bg-white">
                    <input
                      className="flex-1 bg-gray-100 border-0 p-3 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Type a message..."
                      value={text}
                      onChange={(e) => setText(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                    />
                    <button
                      onClick={sendMessage}
                      className="p-3 bg-blue-500 text-white rounded-full font-semibold flex items-center justify-center"
                    >
                      <IoSend className="text-lg" />
                    </button>
                  </div>
                </>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center bg-gray-50 p-4">
                  <div className="text-center max-w-md">
                    <RiUserSearchLine className="text-5xl mx-auto mb-4 text-blue-500" />
                    <h2 className="text-xl font-bold text-gray-800 mb-2">Welcome to Messages</h2>
                    <p className="text-gray-600 mb-6">
                      {chats.length === 0 
                        ? "Start a conversation with other users to connect and collaborate."
                        : "Select a conversation from the list or start a new one."
                      }
                    </p>
                    <button 
                      onClick={() => setShowContacts(true)}
                      className="px-5 py-2.5 bg-blue-500 text-white rounded-full font-medium flex items-center gap-2 mx-auto"
                    >
                      <RiUserAddLine className="text-lg" />
                      {chats.length === 0 ? "Find People to Chat With" : "New Conversation"}
                    </button>
                  </div>
                </div>
              )}

              {/* Video call interface */}
              <div
                className={`fixed inset-0 bg-black z-50 flex flex-col items-center justify-center ${
                  inCall ? "block" : "hidden"
                }`}
              >
                <div className="relative w-full h-full max-w-4xl max-h-[80vh]">
                  <video
                    ref={remoteVideoRef}
                    autoPlay
                    playsInline
                    className="w-full h-full bg-gray-900 rounded-lg object-cover"
                    onLoadedMetadata={() => console.log("Remote video metadata loaded")}
                  />

                  <video
                    ref={localVideoRef}
                    autoPlay
                    muted
                    playsInline
                    className="absolute bottom-4 right-4 w-40 h-30 bg-gray-800 rounded-lg border-2 border-white object-cover"
                    onLoadedMetadata={() => console.log("Local video metadata loaded")}
                  />
                </div>

                <div className="mt-4">
                  <button
                    onClick={() => endCall(true)}
                    className="px-6 py-3 bg-red-600 text-white rounded-full flex items-center gap-2"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                    End Call
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contacts Modal */}
      {showContacts && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-white p-5 rounded-lg w-11/12 max-w-md max-h-[80vh] overflow-hidden flex flex-col">
            <h3 className="font-semibold text-xl mb-4 text-center">Start a new conversation</h3>
            <div className="relative mb-4">
              <RiUserSearchLine className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Search users by name..."
                className="border border-gray-300 p-2 pl-10 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="overflow-y-auto flex-1">
              {loading ? (
                <div className="text-center py-8">
                  <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
                  <p className="mt-3 text-gray-500">Loading users...</p>
                </div>
              ) : filteredUsers.length === 0 ? (
                <div className="text-center py-8">
                  <RiUserSearchLine className="text-4xl mx-auto mb-3 text-gray-400" />
                  <p className="text-gray-500">
                    {searchTerm ? "No users found matching your search" : "No users available"}
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  <p className="text-sm text-gray-500 px-2">{filteredUsers.length} users found</p>
                  {filteredUsers.map((user) => (
                    <div
                      key={user._id}
                      onClick={() => startNewChat(user)}
                      className="flex items-center gap-3 p-3 rounded-lg cursor-pointer hover:bg-blue-50 transition-colors"
                    >
                      <img 
                        src={user.image || "/default-avatar.png"} 
                        className="w-12 h-12 rounded-full object-cover" 
                        alt={user.name} 
                      />
                      <div className="flex-1">
                        <p className="font-medium">{user.name}</p>
                        <p className="text-xs text-gray-500">{user.role || "User"}</p>
                      </div>
                      <button className="text-blue-500 font-medium text-sm">Message</button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="mt-4 flex gap-2">
              <button
                onClick={() => setShowContacts(false)}
                className="flex-1 px-4 py-2.5 bg-gray-300 rounded-lg font-medium"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {isRinging && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-80 text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CiVideoOn className="text-2xl text-blue-500" />
            </div>
            <p className="font-semibold text-lg">Calling...</p>
            <p className="text-gray-500 mt-1">{getUserName(otherUserId)}</p>
            <button
              onClick={() => endCall(true)}
              className="mt-6 px-6 py-2 bg-red-500 text-white rounded-full font-medium"
            >
              Cancel Call
            </button>
          </div>
        </div>
      )}

      {incoming && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-80 text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CiVideoOn className="text-2xl text-blue-500" />
            </div>
            <p className="font-semibold text-lg">Incoming Call</p>
            <p className="text-gray-500 mt-1">{getUserName(incoming.from)} is calling</p>
            <div className="flex gap-3 justify-center mt-6">
              <button
                onClick={rejectCall}
                className="px-6 py-2 bg-red-500 text-white rounded-full font-medium"
              >
                Reject
              </button>
              <button
                onClick={acceptCall}
                className="px-6 py-2 bg-green-600 text-white rounded-full font-medium"
              >
                Accept
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}