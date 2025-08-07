"use client"

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

interface ListViewProps {
  numbers?: number[]
  onSort?: (order: 'asc' | 'desc') => void
  onReset?: () => void
}

export default function ListView({ numbers = [], onSort, onReset }: ListViewProps) {
  const [list, setList] = useState<number[]>(numbers)
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc')

  useEffect(() => {
    setList(numbers)
  }, [numbers])

  const handleSort = () => {
    const newOrder = sortOrder === 'asc' ? 'desc' : 'asc'
    setSortOrder(newOrder)
    
    const sorted = [...list].sort((a, b) => {
      return newOrder === 'asc' ? a - b : b - a
    })
    
    setList(sorted)
    onSort?.(newOrder)
  }

  const handleReset = () => {
    setList([])
    onReset?.()
  }

  const getHighestLowest = () => {
    if (list.length === 0) return { highest: null, lowest: null }
    return {
      highest: Math.max(...list),
      lowest: Math.min(...list)
    }
  }

  const { highest, lowest } = getHighestLowest()

  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>List View</CardTitle>
        <div className="flex gap-2">
          <Button
            onClick={handleSort}
            variant="outline"
            disabled={list.length === 0}
            size="sm"
          >
            Sort {sortOrder === 'asc' ? 'Descending' : 'Ascending'}
          </Button>
          <Button
            onClick={handleReset}
            variant="destructive"
            disabled={list.length === 0}
            size="sm"
          >
            Clear List
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {list.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p>No items in the list</p>
            <p className="text-sm mt-2">Use the counter above to add numbers</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="text-sm text-gray-600 mb-4">
              Showing {list.length} numbers (sorted {sortOrder === 'asc' ? 'ascending' : 'descending'})
            </div>
            
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2">
              {list.map((number, index) => (
                <div
                  key={`${number}-${index}`}
                  className={`
                    p-2 rounded-md text-center font-medium border transition-all
                    ${number === highest && number === lowest 
                      ? 'bg-purple-50 border-purple-200 text-purple-700' 
                      : number === highest 
                      ? 'bg-green-50 border-green-200 text-green-700'
                      : number === lowest
                      ? 'bg-red-50 border-red-200 text-red-700'
                      : 'bg-gray-50 border-gray-200 text-gray-700'
                    }
                  `}
                >
                  <div className="text-lg">{number}</div>
                  {list.length > 1 && (
                    <div className="text-xs mt-1">
                      {number === highest && 'MAX'}
                      {number === lowest && 'MIN'}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Summary Statistics */}
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <h4 className="font-semibold mb-2">Summary</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">Count:</span>
                  <span className="ml-2 font-medium">{list.length}</span>
                </div>
                <div>
                  <span className="text-gray-600">Sum:</span>
                  <span className="ml-2 font-medium">{list.reduce((a, b) => a + b, 0)}</span>
                </div>
                <div>
                  <span className="text-gray-600">Max:</span>
                  <span className="ml-2 font-medium text-green-600">{highest}</span>
                </div>
                <div>
                  <span className="text-gray-600">Min:</span>
                  <span className="ml-2 font-medium text-red-600">{lowest}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
