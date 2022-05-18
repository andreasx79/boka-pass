import { 
  createContext,
  Dispatch,
  ReactNode, 
  SetStateAction, 
  useContext,
  useEffect,
  useState
} from 'react'
import { 
  createTheme,
  CssBaseline, 
  ThemeProvider as TP 
} from '@mui/material'
import { Theme as ThemeType } from '@emotion/react'

import { useAuth } from './auth'

interface ThemeProviderProps {
  children: ReactNode; 
  theme?: ThemeType 
}

interface ThemeContext {
  mode: 'light' | 'dark'
  setMode: Dispatch<SetStateAction<"light" | "dark">>
}

const Theme = createContext({} as ThemeContext)

export default function ThemeProvider({ 
  children, 
  theme 
}: ThemeProviderProps) {
  const { user } = useAuth()
  const [mode, setMode] = useState<'light' | 'dark'>('light')

  const defaultTheme = {
    mode,
    transitions: {
      duration: {
        shortest: 150,
        shorter: 200,
        short: 250,
        standard: 300,
        complex: 375,
        enteringScreen: 225,
        leavingScreen: 195
      },
      easing: {
        easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
        easeOut: 'cubic-bezier(0.0, 0, 0.2, 1)',
        easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
        sharp: 'cubic-bezier(0.4, 0, 0.6, 1)'
      },
    },
  }
  
  theme = createTheme({
    palette: mode === 'light'
      ? {
        ...defaultTheme,
        background: {
          default: '#f6f6f6'
        }
      }
      : {
        ...defaultTheme,
        background: {
          default: '#333',
          paper: '#111'
        }
      }
  })

  useEffect(() => {
    if (user && user.theme) setMode(user.theme)
  // eslint-disable-next-line
  }, [user])

  return <Theme.Provider value={{
    mode,
    setMode
  }}>
    <TP theme={theme}>
      <CssBaseline />
      {children}
    </TP>
  </Theme.Provider>
}

export const useTheme = () => useContext(Theme)