import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import $ from 'jquery';
import secureLocalStorage from 'react-secure-storage';
import { useProductContext } from '../context/productcontext';
import TimeAgo from './TimeAgo';
const renderHTML = (escapedHTML) => React.createElement("div", { dangerouslySetInnerHTML: { __html: escapedHTML } });

function Header() {
    const { auth_data, notification, Not_Readed, socket, Get_Not } = useProductContext();

    const navigate = useNavigate();

    function close_user_dropdown() {
        $(".header-notifications").removeClass("active");
    }

    const Logout = (e) => {
        e.preventDefault();
        secureLocalStorage.removeItem('login_data');
        secureLocalStorage.removeItem('accessToken');
        window.location.href = "/login/"
    }

    useEffect(() => {
        $(".header-notifications").each(function () {
            var userMenu = $(this);
            var userMenuTrigger = $(this).find(".header-notifications-trigger a");
            $(userMenuTrigger).unbind().on("click", function (event) {
                event.preventDefault();
                if ($(this).closest(".header-notifications").is(".active")) {
                    close_user_dropdown();
                } else {
                    close_user_dropdown();
                    userMenu.addClass("active");
                }
            });
        });
    })

    useEffect(() => {
        socket.on('getMessageNoti', (data) => {
            const uri = window.location.href.split('/')[window.location.href.split('/').length - 2];
            if(uri != 'messages') {
                Get_Not();
            }
        })
    }, []);

    if (Object.keys(auth_data).length === 0 || notification === null) {
        return false;
    }
    return (
        <div>
            <header id="header-container" className="fullwidth dashboard-header not-sticky">
                <div id="header">
                    <div className="container">
                        <div className="left-side">
                            <div id="logo">
                                <Link to="/dashboard/"><img src="images/logo.png" alt /></Link>
                            </div>
                            <div className="clearfix" />
                        </div>
                        <div className="right-side">
                            <div className="header-widget hide-on-mobile">
                                <div className="header-notifications">
                                    <div className="header-notifications-trigger">
                                        <a href="javascript:;"><i className="icon-feather-bell" /><span>{notification.filter(n => n.read_at === null).length}</span></a>
                                    </div>
                                    <div className="header-notifications-dropdown">
                                        <div className="header-notifications-headline">
                                            <h4 className='mb-0'>Notifications</h4>
                                            {/* <button className="mark-as-read ripple-effect-dark" title="Mark all as read" data-tippy-placement="left">
                                                <i className="icon-feather-check-square" />
                                            </button> */}
                                        </div>
                                        <div className="header-notifications-content">
                                            <div className="header-notifications-scroll" data-simplebar>
                                                <ul>
                                                    {
                                                        notification.length > 0 && notification.filter(n => n.type == 0).map((n) => {
                                                            return <li className={!n.read_at && 'new'}>
                                                                <a href='#' onClick={(e) => {
                                                                    e.preventDefault();
                                                                    let res = Not_Readed(n.id);
                                                                    if(n?.url.split('/')[1] == 'dashboard'){
                                                                        navigate(n?.url)
                                                                    }else{
                                                                        res.then(() => {
                                                                            window.location.replace(n?.url)
                                                                        })
                                                                    }
                                                                }
                                                                }>
                                                                    <span className="notification-text">
                                                                        {renderHTML(n.data)}
                                                                    </span>
                                                                    <span className='notify-time'><TimeAgo date={n.created_at} /></span>
                                                                </a>
                                                            </li>
                                                        })
                                                    }
                                                    <li className='notfound mt-5'>No Notification Found </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {/* <div className="header-notifications">
                                    <div className="header-notifications-trigger">
                                        <a href="javascript:;"><i className="icon-feather-mail" /><span>{msg_notify}</span></a>
                                    </div>
                                    <div className="header-notifications-dropdown">
                                        <div className="header-notifications-headline">
                                            <h4>Messages</h4>
                                            <button className="mark-as-read ripple-effect-dark" title="Mark all as read" data-tippy-placement="left">
                                                <i className="icon-feather-check-square" />
                                            </button>
                                        </div>
                                        <div className="header-notifications-content">
                                            <div className="header-notifications-scroll" data-simplebar>
                                                <ul>
                                                    <li className="notifications-not-read">
                                                        <Link to="/dashboard/messages/">
                                                            <span className="notification-avatar status-online"><img src="images/user-avatar-small-03.jpg" alt /></span>
                                                            <div className="notification-text">
                                                                <strong>Eden Stark</strong>
                                                                <p className="notification-msg-text">Lorem ipsum dolor sit amet
                                                                    consectetur, adipisicing elit. Nesciunt.</p>
                                                                <span className="color">4 hours ago</span>
                                                            </div>
                                                        </Link>
                                                    </li>
                                                    <li className="notifications-not-read">
                                                        <Link to="/dashboard/messages/">
                                                            <span className="notification-avatar status-offline"><img src="images/user-avatar-small-02.jpg" alt /></span>
                                                            <div className="notification-text">
                                                                <strong>Jennifer Auguste</strong>
                                                                <p className="notification-msg-text">Lorem ipsum dolor sit amet
                                                                    consectetur, adipisicing elit. Nesciunt.</p>
                                                                <span className="color">Yesterday</span>
                                                            </div>
                                                        </Link>
                                                    </li>
                                                    <li className="notifications-not-read">
                                                        <Link to="/dashboard/messages/">
                                                            <span className="notification-avatar status-online"><img src="images/user-avatar-placeholder.png" alt /></span>
                                                            <div className="notification-text">
                                                                <strong>John Smith</strong>
                                                                <p className="notification-msg-text">Lorem ipsum dolor sit amet
                                                                    consectetur, adipisicing elit. Nesciunt.</p>
                                                                <span className="color">Yesterday</span>
                                                            </div>
                                                        </Link>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                        <Link to="/dashboard/messages/" className="header-notifications-button ripple-effect button-sliding-icon">View All
                                            Messages<i className="icon-material-outline-arrow-right-alt" /></Link>
                                    </div>
                                </div> */}
                            </div>
                            <div className="header-widget">
                                <div className="header-notifications user-menu">
                                    <div className="header-notifications-trigger">
                                        <a href="javascript:;">
                                            <div className="user-avatar status-online">
                                                {auth_data.profile_pic ? (
                                                    <img 
                                                        src={`https://works.demo-customproject.com/admin/backend/public/uploads/users/${auth_data.profile_pic}`} 
                                                        alt="Profile" 
                                                        style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }}
                                                    />
                                                ) : (
                                                    <span>{auth_data.first_name[0]}</span>
                                                )}
                                            </div>
                                        </a>
                                    </div>
                                    <div className="header-notifications-dropdown">
                                        <div className="user-status">
                                            <div className="user-details">
                                                <div className="user-avatar status-online">
                                                    {auth_data.profile_pic ? (
                                                        <img 
                                                            src={`https://works.demo-customproject.com/admin/backend/public/uploads/users/${auth_data.profile_pic}`} 
                                                            alt="Profile" 
                                                            style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }}
                                                        />
                                                    ) : (
                                                        <span>{auth_data.first_name[0]}</span>
                                                    )}
                                                </div>
                                                <div className="user-name">
                                                    {auth_data.first_name} {auth_data.last_name} <span>{auth_data.role == 0 ? 'Candidate' : 'Employer'}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <ul className="user-menu-small-nav">
                                            <li>
                                                <Link to="/dashboard/"><i className="icon-material-outline-dashboard" />
                                                    Dashboard</Link></li>
                                            <li><Link to="/dashboard/setting/"><i className="icon-material-outline-settings" /> Settings</Link></li>
                                            <li><Link to="/dashboard/" onClick={Logout}><i className="icon-material-outline-power-settings-new" />
                                                Logout</Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            <span className="mmenu-trigger">
                                <button className="hamburger hamburger--collapse" type="button">
                                    <span className="hamburger-box">
                                        <span className="hamburger-inner" />
                                    </span>
                                </button>
                            </span>
                        </div>
                    </div>
                </div>
            </header>
        </div>
    )
}

export default Header
