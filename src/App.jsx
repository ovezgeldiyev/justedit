import { Route, Routes, useLocation } from "react-router-dom";
import "@/assets/css/main.scss";
import { useEffect } from "react";
import Landing from "./landing/landing";
function App() {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <Routes>
      <Route path="" element={<Landing />} />
    </Routes>
    
  );
}

export default App;
