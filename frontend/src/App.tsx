import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import NavBar from "./components/common/navbar/NavBar";
import Login from "./pages/Login";
import ProtectedRoute from "./components/routes/ProtectedRoute";
import PublicRoute from "./components/routes/PublicRoute";
import Settings from "./pages/Settings";

const App = () => {
  return (
    <div className="grid  grid-rows-[4.5rem_minmax(0,1fr)] ">
      <header className="sticky top-0 z-50 h-18 w-full">
        <NavBar />
      </header>

      <main className="min-h-0 w-full overflow-hidden">
        <Routes>
          <Route element={<PublicRoute />}>
            <Route path="/login" element={<Login />} />
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Home />} />
            <Route path="/settings" element={<Settings/>}/>
          </Route>
        </Routes>
      </main>
    </div>
  );
};

export default App;
