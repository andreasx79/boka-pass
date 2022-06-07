import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import IconButton from '@mui/material/IconButton'
import { useScrollTrigger } from '@mui/material'
import { ArrowBack, Edit } from '@mui/icons-material'
import { Workout } from '../providers/workouts'
import { useNavigate } from 'react-router-dom'
import { Link as RouterLink } from 'react-router-dom'

type Props = {
    window?: () => Window
    workout: Workout
    path: string
  };

  export function SetWorkoutHeader(workout: Workout) {
    switch (workout.type) {
      case 'buildandburn':
        return 'Bygg och bränn'
      case 'bodypump':
        return 'Bodypump'
      case 'circletraining':
        return 'Cirkelträning'
      case 'gym':
        return 'Gym'
      case 'opengym':
        return 'Open Gym'
      case 'running':
        return 'Löpning'
      case 'spinning':
        return 'Spinning'
      default:
        return 'Cirkelträning'
    }
  }

export default function AppHeader({window, workout, path} : Props ) {
    const trigger = useScrollTrigger({
        disableHysteresis: true,
        threshold: 0,
        target: window ? window() : undefined,
      })

      const navigate = useNavigate();

  return (
    <AppBar elevation={trigger ? 7 : 0} color={"inherit"}>
    <Toolbar sx={{ margin: "0 auto"}}>
      <IconButton
        size="large"
        edge="start"
        color="inherit"
        aria-label="menu"
        sx={{ mr: 2 }}
        onClick={() => navigate(-1)}
      >
        <ArrowBack sx={{ fontSize: "1.8rem" }} />
      </IconButton>
      <Typography variant="h6" component="div" color="inherit" sx={{ flexGrow: 1, maxWidth: "20rem", minWidth: "17rem"}}>
        {trigger && SetWorkoutHeader(workout)}
      </Typography>
        <IconButton
          aria-label="edit"
          size="large"
          aria-controls="menu-appbar"
          aria-haspopup="true"
          color="inherit"
          component={RouterLink}
          style={{ marginRight: "-12px" }}
          to={path}
        >
          <Edit />
        </IconButton>
    </Toolbar>
  </AppBar>
  );
}