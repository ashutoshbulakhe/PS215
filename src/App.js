import logo from './logo.svg';
import './App.css';
import { Navbar } from './navbarpage';
import { Route, Routes } from 'react-router-dom'
import Home from './homepage';
import About from './aboutpage';
import Cources from './courcespage';
import Placement from './placementpage';
import Nomatchp from './Nomatchpage';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='about' element={<About />}></Route>
        <Route path='Cources' element={<Cources />}></Route>
        <Route path='placement' element={<Placement />}></Route>
        <Route path='*' element={<Nomatchp/>}></Route>
      </Routes>
    </div>
  );
}

export default App;

