import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Home from "./pages/home/Home.js"
import Login from './pages/Login/Login.js'

function App() {
  return (
    <Router>
      <Routes>
          <Route path="/" element={<Navigate to="/home"/>} />

          <Route path="/home" element={<Home/>}/>
          <Route path="/login" element={(<Login/>)}/>
      </Routes>
    </Router>
    
  );
}

export default App;
