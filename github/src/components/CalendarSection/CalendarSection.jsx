import { useState } from 'react'
import Calendar from 'react-calendar'
import 'react-calendar/dist/Calendar.css'
import { FiCalendar } from 'react-icons/fi'

/**
 * CalendarSection Component
 * Componente do calendário escolar
 */
function CalendarSection() {
  const [date, setDate] = useState(new Date())

  return (
    <div className="calendar-section">
      <h2>
        <FiCalendar />
        Calendário Escolar
      </h2>
      <Calendar 
        onChange={setDate}
        value={date}
        locale="pt-BR"
      />
    </div>
  )
}

export default CalendarSection
