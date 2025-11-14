import React from 'react'
import Moment from 'react-moment';
import { Link } from 'react-router-dom';

const JobBox_Can = ({ id, title, created_at, deadline, status, short_discription, company_id }) => {
    const date = new Date(created_at);
    const days = deadline - 1;
    date.setDate(date.getDate() + days);
    return (
        <>
            <div className="job-listing">
                <div className="job-listing-details">
                    <div className="job-listing-description">
                        <h3 className="job-listing-title">
                            <a href={`/job-description/${id}`}>{title}</a>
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
                        <p>{short_discription}</p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default JobBox_Can