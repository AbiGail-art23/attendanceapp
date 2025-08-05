import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar'
import Home from './pages/home';
import AddStudent from './pages/AddStudent';
import StudentDetails from './components/StudentDetails';
import NotFound from './pages/Notfound';
import './index.css';


const App = () => {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <div className="content">
          <Routes>
           <Route path='/'element={<Home />}/>
           <Route path='/create'element={<AddStudent />}/>
           <Route path='/students/:id'element={<StudentDetails />}/>
            <Route path='*'element={<NotFound />}/>
          {/* <Switch>
            <Route exact path="/">
              <Home />
            </Route>
            <Route path="/add">
              <AddStudent />
            </Route>
            <Route path="/students/:id">
              <StudentDetails />
            </Route>
            <Route path="*">
              <NotFound />
            </Route>
          </Switch> */}
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;