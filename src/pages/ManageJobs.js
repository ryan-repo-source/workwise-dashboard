import React, { useState } from 'react'
import Footer from '../components/Footer'
import Header from '../components/Header'
import SideBar from '../components/SideBar'
import { Link } from 'react-router-dom'
import { useProductContext } from '../context/productcontext'
import JobBox_Dash from '../components/JobBox_Dash'
import ConfirmModal from '../components/ConfirmModal'
import axios from 'axios'
import $ from 'jquery';
import secureLocalStorage from 'react-secure-storage'


function ManageJobs() {
    const { jobs, refreshContext } = useProductContext();
    const [targetID, setTargetId] = useState(null)
    const [filterd, setFilter] = useState(null)
    const [limit, setLimit] = useState(10)
    const [search, setSearch] = useState('')
    
    const LoadMore = (e) => {
        e.preventDefault();
        setLimit(limit + 10)
    }
    const DeleteJob = async (id) => {
        await axios.delete(`https://works.demo-customproject.com:4002/delete-single-job/${id}`, { headers: { 'Auth': secureLocalStorage.getItem('accessToken') } }).then((res) => {
            if (res.data.status == '200') {
                $(`[job_key="${id}"]`).addClass('deleted').find('.msgee').text(res.data.message);
                setTimeout(function () {
                    refreshContext();
                }, 2000)
            } else {
                $('.msg-box').removeClass('green')
                $('.msg-box').addClass('red').text(res.data.message);
            }
        })
        setTargetId(null);
    }
    const getTarget = (id) => {
        setTargetId(id)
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
                                <h3>Manage Jobs</h3>
                                <nav id="breadcrumbs" className="dark">
                                    <ul>
                                        <li><Link to="/dashboard/">Dashboard</Link></li>
                                        <li>Manage Jobs</li>
                                    </ul>
                                </nav>
                            </div>
                            {jobs === null ? <div className='Loading' /> : <div className="row">
                                <div className="col-xl-12">
                                    <div className="dashboard-box margin-top-0">
                                        <div className="headline">
                                            <h3><i className="icon-material-outline-business-center" /> My Job Listings</h3>
                                            <div className='search-box'>
                                                <input type="" placeholder='Search....' onChange={e => setSearch(e.target.value)} />
                                            </div>
                                            <div className='filter-status'>
                                                <button selecte={filterd === 'open' ? 'true' : 'false'} onClick={() => {setFilter('open')}}>Open</button>
                                                <button selecte={filterd === 'closed' ? 'true' : 'false'} onClick={() => {setFilter('closed')}}>Closed</button>
                                                <button selecte={filterd === 'expiring' ? 'true' : 'false'} onClick={() => {setFilter('expiring')}}>Expiring</button>
                                                <button selecte={filterd === null ? 'true' : 'false'} onClick={() => {setFilter(null)}}>All</button>
                                            </div>
                                        </div>
                                        <div className="content">
                                            <div className='msg-box'></div>
                                            <ul className="dashboard-box-list">
                                                {
                                                    jobs.filter((itm) => {
                                                        return itm.title.toLowerCase().includes(search.toLowerCase());
                                                    }).filter((itm) => {
                                                        if(filterd === null){
                                                            return itm;
                                                        }else{
                                                            return itm.status === filterd;
                                                        }
                                                    }).map((job, key) => {
                                                        if(key < limit){
                                                            return <li className={job.status === 'closed' ? 'closed-box' : (job.status === 'expiring' ? 'expiring-box' : false)} job_key={job.id}><div className='msgee'></div> <JobBox_Dash {...job} getTarget={getTarget} /></li>
                                                        }
                                                    })
                                                }
                                                <div className='notfound w-100 margin-top-20'>No Jobs Found</div> 
                                                {limit >= jobs.length ? <div className='notfound w-100 margin-top-20'>No Jobs Found</div> 
                                                : <div className='loadmore' onClick={LoadMore}>Load more jobs</div>}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>}
                            {targetID !== null ? <ConfirmModal yesClick={() => { DeleteJob(targetID) }} noClick={() => { setTargetId(null) }} mesge="Are You Sure! You Want To Delete This Job?" /> : false}
                            <Footer />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ManageJobs
