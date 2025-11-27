import React, { useState, useMemo } from 'react'
import { classData } from '../data/classData'
import type { Student } from '../types/student'
import { DashboardHeader } from './dashboard-header'
import { DashboardControls } from './dashboard-controls'
import { DataTable, type Column } from './data-table'

const columns: Column<Student>[] = [
  {
    header: 'Student Name',
    accessor: 'name',
    className: 'font-medium text-gray-900',
  },
  {
    header: 'Subject',
    accessor: (student) => (
      <span className='px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800'>
        {student.subject}
      </span>
    ),
  },
  { header: 'Score', accessor: 'score' },
  { header: 'Submission Date', accessor: 'submissionDate' },
]

export const Dashboard: React.FC = () => {
  const [selectedSubject, setSelectedSubject] = useState<string>('All')

  // Extract unique subjects for the filter dropdown
  const subjects = useMemo(() => {
    const allSubjects = classData.map((s) => s.subject)
    return ['All', ...Array.from(new Set(allSubjects))]
  }, [])

  // Filter data based on selection
  const filteredData = useMemo(() => {
    if (selectedSubject === 'All') return classData
    return classData.filter((student) => student.subject === selectedSubject)
  }, [selectedSubject])

  // Calculate average score
  const averageScore = useMemo(() => {
    if (filteredData.length === 0) return 0
    const total = filteredData.reduce((sum, student) => sum + student.score, 0)
    return (total / filteredData.length).toFixed(1)
  }, [filteredData])

  return (
    <div className='p-6 bg-gray-50 min-h-screen font-sans'>
      <div className='max-w-4xl mx-auto bg-white rounded-lg shadow-md overflow-hidden'>
        <DashboardHeader averageScore={averageScore.toString()} />

        <DashboardControls
          subjects={subjects}
          selectedSubject={selectedSubject}
          onSubjectChange={setSelectedSubject}
        />

        <DataTable
          data={filteredData}
          columns={columns}
          rowKey='id'
          emptyMessage='No results found for this subject.'
        />
      </div>
    </div>
  )
}
