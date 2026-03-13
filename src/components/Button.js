import React from 'react'
import { useState } from 'react'
export default function Button({text,style}) {
  return (
    <div>
      <button style={style}>{text}</button>
    </div>
  )
}
