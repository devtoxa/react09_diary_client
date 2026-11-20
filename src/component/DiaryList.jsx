import React, { useEffect, useState } from 'react'
import './DiaryList.css'
import Button from './Button'
import DiaryItem from './DiaryItem'
import { useNavigate } from 'react-router-dom'

function DiaryList({data}) {
  const navigate = useNavigate();
  const [sortType, setSortType] = useState('latest')
  const [sortedData, setSortedData] = useState([])

  const sortOptionList = [
    {value : "latest", name :'최신순'},
    {value : "oldest", name :'오래된 순'}
  ] 
  //새일기쓰기
  const onClickNew = ()=>{
     navigate('/new')
  }
  //최신순, 오래된 순 변경
  const onChangeSortType = (e)=>{
     setSortType(e.target.value)
  }
  useEffect(()=>{
    const compare = (a,b)=>{
      // if(sortType === 'latest'){ //내림차순
      //   return Number(b.date) - Number(a.date)
      // }else {  //오름차순
      //    return Number(a.date) - Number(b.date)
      // } 
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);

      if(sortType==='latest'){
         return dateB-dateA
      }else{
        return dateA-dateB
      }
    } //compare
    const copyList = JSON.parse(JSON.stringify(data))
    copyList.sort(compare)
    setSortedData(copyList)
  },[data,sortType])
  return (
    <div className='DiaryList'>
      <div className='menu_wrapper'>
        <div className='left_col'>
          <select onChange={onChangeSortType} value={sortType}>
            {
              sortOptionList.map((item, index)=>(
                <option key={index} value={item.value}>{item.name}</option>
              ))
            }
          </select>
        </div>
        <div className='right_col'>
          <Button type={'positive'}  text={'새 일기 쓰기'}
            onClick={onClickNew}/>
        </div>
      </div>
      <div className='list_wrapper'>
        {
          sortedData.map(item =>(
            <DiaryItem  key={item.id} {...item}/>
          ))
        }
      </div>
    </div>
  )
}

export default DiaryList