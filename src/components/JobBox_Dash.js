import axios from 'axios';
import React, { useEffect, useState } from 'react'
import Moment from 'react-moment';
import { Link } from 'react-router-dom'
import secureLocalStorage from 'react-secure-storage';
import { useProductContext } from '../context/productcontext';
import $ from 'jquery'

// const getDaysDiffBetweenDates = (dateInitial, dateFinal) => (dateFinal - dateInitial) / (1000 * 3600 * 24);

const JobBox_Dash = ({ id, title, created_at, deadline, status, getTarget, company_id }) => {
    const date = new Date(created_at);
    const days = deadline - 1;
    date.setDate(date.getDate() + days);
    // let days_left = Math.round(getDaysDiffBetweenDates(new Date(), new Date(date)));

    const { refreshContext, auth_data } = useProductContext();
    const [appCount, setCount] = useState(null);

    const RenewJob = async (job_id) => {
        if (auth_data.id === company_id) {
            await axios.post(`https://works.demo-customproject.com:4002/renew-single-job/${job_id}`, {user_id: auth_data.id}, { headers: { 'Auth': secureLocalStorage.getItem('accessToken') } }).then((res) => {
                if (res.data.status == '200') {
                    $(`[job_key="${id}"]`).addClass('renewed').find('.msgee').text("Job Renewed Success fully");
                    refreshContext();
                } else {
                    alert('err')
                }
            })
        }else{
            alert('err')
        }
    }

    // const ApplicationCount = async () => {
    //     await axios.post(`https://works.demo-customproject.com:4002/get-application-counts/`, { job_id: id }).then((res) => {
    //         setCount(res.data.application_count);
    //     })
    // }
    useEffect(() => {
        setTimeout(function(){
            setCount(0)
        },1000)
    }, [])

    if (appCount === null) {
        return <div className='load-job-box'></div>
    }

    return (
        <>
            <div className="job-listing">
                <div className="job-listing-details">
                    <div className="job-listing-description">
                        <h3 className="job-listing-title">
                            <a href="javascript:;">{title}</a>
                            {
                                status === 'open' ? <span className="dashboard-status-button green">Open</span>
                                    : false
                            }
                            {
                                status === 'closed' ? <span className="dashboard-status-button red">Closed</span>
                                    : false
                            }
                            {
                                status === 'expiring' ? <span className="dashboard-status-button yellow">Expiring</span>
                                    : false
                            }
                        </h3>
                        <div className="job-listing-footer">
                            <ul>
                                <li><i className="icon-material-outline-date-range" />
                                    Posted on <Moment format="DD MMMM, YYYY">{created_at}</Moment></li>
                                <li><i className="icon-material-outline-date-range" />
                                    Expiring on <Moment format="DD MMMM, YYYY">{date}</Moment></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            <div className="buttons-to-right always-visible">
                <div>
                    <Link to={`/dashboard/manage-candidates/${id}`} className="button ripple-effect"><i className="icon-material-outline-supervisor-account" /> Manage
                        Candidates 
                        {/* <span className="button-info">{appCount}</span> */}
                        </Link>
                    {status === 'closed' ? <a href="javascript:void(0);" onClick={() => { RenewJob(id) }} class="button dark ripple-effect"><i class="icon-feather-rotate-ccw"></i> Renew</a> : false}
                </div>

                <div>
                    <Link to={`/dashboard/edit-job-post/${id}`} className="button gray ripple-effect ico" title="Edit" data-tippy-placement="top"><i className="icon-feather-edit" /></Link>
                    <a href="javascript:void(0);" onClick={() => { getTarget(id) }} className="button gray ripple-effect ico" title="Remove" data-tippy-placement="top"><i className="icon-feather-trash-2" /></a>
                </div>
            </div>
        </>
    )
}

export default JobBox_Dash