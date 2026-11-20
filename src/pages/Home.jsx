import React, { useContext, useEffect, useState } from 'react'
import Header from '../component/Header'
import Button from '../component/Button'
import DiaryList from '../component/DiaryList'
import { DiaryStateContext } from '../App'
import { getMonthRangeByDate } from '../util'

function Home() {
  const data = useContext(DiaryStateContext)
  console.log( 'Home data :', data)

  const [pivotDate, setPivotDate] = useState(new Date())
  const [filteredData, setFilteredData]  = useState([])
  const headerTitle = `${pivotDate.getFullYear()}년
           ${pivotDate.getMonth() + 1 }월`
  useEffect(()=>{
    if(data.length >= 1){
      const {beginTimeStamp,endTimeStamp} = getMonthRangeByDate(pivotDate)
      setFilteredData(  //해당되는 달 의 일기 추출
        data.filter((it)=> beginTimeStamp <=it.date && it.date <=endTimeStamp)
      )
    }else{
      setFilteredData([])
    }
  },[data,pivotDate]) 
  ////         
  const onDecreaseMonth =()=> {
    setPivotDate(new Date(pivotDate.getFullYear(), 
                   pivotDate.getMonth()-1))
  }    
  const onIncreaseMonth =()=> {
    setPivotDate(new Date(pivotDate.getFullYear(), 
                   pivotDate.getMonth()+1))
  } 
  return (
    <div>
      <Header  title ={headerTitle}
               leftChild={<Button text={"<"} 
                          onClick={onDecreaseMonth} />}
               rightChild ={<Button text={">"} 
                          onClick={onIncreaseMonth} /> }
      />
      <DiaryList data={filteredData}/>

    </div>
  )
}

export default Home