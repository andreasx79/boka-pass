import { CheckBox, CheckBoxOutlineBlank, CheckBoxOutlined, Favorite } from "@mui/icons-material"
import {
  Button,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  IconButton,
  Typography
} from "@mui/material"
import { Timestamp } from "firebase/firestore"
import { useState } from "react"
import useTimestamp from "../hooks/timestamp"
import { Workout } from "../models/workout"

export default function WorkoutCard({ workout: { title, createdAt, body } }: { workout: Workout }) {
  const [check, setCheck] = useState(false)
  const d = useTimestamp(createdAt)

  const handleCheck = () => {

  }

  return (
    <Card>
      <CardHeader
        title={title}
        subheader={`${d.day.name} den ${d.day.number} ${d.month.name} ${d.year.long}`}
        action={
          <IconButton
            aria-label="add to favorites"
            color={check ? 'primary' : 'default'}
            onClick={() => setCheck(!check)}
          >
            {check
              ? <CheckBox />
              : <CheckBoxOutlineBlank />
            }
          </IconButton>
        }
      />
      <CardContent sx={{ paddingY: 0 }}>
        <Typography variant="body2">
          {body}
        </Typography>
      </CardContent>
      <CardActions sx={{ justifyContent: 'end' }}>
        <Button>Learn More</Button>
      </CardActions>
    </Card>
  )
}
