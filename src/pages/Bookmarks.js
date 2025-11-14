import React, { useEffect, useState } from 'react'
import Footer from '../components/Footer'
import Header from '../components/Header'
import SideBar from '../components/SideBar'
import Popup from '../components/Popup'
import { Link } from 'react-router-dom'
import axios from 'axios';
import { useProductContext } from '../context/productcontext'
import secureLocalStorage from "react-secure-storage";

function Bookmarks() {
    const { auth_data } = useProductContext();
    const [marks, setMarks] = useState(null);
    const GetMarks = async () => {
        await axios.get(`https://works.demo-customproject.com:4002/get-my-bookmarks/${auth_data?.id}`, { headers: { 'Auth': secureLocalStorage.getItem('accessToken') } }).then((res) => {
            setMarks(res.data.data);
        })
    }

    const BookMark = async (id) => {
        if(auth_data?.role == '0'){
            await axios.get(`https://works.demo-customproject.com:4002/unfollow-author/${id}/${auth_data?.id}/?aa`, { headers: { 'Auth': secureLocalStorage.getItem('accessToken') } }).then(res => {
                GetMarks();
            })
        }
    }

    useEffect(() => {
        GetMarks();
    }, [auth_data])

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
                                <h3>Bookmarks</h3>
                                <nav id="breadcrumbs" className="dark">
                                    <ul>
                                        <li><Link to="/dashboard/">Dashboard</Link></li>
                                        <li>Bookmarks</li>
                                    </ul>
                                </nav>
                            </div>
                            {marks === null ? <div className='Loading'></div> : <div className="row">
                                <div className="col-xl-12">
                                    <div className="dashboard-box margin-top-0">
                                        <div className="headline">
                                            <h3><i className="icon-material-outline-business-center" /> Bookmarked Companies</h3>
                                        </div>
                                        <div className="content">
                                            <ul className="dashboard-box-list">
                                                {
                                                    marks.map((bk) => {
                                                        return <li>
                                                            <div className="freelancer-overview">
                                                                <div className="freelancer-overview-inner">
                                                                    <div className="freelancer-avatar">
                                                                        <div className="veri-badge"><img src="images/verified-badge.png" alt /></div>
                                                                        <Link to=""><img src={`https://works.demo-customproject.com/admin/backend/public/uploads/users/${bk.profile_pic}`} alt /></Link>
                                                                    </div>
                                                                    <div className="freelancer-name">
                                                                        <h4><Link to={`/company-profile/${bk.id}`}>{bk.company_name}</Link></h4>
                                                                        <span>{bk.industry}</span> <br />
                                                                        <i>({bk.country})</i>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="buttons-to-right">
                                                                <button onClick={() => {BookMark(bk.id)}} className="button blue ripple-effect ico" title="Remove" data-tippy-placement="left"><i className="icon-feather-star" /></button>
                                                            </div>
                                                        </li>
                                                    })
                                                }
                                                <li className='notfound'>asdasd</li>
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
            <Popup />
        </div>
    )
}

export default Bookmarks
