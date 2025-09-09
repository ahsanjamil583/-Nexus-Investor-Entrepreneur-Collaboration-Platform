import axios from "axios";
import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const InternshipContext = createContext(null);

export default function InternshipState({ children }) {
  const navigate = useNavigate();
  let token = sessionStorage.getItem("token");
  let userString = sessionStorage.getItem("user");
  let user = userString ? JSON.parse(userString) : null;
  const [userDetails, setUserDetails] = useState([]);
  const [isLogged, setIsLogged] = useState(token ? false : true);
  const [selectStartupByCategory, setSelectStartupByCategory] = useState([]);
  const [selectInvestorByCategory, setSelectInvestorByCategory] = useState([]);
  const [search, setSearch] = useState("");
  const [searchStartup, setSearchStartup] = useState(userDetails);
  const [searchInvestor, setSearchInvestor] = useState(userDetails);
  const [specificStartup, setSpecificStartup] = useState(null);
  const [currentStatus, setCurrentStatus] = useState("");
  const [requests, setRequests] = useState(null);
  const [allRequests, setAllRequests] = useState([]);
  const [events, setEvents] = useState([]);
  const [allDocuments, setAllDocuments] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [deals, setDeals] = useState([]);

  const fetchUserDetails = async () => {
    try {
      const response = await axios.get(`http://localhost:4013/userDetails`);
      setUserDetails(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchSpecificStartup = async (id) => {
    try {
      const response = await axios.get(
        `http://localhost:4013/userDetails/${id}`
      );
      setSpecificStartup(response.data);
      // localStorage.setItem("specificStartup", JSON.stringify(response.data));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (specificStartup?._id) {
      fetchSpecificStartup(specificStartup._id);
    }
  }, [specificStartup?._id]);

  const sendCollabrationRequest = async (investorId, entrepreneurerId) => {
    try {
      const response = await axios.post(`http://localhost:4013/collabrations`, {
        investorId,
        entrepreneurerId,
        status: "pending",
      });
      setRequests(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const accept = async (id, status) => {
    try {
      const response = await axios.put(
        `http://localhost:4013/collabrations/${id}`,
        { status }
      );
      setRequests(response.data);
      if (user?.id) {
        fetchAllRequestsOnDashboard(user?.id);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const reject = async (id, status) => {
    try {
      const response = await axios.delete(
        `http://localhost:4013/collabrations/${id}`,
        { status }
      );
      // setAllRequests(response.data);
      setRequests(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchAllRequestsOnDashboard = async () => {
    try {
      const response = await axios.get(`http://localhost:4013/collabrations`);
      setAllRequests(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchAllRequestsOnDashboard();
  }, []);

  function handleLoginOrLogout() {
    if (token) {
      sessionStorage.removeItem("token");
      sessionStorage.removeItem("user");
      navigate("/signup");
    } else {
      navigate("/signup");
    }
  }

  const fetchAllMeetings = async () => {
    try {
      const response = await axios.get(`http://localhost:4013/calendars`);
      const formattedData = response.data.map((event) => ({
        ...event,
        start: new Date(event.start),
        end: new Date(event.end),
      }));
      setEvents(formattedData);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchAllMeetings();
  }, []);

  const addMeeting = async (title, start, end) => {
    try {
      const response = await axios.post(`http://localhost:4013/calendars`, {title, start, end});
      const newEvent = {
        ...response.data,
        start: new Date(response.data.start),
        end: new Date(response.data.end)
      }
      setEvents((prev) => [...prev, newEvent]);
    } catch (error) {
      console.log(error);
    }
  }


  const fetchStartupByCategory = async (company, location, fund) => {
    try {
      const response = await axios.get(
        "http://localhost:4013/userDetails/category",
        {
          params: { company, location, fund },
        }
      );
      setSelectStartupByCategory(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchInvestorByCategory = async (interests, stage, location) => {
    try {
      const response = await axios.get(
        "http://localhost:4013/userDetails/category",
        {
          params: { interests, stage, location },
        }
      );
      setSelectInvestorByCategory(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchStartupsBySearch = (e) => {
    let val = e.target.value.toLowerCase() || "";
    setSearch(val);
    let targetedStartup = userDetails.filter((item) =>
      item?.company.toLowerCase().includes(val)
    );
    setSearchStartup(targetedStartup);
  };

  const fetchInvestorBySearch = (e) => {
    let val = e.target.value.toLowerCase() || "";
    setSearch(val);
    let targetedInvestor = userDetails.filter((item) =>
      item.user?.name.toLowerCase().includes(val)
    );
    setSearchInvestor(targetedInvestor);
  };


  useEffect(() => {
    fetchUserDetails();
  }, []);


const uploadDocument = async (file) => {
  try {
    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("userId", user?.id);

    const response = await axios.post(
      "http://localhost:4013/documents/upload",
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
      }
    );
    fetchAllDocuments();
  } catch (error) {
    console.log(error);
  } finally {
    setUploading(false);
  }
};



const handleFileChange = (e) => {
    if (e.target.files[0]) {
      uploadDocument(e.target.files[0]);
    }
  };




  const fetchAllDocuments = async () => {
    try {
      const response = await axios.get(`http://localhost:4013/documents`);
      setAllDocuments(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchAllDocuments();
  }, []);


  const fetchAllDeals = async () => {
    try {
      const response = await axios.get(`http://localhost:4013/deals`);
      setDeals(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchAllDeals();
  }, []);

  return (
    <InternshipContext.Provider
      value={{
        user,
        userDetails,
        handleLoginOrLogout,
        isLogged,
        selectStartupByCategory,
        setSelectStartupByCategory,
        fetchStartupByCategory,
        fetchStartupsBySearch,
        search,
        searchStartup,
        fetchInvestorBySearch,
        searchInvestor,
        fetchInvestorByCategory,
        selectInvestorByCategory,
        setSelectInvestorByCategory,
        specificStartup,
        fetchSpecificStartup,
        accept,
        fetchAllRequestsOnDashboard,
        sendCollabrationRequest,
        currentStatus,
        allRequests,
        requests,
        reject,
        addMeeting,
        fetchAllMeetings,
        events,
        allDocuments,
        uploadDocument,
        handleFileChange,
        uploading,
        deals,
      }}
    >
      {children}
    </InternshipContext.Provider>
  );
}
