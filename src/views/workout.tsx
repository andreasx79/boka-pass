import { ChangeEvent, FocusEvent, useState } from 'react'
import { Link as RouterLink, useParams } from 'react-router-dom'
import { 
  Box, 
  Container,
  FormControl,
  IconButton,
  InputLabel,
  OutlinedInput
} from '@mui/material'

import { ArrowBack, Clear } from '@mui/icons-material'

interface FormData {
  inputs: {
    label: string
    type: string
    value: string
    blur: boolean
    valid: boolean
    validators: any[]
  }[]
}

function getTodaysDate() {
  const date = new Date()
  const y = date.getFullYear()
  const m = date.getMonth() < 10 
    ? `0${date.getMonth() + 1}` 
    : date.getMonth() + 1
  const d = date.getDate() < 10
    ? `0${date.getDate()}`
    : date.getDate()
  return `${y}-${m}-${d}`
}

const initialFormState: FormData = {
  inputs: [
    {
      label: 'Rubrik',
      type: 'text',
      value: '',
      blur: false,
      valid: true,
      validators: []
    },
    {
      label: 'När?',
      type: 'date',
      value: getTodaysDate(),
      blur: false,
      valid: true,
      validators: []
    },
  ]
}

export default function Workout() {
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState<FormData>(initialFormState)
  const { id } = useParams()

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    setForm({
      ...form,
      inputs: form.inputs.map((input, index) => 
        index === +e.target.id  ? {
          ...input,
          value: e.target.value
        } : input)
    })
  }

  const handleBlur = (e: FocusEvent<HTMLInputElement | HTMLTextAreaElement, Element>) => {
    setForm({
      ...form,
      inputs: form.inputs.map((input, index) => 
        index === +e.target.id ? {
          ...input,
          blur: true
        } : input)
    })
  }

  const handleClear = () => setForm(initialFormState)

  return (
    <Container maxWidth="xs" sx={{ position: 'relative' }}>
      <Box mt={1} ml={-1}>
        <IconButton 
          component={RouterLink} 
          to="/"
          aria-label="back" 
          size="large"
        >
          <ArrowBack />
        </IconButton>
      </Box>

      <Box mr={1} sx={{
        position: 'absolute',
        top: 0,
        right: 0
      }}>
        <IconButton
          onClick={handleClear}
          aria-label="clear" 
          size="large"
        >
          <Clear color="error" />
        </IconButton>
      </Box>

      <Box mt={2}>
          <FormControl fullWidth variant="outlined">
            <InputLabel 
              htmlFor="title" 
              error={false}
            >
              Rubrik
            </InputLabel>

            <OutlinedInput
              id="title"
              label="Rubrik"
              value=""
              onChange={handleChange}
              disabled={loading}
              error={false}
            />
          </FormControl>
        </Box>

      {form.inputs.map((input, index) => (
        <Box key={index} mt={2}>
          <FormControl fullWidth variant="outlined">
            <InputLabel 
              htmlFor={`${index}`} 
              error={!input.valid && input.blur}
            >
              {input.label}
            </InputLabel>

            <OutlinedInput
              id={`${index}`}
              type={input.type}
              label={input.label}
              value={input.value}
              onChange={handleChange}
              disabled={loading}
              error={!input.valid && input.blur}
            />
          </FormControl>
        </Box>
      ))}
    </Container>
  )
}
