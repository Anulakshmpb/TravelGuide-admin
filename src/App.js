import './App.css';
import { Route, Routes } from 'react-router-dom';
import Hotel from './Admin/Hotel/Hotel';
import Destination from './Admin/Destination/Destination';
import Rest from './Admin/Restaurant/Rest';
import NewDest from './Admin/Destination/NewDest';
import NewHotel from './Admin/Hotel/NewHotel';
import NewRest from './Admin/Restaurant/NewRest';
import About from './Admin/About/About';
import User from './Admin/User/User';
import { useEffect, useState } from 'react';
import TopBar from './AppBar/AppBar';
function App() {
  const [uid,setuid] = useState(null);
  const [loading, setLoading] = useState(true);
  return (
     <>
    <TopBar />
     
         <Routes>
          <Route path="/hotel" element={<Hotel />} />
           <Route path="/dest" element={<Destination/>} />
           <Route path="/rest" element={<Rest/>} />
           <Route path="/newdest" element={<NewDest/>} />
           <Route path="/newhotel" element={<NewHotel/>} />
           <Route path="/newrest" element={<NewRest/>} />
           <Route path="/user" element={<User/>} />
            <Route path="/about" element={<About/>} />
         </Routes>
       
  </>
  );
}

export default App;
