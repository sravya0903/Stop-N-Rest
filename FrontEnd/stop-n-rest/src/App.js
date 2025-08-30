import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import { AuthProvider } from './context/AuthContext'; 
// import RoleSelection from './pages/RoleSelection';
import AddProperty from './pages/AddProperty';
import HotelListing from './pages/HotelListing';
import AboutUs from './pages/AboutUs';
import MyBookings from './pages/MyBookings';
import Policies from './pages/Policies';
import Support from './pages/Support';

import GuestDashBoard from './pages/Guest-DashBoard';
import OwnerPolicies from './components/OwnerPolicies';
import OwnerDashboard from './pages/Owner-DashBoard';
import ProtectedRoute from './components/ProtectedRoute';
import ViewProperties from './pages/ViewProperties';
import EditProperty from './pages/EditProperty';
import MyProfile from './components/MyProfile';

import HotelBookingPage from './pages/HotelBookingPage';
import Payment from './pages/Payment';
import EditBooking from './pages/EditBooking';
import ViewBookings from './pages/ViewBookings';
import RatingPage from './pages/RatingPage';
import OwnerSupport from './pages/OwnerSupport';
import WishList from './pages/WishList';


function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          {/* <Route path="/roleselection" element={<RoleSelection/>}/> */}
          {/* <Route
          path="/addproperty"
          element={
            <ProtectedRoute allowedRoles={['owner']}>
              <AddProperty />
            </ProtectedRoute>
          } */}
          <Route element={<ProtectedRoute roles={['owner']} />}>
  <Route path="/addproperty" element={<AddProperty />} />
</Route>

        
          <Route path='/hotellisting'element={<HotelListing/>}/>
          <Route path='/about'element={<AboutUs/>}/>
          <Route path='/mybookings'element={<MyBookings/>}/>
          <Route path='/policies'element={<Policies/>}/>
          <Route path='/support'element={<Support/>}/>
          <Route path='/myprofile'element={<MyProfile/>}/>
          <Route path='/guestdashboard'element={<GuestDashBoard/>}/>
          <Route path='/ownerdashboard'element={<OwnerDashboard/>}/>
          <Route path='/viewproperties' element={<ViewProperties/>}/>
          <Route path="/edit-hotel/:id" element={<EditProperty />} />
          <Route path="/hotelbookingpage/:hotelId" element={<HotelBookingPage/>}/>
          <Route path="/payment" element={<Payment/>}/>
          <Route path="/editbooking/:hotelId" element={<EditBooking/>}/>
          <Route path="/viewbookings" element={<ViewBookings/>}/>
          <Route path="/ownerpolicies" element={<OwnerPolicies/>}/>
          <Route path="/rate" element={<RatingPage/>}/>
          <Route path='/ownersupport' element={<OwnerSupport/>}/>
          <Route path="/wishlist" element={<WishList/>}/>

         

        </Routes>
        
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
