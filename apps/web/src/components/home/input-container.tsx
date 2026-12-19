import { useRef, useState } from 'react'
import search from '/images/home/search.png'
import setting from '/images/home/setting.png'
import FilterWrapper from './filter'
import type { Task } from '../../types/task';
import api from '../../api/api';


export interface InputContainerProps{
    isSearch:boolean;
    setIsSearch:React.Dispatch<React.SetStateAction<boolean>>,
    setSearchedTasks: React.Dispatch<React.SetStateAction<Task[] | []>>
}

export default function InputContainer({isSearch, setIsSearch, setSearchedTasks}:InputContainerProps){
    const [showFilter, setShowFilter] = useState(false);
    const filterRef = useRef<HTMLDivElement>(null);
    const [title, setTitle] = useState("");
    const lastTitle = useRef<string>("");

    function handleChange(e:React.ChangeEvent<HTMLInputElement, HTMLInputElement>){
        if(search){
            // setIsSearch(true)
        }else{
            // setIsSearch(false);
        }
        setTitle(e.target.value);
    };

    async function handleSearchClick(){
        if(title.trim() != "" && title.trim()!=lastTitle.current){
            setIsSearch(true);
            const response =  await api.get('/tasks/search-tasks', {
                params:{title}
            });
            console.log(response.data)
            lastTitle.current= title.trim();
        }
    }

    async function searchWithKeyboard(e: React.KeyboardEvent<HTMLInputElement>){
        if(e.key == "Enter" && title.trim()!="" && title.trim()!=lastTitle.current){
          const response =  await api.get(`/tasks/search-tasks?title=${title}`);
          lastTitle.current=title;
          console.log("response: ", response.data)  
        }
    }

    return(
        <div ref={filterRef} className='grid  grid-cols-[1fr_58px] gap-2 mt-8'>
            <div onClick={handleSearchClick} className='h-14.5 relative'>
                <img src={search} alt="search" width={24} height={24} className='absolute  left-4 top-4 cursor-pointer' />
                <input onKeyDownCapture={searchWithKeyboard} onChange={handleChange} value={title || ""} className='bg-light-blue-100 text-white w-full h-full pl-14' type="text" name="search" id="search"  placeholder='Seach tasks'/>
            </div>
            
            {/* filter container */}
            <div onPointerDown={()=>setShowFilter(prev=>!prev)} className='w-14.5 h-14.5 bg-primary-yellow-100 flex justify-center items-center cursor-pointer '>
                <img width={24} height={24} src={setting} alt='filter' />
            </div>

            {/* filter setings */}
            {
                showFilter && <FilterWrapper showFilter={showFilter} setShowFilter={setShowFilter} filterRef={filterRef} isSearch={isSearch} setIsSearch={setIsSearch} setSearchedTasks={setSearchedTasks}/>
            }
        </div>
    )
}