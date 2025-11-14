import React, { useEffect, useState } from 'react'
import Footer from '../components/Footer'
import Header from '../components/Header'
import SideBar from '../components/SideBar'
import { Link, useParams } from 'react-router-dom'
import axios from 'axios'
import secureLocalStorage from 'react-secure-storage'
import CandidateBox_Dash from '../components/CandidateBox_Dash'
import { useProductContext } from '../context/productcontext'
import $ from 'jquery'

const Save_Candidates = () => {
    const { auth_data } = useProductContext();
    const [data, setData] = useState(null)
    const [target, SetTarget] = useState(null)
    const [message, setMessage] = useState(null)

    const GetCandidates = async () => {
        await axios.post(`https://works.demo-customproject.com:4002/get-user-wishlist/${auth_data?.id}`, null, { headers: { 'Auth': secureLocalStorage.getItem('accessToken') } }).then((res) => {
            setData(res.data)
        })
    }
    useEffect(() => {
        GetCandidates();
    }, [])
    if (auth_data.role != 2) {
        window.location.replace('/dashboard')
        return false
    }

    const getTarget = (id) => {
        SetTarget(id)
    }

    const Wishlist = async (id_tr) => {
        await axios.post(`https://works.demo-customproject.com:4002/alter-wishlist/${auth_data?.id}/${id_tr}`, null, { headers: { 'Auth': secureLocalStorage.getItem('accessToken') } }).then((res) => {
            GetCandidates();
        });
    }

    const SendMessage = async (e) => {
        e.preventDefault();
        const data = {
            to: target,
            from: auth_data?.id,
            message: message,
        }
        if(message === null && message === ''){}else{
            await axios.post(`https://works.demo-customproject.com:4002/sendMessage`, data, {headers : {'Auth' : secureLocalStorage.getItem('accessToken')}}).then((res) => {
                if (res.data.status == '200') {
                    $('.msg-box').removeClass('red')
                    $('.msg-box').addClass('green').find('span').html(res.data.message);
                }
                console.log(res);
            });
        }
    }

    return (
        <div>
            <div id="wrapper">
                <Header />
                <div className="clearfix" />
                <div className="dashboard-container">
                    <SideBar />
                    <div className="dashboard-content-container" data-simplebar>
                        {data === null ? <div className='Loading'></div> : <div className="dashboard-content-inner">
                            <div className="dashboard-headline">
                                <h3>Saved Candidates</h3>
                                <nav id="breadcrumbs" className="dark">
                                    <ul>
                                        <li><Link to="/dashboard/">Dashboard</Link></li>
                                        <li>Saved Candidates</li>
                                    </ul>
                                </nav>
                            </div>
                            <div className="row">
                                <div className="col-xl-12">
                                    <div className="dashboard-box margin-top-0">
                                        <div className="headline">
                                            <h3><i className="icon-material-outline-supervisor-account" /> {data.length} Candidates</h3>
                                        </div>
                                        <div className="content">
                                            <ul className="dashboard-box-list review-box-list">
                                                {
                                                    data.map((item) => {
                                                        return <li><span href="#" onClick={() => {Wishlist(item.id)}} class="save-candi saved"><i class="fal fa-heart" aria-hidden="true"></i></span><CandidateBox_Dash {...item} getTarget={getTarget} /></li>
                                                    })
                                                }
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <Footer />
                        </div>}
                    </div>
                </div>
            </div>
            {target !== null ? <div id="small-dialog" className="zoom-anim-dialog dialog-with-tabs">
                <div className="sign-in-form">
                    <ul className="popup-tabs-nav">
                        <li><a href="#tab">Send Message</a></li>
                        <span onClick={() => { SetTarget(null); setMessage(null) }}>X</span>
                    </ul>
                    <div className="popup-tabs-container">
                        <div className="popup-tab-content" id="tab">
                            <div className="welcome-text">
                                <h3>Direct Message To John</h3>
                            </div>
                            <form method="post" id="send-pm" onSubmit={SendMessage}>
                                <textarea name="textarea" onChange={e => setMessage(e.target.value)} cols={10} placeholder="Message" className="with-border" required defaultValue={""} />
                            </form>
                            <button className="button full-width button-sliding-icon ripple-effect" disable={message === null || message === '' ? 'true' : 'false'} type="submit" form="send-pm">Send <i className="icon-material-outline-arrow-right-alt" /></button>
                            <div className='msg-box'><span></span> <Link to="/dashboard/messages/">go to messages</Link></div>
                        </div>
                    </div>
                </div>
            </div> : false}
        </div>
    )
}

export default Save_Candidates