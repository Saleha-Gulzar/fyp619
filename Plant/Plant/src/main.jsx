import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home.jsx';
import PlantDatabase from './pages/PlantDatabase.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import UserProfile from './pages/UserProfile.jsx';
import ChangePassword from './pages/ChangePassword.jsx';
import AddPlant from './pages/AddPlant.jsx';
import Monitoring from './pages/Monitoring.jsx';
import Tracking from './pages/Tracking.jsx';
import RefreshHandler from './RefreshHandler.js';
import PlantDetails from './pages/PlantDetails.jsx';
import Resources from './pages/Resources.jsx';
import GroupsPage from './pages/GroupPage.jsx';
import WeatherPage from './pages/Weather.jsx';
import ForgotPassword from './pages/ForgotPassword.jsx';
import ResetPassword from './pages/ResetPassword.jsx';
import StoresPage from './pages/StorePage.jsx';
import AdminResourcesPage from './pages/AdminResources.jsx';
import UsersPage from './pages/Users.jsx';
import StorePageForUsers from './pages/StoreForUsers.jsx';
import SupervisorPlantsDatabase from './pages/SupervisorPlantDatabase.jsx';
import ManagePlantDatabase from './pages/ManagePlantDatabase.jsx';
import ManageGroupPage from './pages/ManageGroups.jsx';

function RoutesWrapper() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const PrivateRouter = ({ element }) => {
    return isAuthenticated ? element : <Navigate to="/login" />;
  };

  return (
    <>
      <RefreshHandler setIsAuthenticated={setIsAuthenticated}/>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgotPassword" element={<ForgotPassword/>} /> 
        <Route path="/auth/:userId/resetPassword" element={<ResetPassword />} />
        <Route path="/" element={<PrivateRouter element={<App />} />}>
        <Route path="/home" element={<Home />}  />
        <Route path="/manage-plant-database" element={<ManagePlantDatabase />}  />
        <Route path="/merchants" element={<StoresPage />}  />
        <Route path="/admin-resources" element={<AdminResourcesPage/>}/>
        <Route path="/users" element={<UsersPage/>}/>
        <Route path="/newPlantsInDatabase" element={<SupervisorPlantsDatabase/>}/>
        <Route path="/plantDatabase" element={<PlantDatabase />} />
        <Route path="/profile" element={<UserProfile />} />
        <Route path="/stores-for-users" element={<StorePageForUsers />} />
        <Route path="/changePassword" element={<ChangePassword />} />
        <Route path="/addPlant" element={<AddPlant />} />
        <Route path="/manage-groups" element={<ManageGroupPage />} />
        <Route path="/monitoring" element={<Monitoring />} />
        <Route path="/tracking" element={<Tracking />} />
        <Route path="/details/:id" element={<PlantDetails/>} />
        <Route path="/resources" element={<Resources/>} />
        <Route path="/groups" element={<GroupsPage/>} />
        <Route path="/weatherUpdates" element={<WeatherPage/>} /> 
      </Route>
    </Routes>
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <RoutesWrapper />
  </BrowserRouter>
);
