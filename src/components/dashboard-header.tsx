import React from 'react'

interface DashboardHeaderProps {
  averageScore: string
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  averageScore,
}) => {
  return (
    <div className='p-6 border-b border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4'>
      <div>
        <h2 className='text-2xl font-bold text-gray-800'>Class Performance</h2>
        <p className='text-gray-500 text-sm mt-1'>
          Overview of student scores and submissions
        </p>
      </div>

      <div className='bg-blue-50 px-4 py-3 rounded-lg border border-blue-100 flex items-center gap-3'>
        <span className='text-blue-600 font-medium'>Class Average:</span>
        <span className='text-2xl font-bold text-blue-800'>
          {averageScore}%
        </span>
      </div>
    </div>
  )
}
