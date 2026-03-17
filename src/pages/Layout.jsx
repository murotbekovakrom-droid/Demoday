import {Sidebar} from '../components/Sidebar'
import { Outlet } from 'react-router-dom'
const Layout = () => {
  return (
    <div className='flex gap-20 items-start'>
      <Sidebar  />
      <Outlet />
    </div>
  )
}

export default Layout
