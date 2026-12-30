
import React from "react";
import Navbar from "./components/Navbar";
import COSMOModal from "./components/COSMOModal";

import { Routes, Route } from "react-router-dom";

import MyProfile from "./pages/MyProfile/MyProfile";
import MyDiscoveries from "./pages/MyDiscoveries/MyDiscoveries";
import LearningProgress from "./pages/LearningProgress/LearningProgress";
import Settings from "./pages/Setting/Settings";

const App = () => {
  return (
    <>
      <Navbar />
      <COSMOModal />

      <Routes>
        <Route
          path="/"
          element={<div>Home Page</div>}
        />

        <Route
          path="/my-profile"
          element={<MyProfile />}
        />

        <Route
          path="/my-discoveries"
          element={<MyDiscoveries />}
        />

        <Route path="/learning-progress"
          element={<LearningProgress />}
        />

        <Route path="/settings" element={<Settings/>}/>
      </Routes>
    </>
  );
};

export default App;
