import React, { useState } from 'react'

function Popup() {

    const [formData , setFormData] = useState({
        select: "",
        message: "",
    });

    const ChangeEvent = (event) => {
        const { name , value} = event.target;
        setFormData((inputVal) => ({...inputVal, [name]: value}))
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        console.log(formData);
    }

  return (
    <div>
        <div id="small-dialog" className="zoom-anim-dialog mfp-hide dialog-with-tabs">
            <div className="sign-in-form">
            <ul className="popup-tabs-nav">
                <li><a href="#tab">Add Note</a></li>
            </ul>
            <div className="popup-tabs-container">
                <div className="popup-tab-content" id="tab">
                <div className="welcome-text">
                    <h3>Do Not Forget 😎 </h3>
                </div>
                <form onSubmit={handleSubmit}>
                    <select className="selectpicker with-border default margin-bottom-20" data-size={7} title="Priority" name='select' value={formData.select} onChange={ChangeEvent}>
                        <option value="LowPriority">Low Priority</option>
                        <option value="MediumPriority">Medium Priority</option>
                        <option value="HighPriority">High Priority</option>
                    </select>
                    <textarea cols={10} placeholder="Note" className="with-border" name='message' value={formData.message} onChange={ChangeEvent} />
                    <button className="button full-width button-sliding-icon ripple-effect" type="submit">Add Note <i className="icon-material-outline-arrow-right-alt" /></button>
                    {/* <input type="submit" value="Submit" /> */}
                </form>
                </div>
            </div>
            </div>
        </div>
    </div>
  )
}

export default Popup
