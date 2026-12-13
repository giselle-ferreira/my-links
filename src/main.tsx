import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { GlobalStyle } from './GlobalStyle/GlobalStyle'
import { LanguageProvider } from './i18n/LanguageContext'


ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>    
    <GlobalStyle />
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </React.StrictMode>
)
