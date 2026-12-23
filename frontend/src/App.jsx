import { Routes, Route } from 'react-router-dom';
import Home from './Home.jsx';
import Signup from './Signup.jsx';
import Login from './Login.jsx';

function App() {
  return (
    // Routes shows ONE page at a time, depending on the URL
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  );
}

export default App;