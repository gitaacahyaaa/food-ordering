import React from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'framer-motion'
import App from './App'
import { Provider } from './store'
import './index.css'
createRoot(document.getElementById('root')!).render(
  <React.StrictMode><MotionConfig reducedMotion="user"><Provider><App /></Provider></MotionConfig></React.StrictMode>
)
