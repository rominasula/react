import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
import Homepage from "./pages/Homepage";
import Profile from "./pages/Profile";
import User from "./pages/User";

function Nav() {
  return (
    <div className="nav">
      <Link to="/">Main</Link>
      <Link to="/profile">Profile</Link>
      <Link to="/user/123">User</Link>
    </div>
  );
}

function App() {
  let data = { name: "bob" };

  return (
    <Router>
      <Nav />
      <Routes>
        <Route path="/" element={<Homepage data={data} />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/user/:id" element={<User />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
