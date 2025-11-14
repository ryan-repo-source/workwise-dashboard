import React, { useState } from 'react'
import Footer from '../components/Footer'
import Header from '../components/Header'
import SideBar from '../components/SideBar'
import { Link } from 'react-router-dom'
import { useProductContext } from '../context/productcontext'
import JobBox_Can from '../components/JobBox_Can'

const Applied_Jobs = () => {
    const { jobs_applied } = useProductContext();
    return (
        <div>
            <div id="wrapper">
                <Header />
                <div className="clearfix" />
                <div className="dashboard-container">
                    <SideBar />
                    <div className="dashboard-content-container" data-simplebar>
                        <div className="dashboard-content-inner">
                            <div className="dashboard-headline">
                                <h3>Applied Jobs</h3>
                                <nav id="breadcrumbs" className="dark">
                                    <ul>
                                        <li><Link to="/dashboard/">Dashboard</Link></li>
                                        <li>Applied Jobs</li>
                                    </ul>
                                </nav>
                            </div>
                            {jobs_applied === null ? <div className='Loading' /> : <div className="row">
                                <div className="col-xl-12">
                                    <div className="dashboard-box margin-top-0">
                                        <div className="headline">
                                            <h3><i className="icon-material-outline-business-center" /> Applied Job Listings</h3>
                                        </div>
                                        <div className="content">
                                            <div className='msg-box'></div>
                                            <ul className="dashboard-box-list">
                                                {
                                                    jobs_applied.map((job) => {
                                                        return <li className={job.status === 'closed' ? 'closed-box' : (job.status === 'expiring' ? 'expiring-box' : false)} job_key={job.id}><div className='msgee'></div> <JobBox_Can {...job} /></li>
                                                    })
                                                }
                                                <div className='notfound w-100 margin-top-20'>No Jobs Found</div>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>}
                            <Footer />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Applied_Jobs