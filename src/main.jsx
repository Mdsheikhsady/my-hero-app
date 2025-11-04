import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Route, RouterProvider, Routes} from 'react-router'
import router from './Routes.jsx'



createRoot(document.getElementById('root')).render(

  <StrictMode>
    {/* declarative mode */}
    {/* <BrowserRouter>
        <Routes>
          <Route path='/secret' element={<App/>}></Route>
        </Routes>
    </BrowserRouter> */}
    {/* Data mode */}
    <RouterProvider router={router}/>
  </StrictMode>,
)
