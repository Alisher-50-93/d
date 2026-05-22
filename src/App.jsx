import { BrowserRouter, Routes, Route } from "react-router-dom";
import Students from './components/Students';
// import StudentDetails from './components/StudentDetails';
import SingleRoute from "./components/pages/SingleRoute";

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Students />} />
          <Route path="/students/:id" element={<SingleRoute />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
