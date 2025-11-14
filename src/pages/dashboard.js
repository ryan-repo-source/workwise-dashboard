import React, { useEffect, useState } from 'react'
import Footer from '../components/Footer'
import Header from '../components/Header'
import SideBar from '../components/SideBar'
import Popup from '../components/Popup'
import { useProductContext } from '../context/productcontext'
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

function Dashboard() {
    const { auth_data, jobs, jobs_applied, credits, records } = useProductContext();
    // console.log(
    //     new Date(records[0]?.created_at).getMonth()
    // )
    ChartJS.register(
        CategoryScale,
        LinearScale,
        PointElement,
        LineElement,
        Title,
        Tooltip,
        Legend
    );
    const [moth, setMonth] = useState([]);
    const [data, setData] = useState([]);
    const [nmbrr, SetNumbr] = useState(6);

    const months = [
        'January',
        'February',
        'March',
        'April',
        'May',
        'June',
        'July',
        'August',
        'September',
        'October',
        'November',
        'December',
    ];

    function addMonths(date, months) {
        date.setMonth(date.getMonth() + months);
        return date;
    }
    const RCD = (month) => {
        let nmbt = new Date(addMonths(new Date(), (-month))).getMonth();
        let mnth_arr = [];
        let mnth_rcrd = [];
        for (let i = 0; i < month; i++, nmbt++) {
            mnth_arr.push(months[nmbt]);
            let rdgfg = records?.filter((itm) => {
                return new Date(itm.created_at).getMonth() === nmbt
            }).length
            mnth_rcrd.push(rdgfg)
            if (nmbt === 11) {
                nmbt = 0;
            }
        }
        setMonth(mnth_arr);
        setData(mnth_rcrd)

    }

    const options = {

        layout: {
            padding: 10,
        },

        legend: { display: false },
        title: { display: false },

        scales: {
            yAxes: [{
                scaleLabel: {
                    display: false
                },
                gridLines: {
                    borderDash: [6, 10],
                    color: "#d8d8d8",
                    lineWidth: 1,
                },
            }],
            xAxes: [{
                scaleLabel: { display: false },
                gridLines: { display: false },
            }],
        },
        tooltips: {
            backgroundColor: '#333',
            titleFontSize: 13,
            titleFontColor: '#fff',
            bodyFontColor: '#fff',
            bodyFontSize: 13,
            displayColors: false,
            xPadding: 10,
            yPadding: 10,
            intersect: false
        }
    }
    const data_chart = {
        labels: moth,
        datasets: [{
            label: "Job application",
            backgroundColor: 'rgba(59,139,191,0.08)',
            borderColor: '#3B8BBF',
            borderWidth: "3",
            data: data,
            pointRadius: 5,
            pointHoverRadius: 5,
            pointHitRadius: 10,
            pointBackgroundColor: "#fff",
            pointHoverBackgroundColor: "#fff",
            pointBorderWidth: "2",
        }]
    }

    useEffect(() => {
        RCD(nmbrr);
    }, [records, nmbrr])
    return (
        <div>
            <div id="wrapper">
                <Header />
                <div className="clearfix" />
                <div className="dashboard-container">
                    <SideBar />
                    {jobs === null && jobs_applied === null || credits === null ? <div className="dashboard-content-container" data-simplebar>
                        <div className='Loading'></div>
                    </div> : <div className="dashboard-content-container" data-simplebar>
                        <div className="dashboard-content-inner">
                            <div className="dashboard-headline">
                                <h3>Hey, {auth_data.first_name}!</h3>
                                <span>We are glad to see you again!</span>
                                <nav id="breadcrumbs" className="dark">
                                    <ul>
                                        <li>Dashboard</li>
                                    </ul>
                                </nav>
                            </div>
                            {auth_data.role == 2 ? <div className="fun-facts-container">
                                <div className="fun-fact" data-fun-fact-color="#36bd78">
                                    <div className="fun-fact-text">
                                        <span>All Job Post</span>
                                        <h4>{jobs.length}</h4>
                                    </div>
                                    <div className="fun-fact-icon"><i className="fas fa-briefcase" /></div>
                                </div>
                                <div className="fun-fact" data-fun-fact-color="#b81b7f">
                                    <div className="fun-fact-text">
                                        <span>Active Jobs</span>
                                        <h4>{jobs.filter((itm) => { return itm.status === 'open' || itm.status === 'expiring' }).length}</h4>
                                    </div>
                                    <div className="fun-fact-icon"><i className="fas fa-tasks-alt" /></div>
                                </div>
                                <div className="fun-fact" data-fun-fact-color="#efa80f">
                                    <div className="fun-fact-text">
                                        <span>Closed Jobs</span>
                                        <h4>{jobs.filter((itm) => { return itm.status === 'closed' }).length}</h4>
                                    </div>
                                    <div className="fun-fact-icon"><i className="fad fa-file-times"></i></div>
                                </div>
                                <div className="fun-fact" data-fun-fact-color="#efa80f">
                                    <div className="fun-fact-text">
                                        <span>Credit Jobs Post</span>
                                        <h4>{credits == '~' ? 'Unlimited' : credits}</h4>
                                    </div>
                                    <div className="fun-fact-icon"><i class="fad fa-paper-plane"></i></div>
                                </div>
                            </div>
                                : <div className="fun-facts-container">
                                    <div className="fun-fact" data-fun-fact-color="#36bd78">
                                        <div className="fun-fact-text">
                                            <span>Total Applied Jobs</span>
                                            <h4>{jobs_applied.length}</h4>
                                        </div>
                                        <div className="fun-fact-icon"><i className="fas fa-briefcase" /></div>
                                    </div>
                                    <div className="fun-fact" data-fun-fact-color="#b81b7f">
                                        <div className="fun-fact-text">
                                            <span>Active Applied Jobs</span>
                                            <h4>{jobs_applied.filter((itm) => { return itm.status === 'open' || itm.status === 'expiring' }).length}</h4>
                                        </div>
                                        <div className="fun-fact-icon"><i className="fas fa-tasks-alt" /></div>
                                    </div>
                                    <div className="fun-fact" data-fun-fact-color="#efa80f">
                                        <div className="fun-fact-text">
                                            <span>Closed Applied Jobs</span>
                                            <h4>{jobs_applied.filter((itm) => { return itm.status === 'closed' }).length}</h4>
                                        </div>
                                        <div className="fun-fact-icon"><i className="fas fa-file-check" /></div>
                                    </div>
                                </div>}
                            <div className="row justify-content-center">
                                <div className="col-xl-10">
                                    <div className="dashboard-box main-box-in-row">
                                        <div className="headline">
                                            <h3><i className="icon-feather-bar-chart-2" /> Your Application Chart</h3>
                                            <div className="sort-by">
                                                <select onChange={(e) => { SetNumbr(e.target.value) }} className="selectpicker hide-tick h-100">
                                                    <option value={6}>Last 6 Months</option>
                                                    <option value={11}>Last 12 Months</option>
                                                </select>
                                            </div>
                                        </div>
                                        <div className="content">
                                            <div className="chart">
                                                {/* {console.log(chart_data)} */}
                                                {data.length !== 0 && <Line options={options} data={data_chart} />}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {/* <div className="col-xl-4">
                                    <div className="dashboard-box child-box-in-row">
                                        <div className="headline">
                                            <h3><i className="icon-material-outline-note-add" /> Notes</h3>
                                        </div>
                                        <div className="content with-padding">
                                            <div className="dashboard-note">
                                                <p>Meeting with candidate at 3pm who applied for Bilingual Event Support
                                                    Specialist</p>
                                                <div className="note-footer">
                                                    <span className="note-priority high">High Priority</span>
                                                    <div className="note-buttons">
                                                        <a href="#" title="Edit" data-tippy-placement="top"><i className="icon-feather-edit" /></a>
                                                        <a href="#" title="Remove" data-tippy-placement="top"><i className="icon-feather-trash-2" /></a>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="dashboard-note">
                                                <p>Extend premium plan for next month</p>
                                                <div className="note-footer">
                                                    <span className="note-priority low">Low Priority</span>
                                                    <div className="note-buttons">
                                                        <a href="#" title="Edit" data-tippy-placement="top"><i className="icon-feather-edit" /></a>
                                                        <a href="#" title="Remove" data-tippy-placement="top"><i className="icon-feather-trash-2" /></a>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="dashboard-note">
                                                <p>Send payment to David Peterson</p>
                                                <div className="note-footer">
                                                    <span className="note-priority medium">Medium Priority</span>
                                                    <div className="note-buttons">
                                                        <a href="#" title="Edit" data-tippy-placement="top"><i className="icon-feather-edit" /></a>
                                                        <a href="#" title="Remove" data-tippy-placement="top"><i className="icon-feather-trash-2" /></a>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="add-note-button">
                                            <a href="#small-dialog" className="popup-with-zoom-anim button full-width button-sliding-icon">Add Note <i className="icon-material-outline-arrow-right-alt" /></a>
                                        </div>
                                    </div>
                                </div> */}
                            </div>
                            <Footer />
                        </div>
                    </div>}
                </div>
            </div>
            <Popup />
        </div>
    )
}

export default Dashboard
