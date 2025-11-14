import React from 'react'
import Footer from '../components/Footer'
import Header from '../components/Header'
import SideBar from '../components/SideBar'
import { Link } from 'react-router-dom'


function ManageTasks() {
  return (
<div>
  {/* Wrapper */}
  <div id="wrapper">
   <Header/>
    <div className="clearfix" />
    <div className="dashboard-container">
      <SideBar/>
      <div className="dashboard-content-container" data-simplebar>
        <div className="dashboard-content-inner">
          <div className="dashboard-headline">
            <h3>Manage Tasks</h3>
            <nav id="breadcrumbs" className="dark">
              <ul>
                  <li><Link to="/dashboard/">Dashboard</Link></li>
                <li>Manage Tasks</li>
              </ul>
            </nav>
          </div>
          <div className="row">
            <div className="col-xl-12">
              <div className="dashboard-box margin-top-0">
                <div className="headline">
                  <h3><i className="icon-material-outline-assignment" /> My Tasks</h3>
                </div>
                <div className="content">
                  <ul className="dashboard-box-list review-box-list">
                    <li>
                      <div className="job-listing width-adjustment">
                        <div className="job-listing-details">
                          <div className="job-listing-description">
                            <h3 className="job-listing-title"><a href="javascript:void(0);">Design a Landing
                                Page</a> <span className="dashboard-status-button yellow">Expiring</span>
                            </h3>
                            <div className="job-listing-footer">
                              <ul>
                                <li><i className="icon-material-outline-access-time" /> 23
                                  hours left</li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                      <ul className="dashboard-task-info">
                        <li><strong>3</strong><span>Bids</span></li>
                        <li><strong>$22</strong><span>Avg. Bid</span></li>
                        <li><strong>$15 - $30</strong><span>Hourly Rate</span></li>
                      </ul>
                      <div className="buttons-to-right always-visible">
                        <Link to="/dashboard/manage-bidders/" className="button ripple-effect"><i className="icon-material-outline-supervisor-account" /> Manage
                          Bidders <span className="button-info">3</span></Link>
                        <a href="javascript:void(0);" className="button gray ripple-effect ico" title="Edit" data-tippy-placement="top"><i className="icon-feather-edit" /></a>
                        <a href="javascript:void(0);" className="button gray ripple-effect ico" title="Remove" data-tippy-placement="top"><i className="icon-feather-trash-2" /></a>
                      </div>
                    </li>
                    <li>
                      <div className="job-listing width-adjustment">
                        <div className="job-listing-details">
                          <div className="job-listing-description">
                            <h3 className="job-listing-title"><a href="javascript:void(0);">Car Parking System -
                                Desktop Application</a>
                            </h3>
                            <div className="job-listing-footer">
                              <ul>
                                <li><i className="icon-material-outline-access-time" /> 5
                                  days, 12 hours left</li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                      <ul className="dashboard-task-info">
                        <li><strong>1</strong><span>Bids</span></li>
                        <li><strong>$3,200</strong><span>Avg. Bid</span></li>
                        <li><strong>$2,500 - $4,500</strong><span>Fixed Price</span></li>
                      </ul>
                      <div className="buttons-to-right always-visible">
                        <Link to="/dashboard/manage-bidders/" className="button ripple-effect"><i className="icon-material-outline-supervisor-account" /> Manage
                          Bidders <span className="button-info">1</span></Link>
                        <a href="javascript:void(0);" className="button gray ripple-effect ico" title="Edit" data-tippy-placement="top"><i className="icon-feather-edit" /></a>
                        <a href="javascript:void(0);" className="button gray ripple-effect ico" title="Remove" data-tippy-placement="top"><i className="icon-feather-trash-2" /></a>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        <Footer/>
        </div>
      </div>
    </div>
  </div>
</div>

  )
}

export default ManageTasks
