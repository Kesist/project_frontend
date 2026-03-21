'use client'

import { DatePicker } from '@mui/x-date-pickers'
import { LocalizationProvider } from '@mui/x-date-pickers'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { Dayjs } from 'dayjs'

interface DateReserveProps {
  onDateChange?: (date: Dayjs | null) => void
}

export default function DateReserve({ onDateChange }: DateReserveProps) {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DatePicker onChange={onDateChange} />
    </LocalizationProvider>
  )
}
