import React from 'react'

const ConfirmModal = (props) => {
  return (
    <div className='Dailog-Box'>
        <h3>{props.mesge}</h3>
        <div className='btn-sss'>
            <button className='btn-yes' onClick={props.yesClick}>Yes</button>
            <button className='btn-no' onClick={props.noClick}>No</button>
        </div>
    </div>
  )
}

export default ConfirmModal