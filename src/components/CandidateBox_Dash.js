import React from 'react'
import { Link } from 'react-router-dom'

const CandidateBox_Dash = ({first_name, last_name, id, country, email, phone, skills, resume, getTarget, profile_pic}) => {
    return (
        <div className="freelancer-overview manage-candidates">
            <div className="freelancer-overview-inner">
                <div className="freelancer-avatar">
                    <div className="veri-badge"><img src="images/verified-badge.png" alt /></div>
                    <a href="javascript:void(0);">{profile_pic == null ? <img src="images/user-avatar-placeholder.png" /> : <img src={`https://works.demo-customproject.com/admin/backend/public/uploads/users/${profile_pic}`} alt />}</a>
                </div>
                <div className="freelancer-name">
                    <h4><a href={`/candidate-profile/${id}`}>{first_name} {last_name}</a><span><small><i>({country})</i></small></span></h4>
                    <span className="freelancer-detail-item"><a href={`mailto:${email}`}><i className="icon-feather-mail" />
                    {email}</a></span>
                    <span className="freelancer-detail-item"><a href={`tel:${phone}`}><i className="icon-feather-phone" />{phone}</a></span>
                    <h4 className='margin-top-15'>Skills</h4>
                    <ul className="candi-skills margin-top-5">
                        {
                            skills.split(',').map((skl) => {
                                return <li>{skl}</li>
                            })
                        }
                    </ul>
                    <div className="buttons-to-right always-visible margin-top-15 margin-bottom-5">
                        <a href={`https://works.demo-customproject.com/admin/backend/public/uploads/users/${resume}`} download={true} className="button ripple-effect"><i className="icon-feather-file-text" /> Download CV</a>
                        <a href="javascript:;" onClick={() => {getTarget(id)}} className="popup-with-zoom-anim button dark ripple-effect"><i className="icon-feather-mail" /> Send Message</a>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CandidateBox_Dash