import React from 'react'
import Layout from './pages/Layout'
import { Route, Routes } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import AddContact from './pages/AddContact'
import Inbox from './pages/Inbox'
import { useTranslation } from 'react-i18next'
import i18next, { changeLanguage } from 'i18next'
const App = () => {
  const {t, i18n} = useTranslation()
  const translation = (a) =>{
    i18n.changeLanguage(a)
  }
  return (
    <div>
      
      <Routes>
        <Route path='/' element={<Layout />} >
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/addcontact' element={<AddContact/>} />
        <Route path='/inbox/:id' element={<Inbox/>} />
        </Route>
      </Routes>
    </div>
  )
}

export default App