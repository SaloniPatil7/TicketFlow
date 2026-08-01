import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import TicketList from "./components/TicketList.jsx";
import TicketForm from "./components/TicketForm.jsx";
import TicketDetail from "./components/TicketDetail.jsx";

export default function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<TicketList />} />
        <Route path="/new" element={<TicketForm />} />
        <Route path="/tickets/:ticket_id" element={<TicketDetail />} />
      </Routes>
    </div>
  );
}
