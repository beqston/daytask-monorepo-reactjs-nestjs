import type { QuerySearch } from "@daytask/types";
import { useEffect, useState } from "react"
import api from "../../api/api";
import type { Task } from "../../types/task";
import { useSearchParams } from "react-router-dom";

interface FilterWrapperProps{
    showFilter:boolean;
    setShowFilter: React.Dispatch<React.SetStateAction<boolean>>;
    filterRef: React.RefObject<HTMLDivElement | null>;
    isSearch:boolean;
    setIsSearch:React.Dispatch<React.SetStateAction<boolean>>;
    setSearchedTasks:React.Dispatch<React.SetStateAction<Task[]>>;
    setIsFilterSearch:React.Dispatch<React.SetStateAction<boolean>>;
}

export default function FilterWrapper({showFilter, setShowFilter, filterRef, isSearch, setIsSearch, setSearchedTasks, setIsFilterSearch}:FilterWrapperProps){
    const[query, setQuery] = useState<QuerySearch | null>(null);
    const[searchParams, setSearchParams] = useSearchParams();

    function updateParams(filters: {
        title?: string
        details?: string
        dateFrom?: string
        toDate?: string
    }) {
        const params: Record<string, string> = {}
        Object.entries(filters).forEach(([key, value]) => {
        const trimmed = value?.trim()
        if (trimmed) {
            params[key] = trimmed;
        }
        })
        setSearchParams(params)
    }

    // handle close when click filter conainer outside
    useEffect(()=>{
        function handleCloseFilter(e: PointerEvent){
            if(filterRef.current && !filterRef.current.contains(e.target as Node)){
                setShowFilter(prev=>!prev);
                console.log("click")
            }
        }
        window.addEventListener("pointerdown", handleCloseFilter);
        console.log(showFilter)
        return ()=>{
            window.removeEventListener("pointerdown", handleCloseFilter)
        }
    }, [showFilter]);

    function handleChange(e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>){
        setQuery(prev=>{
            const {value, name} = e.target;
            return {
                ...prev,
                [name]:value
            }
        })
    }

    async function handleSearchQuery(){
        try {
            const { data } = await api.get('/tasks/search-tasks');
            console.log(data);
            setSearchedTasks(data);
            setIsFilterSearch(true);
        } catch (error) {
            
        }
    }

    useEffect(()=>{
        console.log(query)
        
}, [query])

    return(
        <div className='bg-white p-2 flex flex-wrap gap-2 text-black fixed top-2 left-0 w-full lg:w-[70%] lg:translate-[21.5%] xl:translate-1/2 xl:w-1/2 min-h-30 z-10'>
            {/* title input */}
            <label htmlFor="title">
                <input onChange={handleChange} type="text" name="title" id="title" placeholder='title' className='border-2 border-r-primary-blue-100 placeholder:text-primary-grey-100'/>
            </label>

            {/* details input */}
            <label htmlFor="details">
                <input onChange={handleChange} type="text" name="details" id="details" placeholder='details' className='border-2 border-r-primary-blue-100 placeholder:text-primary-grey-100'/>
            </label>

            {/* full date input */}
            <div className='flex gap-2'>
                <label htmlFor="from-date">
                    <span className='p-2 font-bold'>From:</span>
                    <input onChange={handleChange} type="date" name="from-date" id="from-date"/>
                </label>
                <label htmlFor="to-date">
                    <span className='p-2 font-bold'>To:</span>
                    <input onChange={handleChange} type="date" name="to-date" id="to-date"/>
                </label>
            </div>

            <button onClick={handleSearchQuery} type='button' className='absolute bottom-1 right-1 border border-primary-white-400 bg-primary-black-200 px-4 py-2 rounded-xl'>Search</button>
            <button type="button" onClick={()=>setShowFilter(false)} className='text-2xl absolute right-1 top-1 p-2 font-bold'>X</button>
        </div>
    )
}