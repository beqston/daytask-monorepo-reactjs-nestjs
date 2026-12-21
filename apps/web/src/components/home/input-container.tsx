import { useEffect, useRef, useState } from 'react'
import search from '/images/home/search.png'
import setting from '/images/home/setting.png'
import FilterWrapper from './filter'
import { useNavigate, useSearchParams } from 'react-router-dom'
import type { Task } from '../../types/task'

export interface InputContainerProps {
  isSearch: boolean
  setIsSearch: React.Dispatch<React.SetStateAction<boolean>>
  setSearchedTasks: React.Dispatch<React.SetStateAction<Task[] | []>>
}

export default function InputContainer({
  isSearch,
  setIsSearch,
  setSearchedTasks,
}: InputContainerProps) {
  const [searchParams] = useSearchParams()
  const urlTitle = searchParams.get('title') ?? ''

  const [showFilter, setShowFilter] = useState(false)
  const filterRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const [title, setTitle] = useState(urlTitle)
  const [isFilterSearch, setIsFilterSearch] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    setTitle(urlTitle)
  }, [urlTitle])

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setTitle(e.target.value)
  }

  function runSearch() {
    const trimmed = title.trim()
    if (!trimmed) return

    navigate(`/home?title=${encodeURIComponent(trimmed)}`);
  }

  function handleSearchClick() {
    runSearch()
  }

  function searchWithKeyboard(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      runSearch()
    }
  }

  useEffect(() => {
    const isEmpty = title.trim() === ''
    const isInputFocused = isFocused || document.activeElement === inputRef.current

    if (isEmpty && !isInputFocused && isSearch && !isFilterSearch) {
      setIsSearch(false)
      setSearchedTasks([])
      if (urlTitle) {
        navigate('/home', { replace: true })
      }
    }
  }, [
    title,
    urlTitle,
    isFocused,
    isSearch,
    isFilterSearch,
    setIsSearch,
    setSearchedTasks,
    navigate,
  ])

  return (
    <div ref={filterRef} className="grid grid-cols-[1fr_58px] gap-2 mt-8">
      <div className="h-14.5 relative">
        <img
          onClick={handleSearchClick}
          className="absolute left-4 top-4 cursor-pointer"
          src={search}
          alt="search"
          width={24}
          height={24}
        />
        <input
          ref={inputRef}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onKeyDownCapture={searchWithKeyboard}
          onChange={handleChange}
          value={title}
          className="bg-light-blue-100 text-white w-full h-full pl-14"
          type="text"
          name="search"
          id="search"
          placeholder="Search tasks"
        />
      </div>

      <div
        onPointerDown={() => setShowFilter((prev) => !prev)}
        className="w-14.5 h-14.5 bg-primary-yellow-100 flex justify-center items-center cursor-pointer"
      >
        <img width={24} height={24} src={setting} alt="filter" />
      </div>

      {showFilter && (
        <FilterWrapper
          showFilter={showFilter}
          setShowFilter={setShowFilter}
          filterRef={filterRef}
          isSearch={isSearch}
          setIsSearch={setIsSearch}
          setSearchedTasks={setSearchedTasks}
          setIsFilterSearch={setIsFilterSearch}
        />
      )}
    </div>
  )
}