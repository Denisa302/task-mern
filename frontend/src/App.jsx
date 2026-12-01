import { BrowserRouter, Routes, Route } from "react-router";
import Dashboard from "./components/Dashboard";
import Login from "./components/Login";
import Register from "./components/Register";
import PrivateRoute from "./components/PrivateRoute";

import Header from "./components/Header";

import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import TaskList from './components/TaskList';

function App() {
   return (
      <>
        <BrowserRouter>
          <div className='container'>
            <Header />
            <Routes>
              <Route path="/login" element={<Login/>} />
              <Route path="/register" element={<Register/>} />

              <Route element={<PrivateRoute/>}>
                <Route path="/" element={<Dashboard/>} />
                <Route path="/alltasks" element={<TaskList/>} />
              </Route>
            </Routes>
          </div>
        </BrowserRouter>

        <ToastContainer />
      </>
   );
}
export default App