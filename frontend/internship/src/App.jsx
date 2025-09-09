import { Route, Routes } from "react-router-dom"
import Signup from "./component/signup/Signup"
import ELogin from "./component/e-login/ELogin"
import ILogin from "./component/login/ILogin"
import EntreDashboard from "./pages/dashboard/EntreDashboard"
import InvestorDashboard from "./pages/dashboard/InvestorDashboard"
import Notification from "./pages/notification/Notification"
import Startups from "./pages/startups/Startups"
import FindInvestors from "./pages/startups/FindInvestors"
import EntreMessage from "./pages/message/EntreMessage"
import InvestorMessage from "./pages/message/InvestorMessage"
import EntreProfile from "./pages/profile/entreProfile"
import InvesterProfile from "./pages/profile/investerProfile"
import Calander from "./pages/calander/Calander"
import InvestorNotification from "./pages/notification/InvestorNotification"
import Documents from "./pages/documents/Documents"
import Security from "./pages/security/Security"
import Setting from "./pages/setting/Setting"
import InvestorSetting from "./pages/setting/investorSetting"
import InvestorSecurity from "./pages/security/investorSecurity"
import InvestorDeal from "./pages/documents/InvestorDeal"
import DetailPage from "./pages/detail-page/DetailPage"


function App() {

  return (
    <>
    <Routes>
      <Route path="/signup" element={<Signup/>} />
      <Route path="/entre-login" element={<ELogin/>} />
      <Route path="/investor-login" element={<ILogin/>} />
      <Route path="/dashboard/entrepreneur" element={<EntreDashboard/>} />
      <Route path="/dashboard/investor" element={<InvestorDashboard/>} />
      <Route path="/entrepreneur/profile/:id" element={<EntreProfile/>} />
      <Route path="/investor/profile/:id" element={<InvesterProfile/>} />
      <Route path="/startup" element={<Startups/>} />
      <Route path="/investors" element={<FindInvestors/>} />
      <Route path="/entre-message" element={<EntreMessage/>} />
      <Route path="/investor-message" element={<InvestorMessage/>} />
      <Route path="/calander" element={<Calander/>} />
      <Route path="/entre-notification" element={<Notification/>} />
      <Route path="/investor-notification" element={<InvestorNotification/>} />  
      <Route path="/documents" element={<Documents/>} />
      <Route path="/investor-deal" element={<InvestorDeal/>} />
      <Route path="/security" element={<Security/>} />
      <Route path="/investor-security" element={<InvestorSecurity/>} />
      <Route path="/setting" element={<Setting/>} />
      <Route path="/investor-setting" element={<InvestorSetting/>} />
      <Route path="/detail-page" element={<DetailPage/>} />
    </Routes>
    </>
  )
}

export default App
