import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AppProvider from './context/AppProvider.jsx'
import { Provider} from 'react-redux'
import { store } from './store/store.js';

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
  <StrictMode>
    <AppProvider >
      <App />
    </AppProvider>
  </StrictMode>
  </Provider>
)
