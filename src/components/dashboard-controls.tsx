import React from 'react'

interface DashboardControlsProps {
  subjects: string[]
  selectedSubject: string
  onSubjectChange: (subject: string) => void
}

export const DashboardControls: React.FC<DashboardControlsProps> = ({
  subjects,
  selectedSubject,
  onSubjectChange,
}) => {
  return (
    <div className='p-4 bg-gray-50 border-b border-gray-200'>
      <label
        htmlFor='subject-filter'
        className='block text-sm font-medium text-gray-700 mb-1'
      >
        Filter by Subject
      </label>
      <div className='relative w-full md:w-64'>
        <select
          id='subject-filter'
          value={selectedSubject}
          onChange={(e) => onSubjectChange(e.target.value)}
          className='appearance-none block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md border bg-white'
        >
          {subjects.map((subject) => (
            <option key={subject} value={subject}>
              {subject}
            </option>
          ))}
        </select>
        <div className='pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500'>
          <svg
            className='h-4 w-4'
            fill='none'
            stroke='currentColor'
            viewBox='0 0 24 24'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth='2'
              d='M19 9l-7 7-7-7'
            />
          </svg>
        </div>
      </div>
    </div>
  )
}
