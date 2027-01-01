import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import Login from "./pages/login";
import { AuthProvider } from "./context/authContext";
import { ProtectedRoute } from "./components/protectedRoute";
import PageNotFound from "./pages/pageNotFound";
import SignUp from "./pages/signUp";


function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>

          <Route element={<ProtectedRoute />}>
            <Route path="/home" element={<Home />} />
          </Route>
          
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="*" element={<PageNotFound />} />
        
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;