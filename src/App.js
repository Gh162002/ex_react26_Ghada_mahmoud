import {BrowserRouter,Routes,Route} from "react-router-dom";
import Properties from "./components/Properties";
import ReservationForm from "./components/ReservationForm";

function App(){

return(

<BrowserRouter>

<Routes>

<Route path="/" element={<Properties/>}/>

<Route path="/reserve" element={<ReservationForm/>}/>

</Routes>

</BrowserRouter>

)

}

export default App;