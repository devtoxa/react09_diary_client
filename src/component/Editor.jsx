import React, { useCallback, useEffect, useState } from 'react'
import './Editor.css'
import Button from './Button'
import { useNavigate } from 'react-router-dom'
import { emotionList, getFormattedDate } from '../util';
import EmotionItem from './EmotionItem';

function Editor({initData, onSubmit}) {
  const navigate = useNavigate();
  const [state, setState] = useState({
    date : getFormattedDate(new Date()),
    emotionId : 3,
    content : ''
  })

 useEffect(()=>{    //initData 가 있다는 것은 수정모드
    if(initData){
      setState({
          ...initData,
          date : getFormattedDate(new Date(initData.date))
      })
    }
 },[initData])

  //취소하기 버튼: 이전으로 가기
  const handleOnGoBack = ()=>{
    navigate.go(-1)
  }
  //작성완료 버튼 
  const handleSubmit = ()=>{
      onSubmit(state)
  }
//감정
//useCallback :  컴포넌트가 리렌더될 때 내부에 작성된 함수를 다시 생성하지 않도록
 //메모이제이션하는 리액트 훅
const handleChangeEmotion = useCallback((emotionId)=>{
  setState(() =>({
    ...state,
    emotionId
  }))
})

  //날짜 변경
  // const handleChangeDate = (e)=>{
  //   setState(
  //     {
  //         ...state,
  //         date : e.target.value
  //     }
  //   )
  // }

  //  //내용 변경
  // const handleChangeContent = (e)=>{
  //   setState(
  //     {
  //         ...state,
  //         content : e.target.value
  //     }
  //   )
  // }

  //날짜, 내용 변경
  const handleChange = (e)=>{
    setState(
          {
              ...state,
              [e.target.name] : e.target.value
          }
        )
  }
  
  return (
    <div className='Editor'>
      <h4>오늘의 날짜</h4>
      <div className='input_wrapper'>
        <input type='date'  value={state.date} name='date'
        onChange={handleChange} />
      </div>
      <div className='editor_section'>
          <h4>오늘의 감정</h4>
          <div className='input_wrapper emotion_list_wrapper'>
            {
               emotionList.map((it)=>(
                <EmotionItem key = {it.id}
                     {...it}
                     onClick ={handleChangeEmotion}
                     isSelected = {state.emotionId === it.id}
                 />
               ))
            }
          </div>
      </div>
      <div className='editor_section'>
          <h4>오늘의 일기</h4>
          <div className='input_wrapper'>
            <textarea  placeholder='오늘은 어땠나요?' 
            value={state.content} name ='content'
            onChange={handleChange} />
          </div>
      </div>
      <div className='editor_section bottom_section'>
        <Button text='취소하기'  onClick={handleOnGoBack}  />
        <Button text='작성완료'   type='positive' onClick={handleSubmit} />
      </div>
    </div>
  )
}

export default Editor