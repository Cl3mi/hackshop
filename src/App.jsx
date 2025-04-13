
import { Cart } from './pages/Cart/index.jsx';
// import { DetailPage } from './pages/DetailPage/index.tsx';
import { Home } from './pages/Home/index.jsx';
import { Checkout } from './pages/Checkout/index.jsx';
import { LogIn } from './pages/LogIn.jsx';
// import { LogIn } from './pages/LogIn/index.tsx'
// import { Burgermenu } from './components/Burgermenu'
// import { ChatWindow } from './components/Chat/index.tsx'
import { Routes, Route } from 'react-router-dom';
// import { Products } from './pages/Products/index.tsx';

const App = () => {
  // if ((localStorage.getItem('token') === null || localStorage.getItem('token') === undefined) && window.location.pathname !== '/login') {
  //   return (
  //     window.location.href = '/login'
  //   );
  // }

  return (
    <Routes>login
      <Route path='/' element={<Home />} />
      {/* <Route path='/detail' element={<DetailPage />} /> */}
      {/* <Route path='/login' element={<LogIn/>} /> */}
      <Route path='/cart' element={<Cart />} />
      <Route path='/checkout' element={<Checkout />} />
      <Route path='/login' element={<LogIn />} />
      {/* <Route path='/products' element={<Products/>} /> */}
      {/* <Route path='/chats' element={<ChatWindow/>} /> */}
    </Routes>
  );
}

export default App;
