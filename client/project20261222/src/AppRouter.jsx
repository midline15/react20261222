import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Menu from './Menu';
import App4 from './day2/App04';
import App from './day2/App07';
import EmpList from './day2/EmpList';
import EmpView from './day2/EmpView';
import EmpAdd from './day2/EmpAdd';

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Menu />} />
        <Route path="/useEffect1" element={<App4 />} />
        <Route path="/input" element={<App />} />
        <Route path="/emp/list" element={<EmpList />} />
        <Route path="/emp/add" element={<EmpAdd />} />
        <Route path="/emp/edit/:empNo" element={<EmpAdd />} />
        <Route path="/emp/view/:empNo" element={<EmpView />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;