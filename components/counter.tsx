"use client"

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Plus, Minus } from 'lucide-react'

interface CounterProps {
  onAddToList?: (value: number) => void
}

export default function Counter({ onAddToList }: CounterProps = {}) {
  const [count, setCount] = useState(0)
  const [list, setList] = useState<number[]>([])
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc')

  // Load from localStorage on component mount
  useEffect(() => {
    const savedList = localStorage.getItem('counterList')
    if (savedList) {
      setList(JSON.parse(savedList))
    }
  }, [])

  // Save to localStorage whenever list changes
  useEffect(() => {
    localStorage.setItem('counterList', JSON.stringify(list))
  }, [list])

  const increment = () => {
    setCount(prev => prev + 1)
  }

  const decrement = () => {
    setCount(prev => Math.max(0, prev - 1))
  }

  const addToList = () => {
    if (count > 0) {
      // Prevent duplicates (optional requirement)
      if (!list.includes(count)) {
        setList(prev => [...prev, count])
      }
      setCount(0) // Reset counter after adding
    }
  }

  const sortList = () => {
    const newOrder = sortOrder === 'asc' ? 'desc' : 'asc'
    setSortOrder(newOrder)
    
    setList(prev => {
      const sorted = [...prev].sort((a, b) => {
        return newOrder === 'asc' ? a - b : b - a
      })
      return sorted
    })
  }

  const resetList = () => {
    setList([])
    localStorage.removeItem('counterList')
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
    <div className="space-y-6">
      {/* Counter Section */}
      <Card>
        <CardHeader>
          <CardTitle className="text-center">Counter</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center">
            <div className="text-6xl font-bold text-blue-600 mb-4">
              {count}
            </div>
            <div className="flex justify-center gap-4 mb-4">
              <Button
                onClick={decrement}
                variant="outline"
                size="lg"
                className="w-16 h-16"
                disabled={count === 0}
              >
                <Minus className="w-6 h-6" />
              </Button>
              <Button
                onClick={increment}
                variant="outline"
                size="lg"
                className="w-16 h-16"
              >
                <Plus className="w-6 h-6" />
              </Button>
            </div>
            <Button
              onClick={addToList}
              disabled={count === 0}
              className="w-full"
              size="lg"
            >
              Add to List
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* List Section */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Numbers List ({list.length} items)</CardTitle>
          <div className="flex gap-2">
            <Button
              onClick={sortList}
              variant="outline"
              disabled={list.length === 0}
            >
              Sort {sortOrder === 'asc' ? '↓' : '↑'}
            </Button>
            <Button
              onClick={resetList}
              variant="destructive"
              disabled={list.length === 0}
            >
              Reset
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {list.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              No numbers added yet. Add some numbers using the counter above!
            </p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
              {list.map((number, index) => (
                <div
                  key={`${number}-${index}`}
                  className={`
                    p-3 rounded-lg text-center font-semibold border-2 transition-all
                    ${number === highest && number === lowest 
                      ? 'bg-purple-100 border-purple-300 text-purple-800' 
                      : number === highest 
                      ? 'bg-green-100 border-green-300 text-green-800'
                      : number === lowest
                      ? 'bg-red-100 border-red-300 text-red-800'
                      : 'bg-gray-100 border-gray-300 text-gray-800'
                    }
                  `}
                >
                  {number}
                  {number === highest && list.length > 1 && (
                    <div className="text-xs mt-1">Highest</div>
                  )}
                  {number === lowest && list.length > 1 && (
                    <div className="text-xs mt-1">Lowest</div>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Statistics */}
      {list.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-semibold">Total Numbers:</span> {list.length}
              </div>
              <div>
                <span className="font-semibold">Sum:</span> {list.reduce((a, b) => a + b, 0)}
              </div>
              <div>
                <span className="font-semibold">Highest:</span> {highest}
              </div>
              <div>
                <span className="font-semibold">Lowest:</span> {lowest}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
