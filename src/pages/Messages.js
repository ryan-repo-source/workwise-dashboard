import React, { useEffect, useState } from 'react'
import Footer from '../components/Footer'
import Header from '../components/Header'
import SideBar from '../components/SideBar'
import Popup from '../components/Popup'
import { useProductContext } from '../context/productcontext'
import axios from 'axios'
import secureLocalStorage from 'react-secure-storage'
import $ from 'jquery'
import Moment from 'react-moment';


function timeAgo(dateString) {
    const currentDate = new Date();
    const pastDate = new Date(dateString);

    const seconds = Math.floor((currentDate - pastDate) / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) {
        return days === 1 ? '1 day ago' : `${days} days`;
    } else if (hours > 0) {
        return hours === 1 ? '1 hour ago' : `${hours} hours`;
    } else if (minutes > 0) {
        return minutes === 1 ? '1 minute ago' : `${minutes} minutes`;
    } else {
        return seconds === 1 ? 'Now' : `Now`;
    }
}


function Messages() {
    const { socket, auth_data, msg_notify, Msg_Count } = useProductContext();
    const [users, setUsers] = useState(null);
    const [Online, setOnline] = useState(null);
    const [chatId, OpenChat] = useState(null);
    const [limit, setLimit] = useState(20);

    const [chat, SetChat] = useState(null);

    const [message, setMessage] = useState(null)


    const [search, setSearch] = useState('')


    useEffect(() => {
        Msg_Count(0);
        socket.on('getOnlineUsers', (data) => {
            setOnline(data);
        })
        socket.on('getMessage', (data) => {
            SetChat(prev => ([data, ...prev]));
            getSingleUsers(data.from, data.message, data.created_at, data.seen);
            Msg_Count(msg_notify + 1);
        })
        getUsers()
    }, []);

    useEffect(() => {
        $("textarea").unbind().keydown(function (e) {
            if (e.keyCode == 13 && !e.shiftKey) {
                e.preventDefault();
                SendMessage(e)
            }
        });
    })

    useEffect(() => {
        if(Online !== null && !Online?.some(u => u.user_id === auth_data?.id)){
            window.location.reload();
        }
    },[Online])



    const getUsers = async () => {
        await axios.post(`https://works.demo-customproject.com:4002/chatUser/`, { id: auth_data?.id }, { headers: { 'Auth': secureLocalStorage.getItem('accessToken') } }).then((res) => {
            setUsers(res.data);
            OpenChat(res.data[0].id)
            getAllMsg(res.data[0].id, limit)
        })
    }

    const getSingleUsers = async (id, message, created_at, seen) => {
        await axios.post(`https://works.demo-customproject.com:4002/chatUser-single/${id}`, { id: auth_data?.id }, { headers: { 'Auth': secureLocalStorage.getItem('accessToken') } }).then((res) => {
            let msg = res.data[0];
            msg = { ...msg, ['message']: message, ['created_at']: created_at, ['seen']: seen };
            setUsers((prev) => ([msg, ...prev]));
        })
    }

    const getAllMsg = async (user_id, limit) => {
        await axios.post(`https://works.demo-customproject.com:4002/get_chat/`, { id: auth_data?.id, user_id: user_id, limit: limit }, { headers: { 'Auth': secureLocalStorage.getItem('accessToken') } }).then((res) => {
            SetChat(res.data);
            OpenChat(user_id)
        })
    }

    const SendMessage = async (e) => {
        e.preventDefault();
        if (message === null && message === '') { } else {
            const data = {
                to: chatId,
                from: auth_data?.id,
                message: message,
            }
            $('.message-reply textarea').val('')
            socket.emit('sendMessage', { ...data, created_at: new Date, seen: false })
            SetChat(prev => ([{ ...data, created_at: new Date }, ...prev]));
            getSingleUsers(data.to, data.message, new Date);
            await axios.post(`https://works.demo-customproject.com:4002/sendMessage`, data, { headers: { 'Auth': secureLocalStorage.getItem('accessToken') } }).then((res) => {
                setMessage('')
            });
        }
    }
    return (
        <div>
            <div>
                <div id="wrapper">
                    <Header />
                    <div className="clearfix" />
                    <div className="dashboard-container">
                        <SideBar />
                        <div className="dashboard-content-container" data-simplebar>
                            <div className="dashboard-content-inner">
                                {users === null ? <div className='Loading w-100'></div> : <div className="messages-container margin-top-0">
                                    <div className="messages-container-inner">
                                        <div className="messages-inbox">
                                            <div className="messages-headline">
                                                <div className="input-with-icon">
                                                    <input id="autocomplete-input" onChange={e => setSearch(e.target.value)} type="text" placeholder="Search" />
                                                    <i className="icon-material-outline-search" />
                                                </div>
                                            </div>
                                            <ul>
                                                {
                                                    users.filter((obj, index) => users.findIndex((item) => item.id === obj.id) === index
                                                    ).filter((u) => {
                                                        return u.first_name.toLowerCase().includes(search.toLowerCase()) || u.last_name.toLowerCase().includes(search.toLowerCase())
                                                    }).sort(function (a, b) {
                                                        var dateA = new Date(b.created_at), dateB = new Date(a.created_at)
                                                        return dateA - dateB
                                                    }).map((u) => {
                                                        return <li className={u.id == chatId ? 'active-message' : ''}>
                                                            <a href="javascript:;" onClick={() => { SetChat(null); getAllMsg(u.id, limit) }}>
                                                                <div className="message-avatar"><i className={`status-icon${Online?.some((user) => user.user_id === u.id) ? ' status-online' : ' status-offline'
                                                                    }`} />{u.profile_pic == null ? <img src="images/user-avatar-placeholder.png" /> : <img src={`https://works.demo-customproject.com/admin/backend/public/uploads/users/${u.profile_pic}`} alt />}</div>
                                                                <div className="message-by">
                                                                    <div className="message-by-headline">
                                                                        <h5>{u.first_name} {u.last_name}</h5>
                                                                        <span>{timeAgo(u.created_at)}</span>
                                                                    </div>
                                                                    <p>{u.message}</p>
                                                                </div>
                                                            </a>
                                                        </li>
                                                    })
                                                }
                                            </ul>
                                        </div>
                                        {users.length === 0 ? <div className='welcome-msg'>Welcome to Workwise, where your professional growth begins!</div> : <div className="message-content">
                                            <div className="messages-headline">
                                                <h4>
                                                    {
                                                        (() => {
                                                            let user = users?.find((usr) => { return usr.id == chatId })
                                                            return <>
                                                                {user.profile_pic == null ? <img src="images/user-avatar-placeholder.png" /> : <img src={`https://works.demo-customproject.com/admin/backend/public/uploads/users/${user.profile_pic}`} alt />}
                                                                <span>{user?.first_name + ' ' + user?.last_name}</span>
                                                            </>
                                                        })()
                                                    }
                                                </h4>
                                            </div>
                                            <div className="message-content-inner">
                                                {/* <div className="message-time-sign">
                                                    <span>28 June, 2019</span>
                                                </div> */}
                                                {
                                                    chat === null ? <div className='Loading'></div> :
                                                        chat.map((ch) => {
                                                            if (ch.from == chatId || ch.to == chatId) {
                                                                return <div className={`message-bubble${auth_data?.id == ch.from ? ' me' : ''}`}>
                                                                    <div className="message-bubble-inner">
                                                                        {/* <div className="message-avatar"><img src="images/user-avatar-small-03.jpg" alt /></div> */}
                                                                        {
                                                                            (() => {
                                                                                let image;
                                                                                if (auth_data?.id == ch.from) {
                                                                                    image = auth_data?.profile_pic
                                                                                } else {
                                                                                    image = users?.find((usr) => { return usr.id == chatId }).profile_pic
                                                                                }
                                                                                return <div className="message-avatar">
                                                                                    {image == null ? <img src="images/user-avatar-placeholder.png" /> : <img src={`https://works.demo-customproject.com/admin/backend/public/uploads/users/${image}`} alt />}
                                                                                </div>
                                                                            })()
                                                                        }
                                                                        <div className="message-text">
                                                                            <p>{ch.message}</p>
                                                                            <i>
                                                                                <Moment format="hh:mm">{new Date(ch.created_at)}</Moment>
                                                                            </i>
                                                                        </div>
                                                                    </div>
                                                                    <div className="clearfix" />
                                                                </div>
                                                            }
                                                        })
                                                }
                                                <div className='loadmore gap-2' onClick={() => { getAllMsg(chatId, limit + 20); setLimit(limit + 20) }}>Load More Chats <span class="icon-feather-refresh-ccw"></span></div>
                                            </div>
                                            <div className="message-reply">
                                                <textarea cols={1} rows={1} onChange={e => setMessage(e.target.value)} placeholder="Your Message" data-autoresize defaultValue={message} />
                                                <button onClick={SendMessage} disable={message === null || message === '' ? 'true' : 'false'} className="button ripple-effect">Send</button>
                                            </div>
                                        </div> }
                                    </div>
                                </div>}
                                <Footer />
                            </div>
                        </div>
                    </div>
                </div>
                <Popup />
            </div>
        </div>
    )
}

export default Messages
