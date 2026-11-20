import React, { useContext } from 'react'
import Header from '../component/Header'
import Editor from '../component/Editor'
import Button from '../component/Button'
import { DiaryDispatchCotext } from '../App'
import { useNavigate, useParams } from 'react-router-dom'
import useDiary from '../hooks/useDiary'

function Edit() {
  const {onUpdate, onDelete} = useContext(DiaryDispatchCotext)
  const {id} = useParams();   // ex)  /edit/5
  const data = useDiary(id) ; //수정하기 위해 화면에 보여줄 데이터(사용자 훅)
   const navigation = useNavigate();
  //수정
  const onSubmit = (data)=>{
    if(confirm('정말 수정할까요?')){
      console.log(`edit id : ${id}`)
      const {date, content, emotionId} = data
      onUpdate(id,date, content, emotionId)
      navigation('/', {replace : true})
    }
  }

  //삭제
  const onClickDelete = ()=>{
    if(confirm('정말 삭제할까요? 복구 되지 않아요!!!')){
        onDelete(id)
        navigation('/')
    }
  }
  const goBack = ()=>{
    navigation(-1)
  }
  return (
    <div>
       <Header  title={'일기 수정하기'} 
                leftChild={<Button  text={'< 뒤로가기'} onClick={goBack}/>}
                rightChild={<Button text='삭제' type ='negative' 
                onClick={onClickDelete} />}
      />
       <Editor  initData = {data} 
                onSubmit={onSubmit} />

    </div>
  )
}

export default Edit