import React from 'react'
import Header from '../component/Header'
import Viewer from '../component/Viewer'
import Button from '../component/Button'
import useDiary from '../hooks/useDiary'
import {useNavigate, useParams} from "react-router-dom";
import { getFormattedDate } from '../util'

function Diary() {
  const navigate = useNavigate()
  const {id} = useParams();
  const data = useDiary(id) //상세보기 데이터
  const goBack = () =>{
     navigate(-1)
  }
  const goEdit = () =>{
     navigate(`/edit/${id}`)
  }

  if(!data){
    return <div> 일기를 읽어오고 있습니다. </div>
  }else{
    const {date, emotionId, content} = data
    const title = `${getFormattedDate(new Date(date))} 기록`    
    return (
        <div>
          <Header title={title}
                  leftChild={<Button  text={"< 뒤로가기"} onClick={goBack} />}
                  rightChild={<Button text={"수정하기"} onClick={goEdit} />}
          />
          <Viewer  content = {content}  emotionId={emotionId}/>
        </div>
      )
  }
}

export default Diary