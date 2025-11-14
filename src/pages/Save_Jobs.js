import React, { useEffect, useState } from 'react'
import Footer from '../components/Footer'
import Header from '../components/Header'
import SideBar from '../components/SideBar'
import { Link } from 'react-router-dom'
import { useProductContext } from '../context/productcontext'
import secureLocalStorage from "react-secure-storage";
import JobBox_Can from '../components/JobBox_Can'
import axios  from 'axios'
import $ from 'jquery'

const Save_Jobs = () => {
    const { jobs_save, refreshContext, auth_data } = useProductContext();
    const DeleteSave = async (id) => {
        await axios.delete(`https://works.demo-customproject.com:4002/delete-save/${auth_data?.id}/${id}`, { headers: { 'Auth': secureLocalStorage.getItem('accessToken') } }).then((res) => {
            refreshContext();
        })
    }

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
                                <h3>Saved Jobs</h3>
                                <nav id="breadcrumbs" className="dark">
                                    <ul>
                                        <li><Link to="/dashboard/">Dashboard</Link></li>
                                        <li>Saved Jobs</li>
                                    </ul>
                                </nav>
                            </div>
                            {jobs_save === null ? <div className='Loading' /> : <div className="row">
                                <div className="col-xl-12">
                                    <div className="dashboard-box margin-top-0">
                                        <div className="headline">
                                            <h3><i className="icon-material-outline-business-center" /> Saved Jobs Listing</h3>
                                        </div>
                                        <div className="content">
                                            <div className='msg-box'></div>
                                            <ul className="dashboard-box-list">
                                                {
                                                    jobs_save.map((job) => {
                                                        return <li className={job.status === 'closed' ? 'closed-box' : (job.status === 'expiring' ? 'expiring-box' : false)} job_key={job.id}><div className='msgee'></div> <span onClick={() => {DeleteSave(job.id)}} className='removeSave button red ripple-effect ico'><i className="icon-feather-trash-2"></i></span> <JobBox_Can {...job} /></li>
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

export default Save_Jobs