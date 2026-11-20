import React, { useContext } from 'react'
import Header from '../component/Header'
import Editor from '../component/Editor'
import Button from '../component/Button'
import { useNavigate } from 'react-router-dom'
import { DiaryDispatchCotext } from '../App'

function New() {
  const {onCreate} = useContext(DiaryDispatchCotext) 
  const navigate = useNavigate();
  const goBack = ()=>{
      navigate(-1)
  }

  const onSubmit = (data)=>{
    console.log(`new onSubmit :${data}`)
    const {date, content, emotionId } = data;
    onCreate(date,content,emotionId)
    navigate('/', {replace : true})
  }
  return (
    <div>
      <Header  title = {'새 일기 쓰기'}
         leftChild = {<Button  text ={'< 뒤로가기'} 
                            onClick={goBack} />} />
      <Editor onSubmit = {onSubmit} />


    </div>
  )
}

export default New