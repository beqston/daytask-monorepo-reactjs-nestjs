import CompleteTask from '../components/home/complete-task'
import Navbar from '../components/ui/navbar'
import PendingTasksContainer from '../components/home/pending-tasks-container'
import PagesWrapper from '../components/ui/pages-wrapper'
import HomeHead from '../components/home/home-head'
import InputContainer from '../components/home/input-container'
import CompleteTaskHead from '../components/home/complete-task-head'
import CompleteTasksWrapper from '../components/home/complete-tasks-wrapper'
import OngoingProjectsHead from '../components/home/ongoing-projects-head'
import PendingTasksWrapper from '../components/home/pending-tasks-wrapper'
import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import SearchContainer from '../components/home/search-container'
import type { Task } from '../types/task'
import api from '../api/api'

const SEARCH_KEYS = ['title', 'details', 'dateFrom', 'toDate'] as const
type SearchKey = (typeof SEARCH_KEYS)[number]

export default function Home() {
  const [searchParams] = useSearchParams()
  const serializedParams = searchParams.toString()

  const searchQuery = useMemo(() => {
    const params: Partial<Record<SearchKey, string>> = {}
    for (const key of SEARCH_KEYS) {
      const value = searchParams.get(key)?.trim()
      if (value) {
        params[key] = value
      }
    }
    return params
  }, [serializedParams, searchParams])

  const hasSearch = Object.keys(searchQuery).length > 0;

  const [isSearch, setIsSearch] = useState(false)
  const [searchedTasks, setSearchedTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!hasSearch) {
      setIsSearch(false);
      setSearchedTasks([]);
      return;
    }

    let cancelled = false;
    setIsSearch(true);
    setLoading(true);

    api
      .get<Task[]>('/tasks/search-tasks', { params: searchQuery })
      .then(({ data }) => {
        if (!cancelled) {
          setSearchedTasks(data)
        }
      })
      .catch((error) => {
        console.error('Failed to restore search results:', error)
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false)
        }
      })

    return () => {
      cancelled = true
    }
  }, [hasSearch, searchQuery])

  return (
    <PagesWrapper>
      <HomeHead />

      <InputContainer
        setSearchedTasks={setSearchedTasks}
        isSearch={isSearch}
        setIsSearch={setIsSearch}
      />

      {!isSearch ? (
        <>
          <CompleteTaskHead />
          <CompleteTasksWrapper>
            <CompleteTask />
          </CompleteTasksWrapper>

          <PendingTasksWrapper>
            <OngoingProjectsHead />
            <PendingTasksContainer />
          </PendingTasksWrapper>
        </>
      ) : (
        <SearchContainer loading={loading} searchedTasks={searchedTasks} />
      )}

      <Navbar />
    </PagesWrapper>
  )
}