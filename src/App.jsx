import { Routes, Route } from "react-router-dom";
import Properties from "./components/Properties";
import ReservationForm from "./components/ReservationForm";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Properties />} />
      <Route path="/reserve" element={<ReservationForm />} />
    </Routes>
  );
}