import { Add } from "@mui/icons-material";
import { Box, Fab } from "@mui/material";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../core/providers/auth";

export default function HomeAdd() {
  const { admin } = useAuth()
  const navigate = useNavigate()

  return admin ? (
    <Box sx={{
      position: 'fixed',
      bottom: 28,
      left: 'calc(50% - 28px)',
      zIndex: 100
    }}>
      <Fab color="primary" aria-label="add" onClick={() => navigate('/workout')}>
        <Add />
      </Fab>
    </Box>
  ) : null
}
