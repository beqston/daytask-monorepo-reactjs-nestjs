import { useEffect, useRef, useState } from 'react'
import search from '/images/home/search.png'
import setting from '/images/home/setting.png'
import FilterWrapper from './filter'


export interface InputContainerProps{
    isSearch:boolean;
    setIsSearch:React.Dispatch<React.SetStateAction<boolean>>,
}

export default function InputContainer({isSearch, setIsSearch}:InputContainerProps){
    const [showFilter, setShowFilter] = useState(false);
    const filterRef = useRef<HTMLDivElement>(null);
    const[searchValue, setSearchValue] = useState<string | null>(null);

    function handleChange(e:React.ChangeEvent<HTMLInputElement, HTMLInputElement>){
        if(search){
            setIsSearch(true)
        }else{
            setIsSearch(false);
        }
        setSearchValue(e.target.value);
    };

    useEffect(()=>{
        console.log("search:", searchValue)
    }, [searchValue])

    return(
        <div ref={filterRef} className='grid  grid-cols-[1fr_58px] gap-2 mt-8'>
            <div className='h-14.5 relative'>
                <img src={search} alt="search" width={24} height={24} className='absolute  left-4 top-4' />
                <input onChange={handleChange} value={searchValue || ""} className='bg-light-blue-100 text-white w-full h-full pl-14' type="text" name="search" id="search"  placeholder='Seach tasks'/>
            </div>
            
            {/* filter container */}
            <div onPointerDown={()=>setShowFilter(prev=>!prev)} className='w-14.5 h-14.5 bg-primary-yellow-100 flex justify-center items-center cursor-pointer '>
                <img width={24} height={24} src={setting} alt='filter' />
            </div>

            {/* filter setings */}
            {
                showFilter && <FilterWrapper showFilter={showFilter} setShowFilter={setShowFilter} filterRef={filterRef} isSearch={isSearch} setIsSearch={setIsSearch} />
            }
        </div>
    )
}