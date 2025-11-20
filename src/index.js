import React, { Children } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';
import 'bootstrap/dist/css/bootstrap.min.css';
// import App from './App';
// import App1 from './App1';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './Component/Home';
import About from './Component/About';
import Login from './Component/Login';
import Reg from './Component/Reg';
import Contactus from './Component/Contactus';
import Nav from './Component/Nav';
import Productd from './Productd';
import About2 from './Component/About2';
import Error from './Component/Error';
import ThemeProvider from './Context/ThemeContext';



// const Home = React.lazy(import('./Component/Home'));
// const Reg = React.lazy(import('./Component/Reg'));



const router = createBrowserRouter([

     {
     index:"/",
     element:<Nav/>,
     children:[
         {index:true,element:<Home/>   },
            { path:'/home', element:<Home/>   },
            { path:'/about',element:<About/>  },
            {path:'/contact', element:<Contactus/>},
            {path:'/login',element:<Login/> },
            {path:'/register',element:<Reg/>},
            {path:"/product/:pid",element:<Productd/>},
            {path:"*",element:<Home/>},
            { path:'/about2',element:<About2/>  }
     ] ,
  //  errorElement:<Error />
     

    },

    
]
);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ThemeProvider >
<RouterProvider router = {router}/>
</ThemeProvider>
);


reportWebVitals();