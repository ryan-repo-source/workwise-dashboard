import React from 'react'
import Footer from '../components/Footer'
import Header from '../components/Header'
import SideBar from '../components/SideBar'
import { Link } from 'react-router-dom'


function MyActiveBids() {
  return (
<div>
  <div id="wrapper">
    <Header/>
    <div className="clearfix" />
    <div className="dashboard-container">
      <SideBar/>
      <div className="dashboard-content-container" data-simplebar>
        <div className="dashboard-content-inner">
          <div className="dashboard-headline">
            <h3>My Active Bids</h3>
            <nav id="breadcrumbs" className="dark">
              <ul>
                  <li><Link to="/dashboard/">Dashboard</Link></li>
                <li>My Active Bids</li>
              </ul>
            </nav>
          </div>
          <div className="row">
            <div className="col-xl-12">
              <div className="dashboard-box margin-top-0">
                <div className="headline">
                  <h3><i className="icon-material-outline-gavel" /> Bids List</h3>
                </div>
                <div className="content">
                  <ul className="dashboard-box-list review-box-list">
                    <li>
                      <div className="job-listing width-adjustment">
                        <div className="job-listing-details">
                          <div className="job-listing-description">
                            <h3 className="job-listing-title"><a href="javascript:void(0);">UI/UX Designer</a>
                            </h3>
                          </div>
                        </div>
                      </div>
                      <ul className="dashboard-task-info">
                        <li><strong>$40</strong><span>Hourly Rate</span></li>
                        <li><strong>2 Days</strong><span>Delivery Time</span></li>
                      </ul>
                      <div className="buttons-to-right always-visible">
                        <a href="#small-dialog" className="popup-with-zoom-anim button dark ripple-effect ico" title="Edit Bid" data-tippy-placement="top"><i className="icon-feather-edit" /></a>
                        <a href="javascript:void(0);" className="button red ripple-effect ico" title="Cancel Bid" data-tippy-placement="top"><i className="icon-feather-trash-2" /></a>
                      </div>
                    </li>
                    <li>
                      <div className="job-listing width-adjustment">
                        <div className="job-listing-details">
                          <div className="job-listing-description">
                            <h3 className="job-listing-title"><a href="javascript:void(0);">Website Using
                                React</a></h3>
                          </div>
                        </div>
                      </div>
                      <ul className="dashboard-task-info">
                        <li><strong>$2,550</strong><span>Fixed price</span></li>
                        <li><strong>14 Days</strong><span>Delivery Time</span></li>
                      </ul>
                      <div className="buttons-to-right always-visible">
                        <a href="#small-dialog" className="popup-with-zoom-anim button dark ripple-effect ico" title="Edit Bid" data-tippy-placement="top"><i className="icon-feather-edit" /></a>
                        <a href="javascript:void(0);" className="button red ripple-effect ico" title="Cancel Bid" data-tippy-placement="top"><i className="icon-feather-trash-2" /></a>
                      </div>
                    </li>
                    <li>
                      <div className="job-listing width-adjustment">
                        <div className="job-listing-details">
                          <div className="job-listing-description">
                            <h3 className="job-listing-title"><a href="javascript:void(0);">Mobile Application
                                Using Android Development </a></h3>
                          </div>
                        </div>
                      </div>
                      <ul className="dashboard-task-info">
                        <li><strong>$3,000</strong><span>Fixed Price</span></li>
                        <li><strong>21 Days</strong><span>Delivery Time</span></li>
                      </ul>
                      <div className="buttons-to-right always-visible">
                        <a href="#small-dialog" className="popup-with-zoom-anim button dark ripple-effect ico" title="Edit Bid" data-tippy-placement="top"><i className="icon-feather-edit" /></a>
                        <a href="javascript:void(0);" className="button red ripple-effect ico" title="Cancel Bid" data-tippy-placement="top"><i className="icon-feather-trash-2" /></a>
                      </div>
                    </li>
                    <li>
                      <div className="job-listing width-adjustment">
                        <div className="job-listing-details">
                          <div className="job-listing-description">
                            <h3 className="job-listing-title"><a href="javascript:void(0);">DJango/Flask
                                Website</a></h3>
                          </div>
                        </div>
                      </div>
                      <ul className="dashboard-task-info">
                        <li><strong>$30</strong><span>Hourly Rate</span></li>
                        <li><strong>1 Day</strong><span>Delivery Time</span></li>
                      </ul>
                      <div className="buttons-to-right always-visible">
                        <a href="#small-dialog" className="popup-with-zoom-anim button dark ripple-effect ico" title="Edit Bid" data-tippy-placement="top"><i className="icon-feather-edit" /></a>
                        <a href="javascript:void(0);" className="button red ripple-effect ico" title="Cancel Bid" data-tippy-placement="top"><i className="icon-feather-trash-2" /></a>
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
  <div id="small-dialog" className="zoom-anim-dialog mfp-hide dialog-with-tabs">
    <div className="sign-in-form">
      <ul className="popup-tabs-nav">
        <li><a href="#tab">Edit Bid</a></li>
      </ul>
      <div className="popup-tabs-container">
        <div className="popup-tab-content" id="tab">
          <div className="bidding-widget">
            <span className="bidding-detail">Set your <strong>minimal hourly/day rate</strong></span>
            <div className="bidding-value">$<span id="biddingVal" /></div>
            <input className="bidding-slider" type="text" defaultValue data-slider-handle="custom" data-slider-currency="$" data-slider-min={10} data-slider-max={60} data-slider-value={40} data-slider-step={1} data-slider-tooltip="hide" />
            <span className="bidding-detail margin-top-30">Set your <strong>delivery time</strong></span>
            <div className="bidding-fields">
              <div className="bidding-field">
                <div className="qtyButtons with-border">
                  <div className="qtyDec" />
                  <input type="text" name="qtyInput" defaultValue={2} />
                  <div className="qtyInc" />
                </div>
              </div>
              <div className="bidding-field">
                <select className="selectpicker default with-border">
                  <option selected>Days</option>
                  <option>Hours</option>
                </select>
              </div>
            </div>
          </div>
          <button className="button full-width button-sliding-icon ripple-effect" type="submit">Save Changes <i className="icon-material-outline-arrow-right-alt" /></button>
        </div>
      </div>
    </div>
  </div>
</div>

  )
}

export default MyActiveBids
