


// import { useState, useEffect } from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import MainLayout from "./components/Layout/MainLayout";
// import AboutUs from "./components/AboutUs/AboutUs";
// import Services from './components/Services/Services';
// import Blogs from './components/Blogs/Blogs';
// import Contacts from './components/Contacts/Contacts';
// import Loader from './components/Loader/Loader';


// function App() {
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const timer = setTimeout(() => setLoading(false), 2000);
//     return () => clearTimeout(timer);
//   }, []);

//   if (loading) {
//     return <Loader />;
//   }

//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<MainLayout />}>
//           <Route path="aboutus" element={<AboutUs />} />
//           <Route path="services" element={<Services />} />
//           <Route path="blogs" element={<Blogs />} />
//           <Route path="contacts" element={<Contacts />} />
//         </Route>
//       </Routes>
//     </Router>
//   );
// }

// export default App;









import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import MainLayout from "./components/Layout/MainLayout";
import AboutUs from "./components/AboutUs/AboutUs";
import Services from './components/Services/Services';
import Blogs from './components/Blogs/Blogs';
import Contacts from './components/Contacts/Contacts';
import Loader from './components/Loader/Loader';
import SearchResults from './components/Blogs/SearchBar/SearchResults';
import NetworkIntegration from './components/Blogs/NetworkIntegration/NetworkIntegration';






function AppWrapper() {
  const [loading, setLoading] = useState(true);

  // Simulate initial app loading
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {loading ? (
        <Loader/>
      ) : (
        <Router>
          <AppWithLoader />
        </Router>
      )}
    </>
  );
}

function AppWithLoader() {
  const location = useLocation();
  const [currentLocation, setCurrentLocation] = useState(location);
  const [showLoader, setShowLoader] = useState(false);

  useEffect(() => {
    if (location.pathname !== currentLocation.pathname) {
      setShowLoader(true);
      const timer = setTimeout(() => {
        setCurrentLocation(location);
        setShowLoader(false);
      }, 1000); // Adjust timing as needed
      return () => clearTimeout(timer);
    }
  }, [location]);

  return (
    <>
      {showLoader && <Loader />}
      <Routes location={currentLocation}>
        <Route path="/" element={<MainLayout />}>
          <Route path="aboutus" element={<AboutUs />} />
          <Route path="services" element={<Services />} />
          <Route path="blogs" element={<Blogs />} />
          <Route path="contacts" element={<Contacts />} />

          <Route path="/search" element={<SearchResults/> } />
          <Route path="/networkintegration" element={<NetworkIntegration/> } />
          
        </Route>
      </Routes>
    </>
  );
}

export default AppWrapper;