import type { QuerySearch } from '@daytask/types'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'

const FILTER_KEYS = ['title', 'details', 'dateFrom', 'toDate'] as const

interface FilterWrapperProps {
  showFilter: boolean
  setShowFilter: React.Dispatch<React.SetStateAction<boolean>>
  filterRef: React.RefObject<HTMLDivElement | null>
  setIsFilterSearch: React.Dispatch<React.SetStateAction<boolean>>
}

export default function FilterWrapper({
  showFilter,
  setShowFilter,
  filterRef,
  setIsFilterSearch,
}: FilterWrapperProps) {
  const [searchParams, setSearchParams] = useSearchParams()

  const [query, setQuery] = useState<QuerySearch>(() => ({
    title: searchParams.get('title') ?? '',
    details: searchParams.get('details') ?? '',
    dateFrom: searchParams.get('dateFrom') ?? '',
    toDate: searchParams.get('toDate') ?? '',
  }))

  // Outside click-ზე ფილტრის დახურვა
  useEffect(() => {
    function handleCloseFilter(e: PointerEvent) {
      if (filterRef.current && !filterRef.current.contains(e.target as Node)) {
        setShowFilter(false)
      }
    }

    window.addEventListener('pointerdown', handleCloseFilter)
    return () => {
      window.removeEventListener('pointerdown', handleCloseFilter)
    }
  }, [filterRef, setShowFilter])

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target
    setQuery((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  function handleSearchQuery() {
    const next = new URLSearchParams(searchParams);
    console.log("pa:", next)

    for (const key of FILTER_KEYS) {
      const trimmed = query[key]?.trim()
      if (trimmed) {
        next.set(key, trimmed)
      } else {
        next.delete(key)
      }
    }

    setIsFilterSearch(true)
    setSearchParams(next)
    setShowFilter(false)
  }

  function handleClearFilters() {
    const next = new URLSearchParams(searchParams)
    for (const key of FILTER_KEYS) {
      next.delete(key)
    }

    setQuery({ title: '', details: '', dateFrom: '', toDate: '' })
    setIsFilterSearch(false)
    setSearchParams(next)
    setShowFilter(false)
  }

  if (!showFilter) return null

  return (
    <div className="bg-white p-2 flex flex-wrap gap-2 text-black fixed top-2 left-0 w-full lg:w-[70%] lg:translate-[21.5%] xl:translate-1/2 xl:w-1/2 min-h-30 z-10">
      <label htmlFor="title">
        <input
          onChange={handleChange}
          value={query.title ?? ''}
          type="text"
          name="title"
          id="title"
          placeholder="title"
          className="border-2 border-r-primary-blue-100 placeholder:text-primary-grey-100"
        />
      </label>

      <label htmlFor="details">
        <input
          onChange={handleChange}
          value={query.details ?? ''}
          type="text"
          name="details"
          id="details"
          placeholder="details"
          className="border-2 border-r-primary-blue-100 placeholder:text-primary-grey-100"
        />
      </label>

      <div className="flex gap-2">
        <label htmlFor="dateFrom">
          <span className="p-2 font-bold">From:</span>
          <input
            onChange={handleChange}
            value={query.dateFrom ?? ''}
            type="date"
            name="dateFrom"
            id="dateFrom"
          />
        </label>

        <label htmlFor="toDate">
          <span className="p-2 font-bold">To:</span>
          <input
            onChange={handleChange}
            value={query.toDate ?? ''}
            type="date"
            name="toDate"
            id="toDate"
          />
        </label>
      </div>

      <div className="flex gap-2 absolute bottom-1 right-1">
        <button
          onClick={handleClearFilters}
          type="button"
          className="border border-primary-white-400 px-3 py-2 rounded-xl"
        >
          Clear
        </button>
        <button
          onClick={handleSearchQuery}
          type="button"
          className="border border-primary-white-400 bg-primary-black-200 px-4 py-2 rounded-xl"
        >
          Search
        </button>
      </div>

      <button
        type="button"
        onClick={() => setShowFilter(false)}
        className="text-2xl absolute right-1 top-1 p-2 font-bold"
      >
        X
      </button>
    </div>
  )
}