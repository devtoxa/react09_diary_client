import React, { useEffect, useReducer, useState } from 'react'
import {BrowserRouter, Route, Routes} from 'react-router-dom'

import './App.css'
import Home from './pages/Home'
import New from './pages/New'
import Diary from './pages/Diary'
import Edit from './pages/Edit'
import axios from 'axios'
export const DiaryStateContext = React.createContext()
export const DiaryDispatchCotext = React.createContext()

function reducer(state, action){
  switch(action.type) {
    case 'INIT' : {
      console.log(`init : ${action.data}`)
      return action.data
    }
    case 'CREATE' :{
       return [action.data,  ...state]
    }
    case 'UPDATE' :{
       return state.map((it)=>String(it.id) === String(action.data.id) ? {...action.data} : it)
    }
  } //switch

} //reducer

function App() {
  const [isDataLoaded, setIsDataLoaded] =useState(false)
  const [data, dispatch] = useReducer(reducer, [])

  useEffect(()=>{  // 가장 먼저 서버에 접속해서 전체 데이터 가져오기 
    axios.get(`api/diary/list`)
       .then((resp) => {
          console.log(`axios list : ${resp.data}`)
          dispatch({
            type : 'INIT',
            data 
              : resp.data.map(it => ({...it, date : new Date(it.date)}))
          })
       })
     setIsDataLoaded(true)
  },[])

  //추가
  const onCreate = (date,content,emotionId)=>{
    axios.post(`api/diary/insert`, {
      date : date,
      content : content,
      emotionId : emotionId
    }).then((resp) =>{
      console.log(`resp insert : ${resp.data}`)
      dispatch({
        type : 'CREATE',
        data : {
           id : resp.data.id ,
           date : new Date(resp.data.date),
           content : resp.data.content ,
           emotionId :resp.data.emotionId
        }
      })
    })
  }

  //수정
  const onUpdate = (targetId,date, content, emotionId)=>{
    axios.put(`/api/diary/update/${targetId}`,{
      id: targetId,
      date,
      content,
      emotionId
    }).then(resp =>{
     console.log(`onUpdate resp id: ${resp.data.id}`)
      dispatch({
        type: 'UPDATE',
        data : {
          id:targetId,
          date :new Date(date),
          content,
          emotionId
        }
     })

    })
  }

  //삭제
  const onDelete = () =>{

  }

  if(!isDataLoaded){
    return <div>데이터를 불러오는 중입니다.</div>
  }else {
    return (
      <div>
        <DiaryStateContext value={data}>
          <DiaryDispatchCotext  value={ {onCreate, onDelete, onUpdate}}>
            <BrowserRouter>
              <div className='App'>
                <Routes>
                  <Route path='/' element={<Home />} />
                  <Route path='/new' element={<New />} />
                  <Route path='/diary/:id' element={<Diary />} />
                  <Route path='/edit/:id' element={<Edit />} />
                </Routes>
              </div>
            </BrowserRouter>   
          </DiaryDispatchCotext>  
        </DiaryStateContext>
      </div>
    )
  }
}

export default App
