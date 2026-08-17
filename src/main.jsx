
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { MyShop, MyShopCotextProvider } from './Context/Mywebsite.jsx'

createRoot(document.getElementById('root')).render(
  
    <MyShopCotextProvider>
      <App />
    </MyShopCotextProvider>
  
)
