import { useEffect, useState } from 'react'
import { 
  Navigate, 
  Route, 
  Routes,
  Link as RouterLink,
  useLocation
} from 'react-router-dom'
import { 
  BottomNavigation, 
  BottomNavigationAction, 
  Paper 
} from '@mui/material'
import { 
  FitnessCenter,
  Person, 
  SvgIconComponent
} from '@mui/icons-material'

import { useAuth } from '../core/providers/auth'
import Home from './home'
import Workout from './workout'
import Account from '../core/views/account'
import NotAuthRoutes from '../core/components/app/not-auth-routes'
import { isReturnStatement } from 'typescript'

const routes: { 
  path: string 
  label: string
  icon: SvgIconComponent
  element: JSX.Element
}[] = [
  { path: '/', label: 'Pass', icon: FitnessCenter, element: <Home /> },
  { path: '/account', label: 'Konto', icon: Person, element: <Account /> },
]

export default function App() {
  const { error, user } = useAuth()
  const [nav, setNav] = useState(0)
  const { pathname } = useLocation()

  useEffect(() => {
    setNav(routes.findIndex(({ path }) => path === pathname) ?? -1)
  // eslint-disable-next-line
  }, [pathname])

  if (error) 
    return <>{error}</>
  
  if (!user)
    return <NotAuthRoutes />

  return <>
    <Routes>
      {routes.map(({ path, element }, key) => 
        <Route key={key} path={path} element={element} />
      )}
      <Route path="/workout" element={<Workout />} />
      <Route path="/workout/:id" element={<Workout />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>

    <Paper sx={{ position: 'fixed', bottom: 0, left: 0, right: 0 }} elevation={3}>
      <BottomNavigation 
        showLabels
        value={nav}
        onChange={(_, val) => {
          setNav(val)

        }}
      >
        {routes.map(({ path, label, icon: Icon }, key) => 
          <BottomNavigationAction 
            key={key}
            label={label} 
            icon={<Icon />} 
            component={RouterLink} 
            to={path}
          />
        )}
      </BottomNavigation>
    </Paper>
  </>
}
