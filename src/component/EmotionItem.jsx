import React from 'react'
import './EmotionItem.css'

function EmotionItem({id,name,img,onClick,isSelected}) {
  return (
    <div className={["EmotionItem", 
           isSelected ? `EmotionItem_on_${id}` : `EmotionItem_off`].join(' ')}
           onClick={()=>onClick(id)}
           >
      <img alt={`emotion${id}`} src={img} />
      <span>{name}</span>
    </div>
  )
}

export default React.memo(EmotionItem)
//export default EmotionItem