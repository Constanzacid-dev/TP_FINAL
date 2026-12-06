import React from 'react'
import { Route, Routes } from 'react-router'
import HomeScreen from './Screens/HomeScreen'
import LoginScreen from './Screens/LoginScreen'
import RegisterScreen from './Screens/RegisterScreen'
import NotFoundScreen from './Screens/NotFoundScreen'
import ContactDetailScreen from './Screens/ContactDetailScreen'
import ContactProfileScreen from './Screens/ContactProfileScreen'
import ProfileScreen from './Screens/ProfileScreen'
import { ContactDetailContextProvider } from './Context/ContactDetailContext'
import { PublicOnly, RequireAuth } from './Components/RouteGuards/RouteGuards'

export default function App() {
  return (
    <Routes>
      <Route element={<PublicOnly />}>
        <Route path='/login' element={<LoginScreen />} />
        <Route path='/register' element={<RegisterScreen />} />
      </Route>

      <Route element={<RequireAuth />}>
        <Route path='/' element={<HomeScreen />} />
        <Route path='/home' element={<HomeScreen />} />
        <Route path='/profile' element={<ProfileScreen />} />

        <Route element={<ContactDetailContextProvider />}>
          <Route path='/contact/:contact_id' element={<ContactDetailScreen />} />
          <Route path='/contact/:contact_id/profile' element={<ContactProfileScreen />} />
        </Route>
      </Route>

      <Route path='/*' element={<NotFoundScreen />} />
    </Routes>
  )
}
