import  {useState, useEffect, createContext} from 'react';
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom"

import Login from './pages/both pages/Login';
import Signup from './pages/both pages/Signup';

import Admin from './pages/admin pages/Admin';
import Inventory from './pages/admin pages/Inventory';
import Orders from './pages/admin pages/Orders';

import Store from './pages/customer pages/Store';
import Item from './pages/customer pages/Item';
import Profile from './pages/customer pages/Profile'
import Equipments from './pages/customer pages/Equipments';
import Drinks from './pages/customer pages/Drinks';

import './App.css';

export const UserContext = createContext();

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    setUser(JSON.parse(localStorage.getItem('user')));
  }, []);

  console.log('Current user:', user);

  return (
    <UserContext.Provider value={{user, setUser}}>
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={ !user ? <Login /> : <Navigate to="/admin" /> } />
          <Route path="/signup" element={ !user && <Signup /> } />
          <Route path="/admin" element={ user && user.isAdmin ? <Admin /> : <Navigate to="/store" /> } />
          <Route path="/inventory" element={ user && user.isAdmin ? <Inventory /> : <Navigate to="/store" /> } />
          <Route path="/orders" element={ user && user.isAdmin ? <Orders /> : <Navigate to="/store" /> } />
          <Route path="/store" element={ user && !user.isAdmin ? <Store /> : <Navigate to="/" /> } />
          <Route path="/store/:itemName" element={ user && !user.isAdmin ? <Item /> : <Navigate to="/" /> } />
          <Route path="/store/profile" element={ user && !user.isAdmin ? <Profile /> : <Navigate to="/" /> } />
          <Route path="/store/Equipment" element={ user && !user.isAdmin ? <Equipments /> : <Navigate to="/" /> } />
          <Route path="/store/Drink" element={ user && !user.isAdmin ? <Drinks /> : <Navigate to="/" /> } />
        </Routes>
      
      </BrowserRouter>
    </div>
    </UserContext.Provider>
  );
}

export default App;
