import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Menu from './Menu';
import App4 from './day2/App04';
import App from './day2/App07';
import EmpList from './day2/EmpList';
import EmpView from './day2/EmpView';
import EmpAdd from './day2/EmpAdd';
import CustomHook1 from './day3/CustomHook1';
import CustomHook2 from './day3/CustomHook2';
import CustomHook3 from './day3/CustomHook3';
import Login from './day3/Login';
import Join from './day3/Join';
import Context1 from './day3/Context1';
import Context2 from './day3/Context2';
import Context3 from './day3/Context3';
import List from './stu/List';
import View from './stu/View';
import UserList from './user/List';
import UserView from './user/View';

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
        <Route path="/custom-hook1" element={<CustomHook1 />} />
        <Route path="/custom-hook2" element={<CustomHook2 />} />
        <Route path="/custom-hook3" element={<CustomHook3 />} />
        <Route path="/login" element={<Login />} />
        <Route path="/join" element={<Join />} />
        <Route path="/context1" element={<Context1 />} />
        <Route path="/context2" element={<Context2 />} />
        <Route path="/context3" element={<Context3 />} />
        <Route path="/stu/list" element={<List />} />
        <Route path="/stu/view/:stuNo" element={<View />} />
        <Route path="/user/list" element={<UserList />} />
        <Route path="/user/view/:userId" element={<UserView />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;