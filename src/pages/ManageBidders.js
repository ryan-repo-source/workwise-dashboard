import React from 'react'
import Footer from '../components/Footer'
import Header from '../components/Header'
import SideBar from '../components/SideBar'
import { Link } from 'react-router-dom'


function ManageBidders() {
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
            <h3>Manage Bidders</h3>
            <span className="margin-top-7">Bids for <a href="javascript:void(0);">Car Parking System -
                Desktop Application</a></span>
            <nav id="breadcrumbs" className="dark">
              <ul>
                  <li><Link to="/dashboard/">Dashboard</Link></li>
                <li>Manage Bidders</li>
              </ul>
            </nav>
          </div>
          <div className="row">
            <div className="col-xl-12">
              <div className="dashboard-box margin-top-0">
                <div className="headline">
                  <h3><i className="icon-material-outline-supervisor-account" /> 3 Bidders</h3>
                  <div className="sort-by">
                    <select className="selectpicker hide-tick">
                      <option>Highest First</option>
                      <option>Lowest First</option>
                      <option>Fastest First</option>
                    </select>
                  </div>
                </div>
                <div className="content">
                  <ul className="dashboard-box-list review-box-list">
                    <li>
                      <div className="freelancer-overview manage-candidates">
                        <div className="freelancer-overview-inner">
                          <div className="freelancer-avatar">
                            <div className="veri-badge"><img src="images/verified-badge.png" alt /></div>
                            <a href="javascript:void(0);"><img src="images/user-avatar-big-01.jpg" alt /></a>
                          </div>
                          <div className="freelancer-name">
                            <h4><a href="javascript:void(0);">John Smith <img className="flag" src="images/flags/gb.svg" alt title="Germany" data-tippy-placement="top" /></a></h4>
                            <span className="freelancer-detail-item"><a href="mailto:john@example.com"><i className="icon-feather-mail" />
                                john@example.com</a></span>
                            <div className="freelancer-rating">
                              <div className="star-rating" data-rating={5.0} />
                            </div>
                            <ul className="dashboard-task-info bid-info">
                              <li><strong>$3,200</strong><span>Fixed Price</span></li>
                              <li><strong>14 Days</strong><span>Delivery Time</span></li>
                            </ul>
                            <div className="buttons-to-right always-visible margin-top-25 margin-bottom-0">
                              <a href="#small-dialog-1" className="popup-with-zoom-anim button ripple-effect"><i className="icon-material-outline-check" /> Accept
                                Offer</a>
                              <a href="#small-dialog-2" className="popup-with-zoom-anim button dark ripple-effect"><i className="icon-feather-mail" /> Send Message</a>
                              <a href="javascript:void(0);" className="button gray ripple-effect ico" title="Remove Bid" data-tippy-placement="top"><i className="icon-feather-trash-2" /></a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div className="freelancer-overview manage-candidates">
                        <div className="freelancer-overview-inner">
                          <div className="freelancer-avatar">
                            <a href="javascript:void(0);"><img src="images/user-avatar-placeholder.png" alt /></a>
                          </div>
                          <div className="freelancer-name">
                            <h4><a href="javascript:void(0);">Gilbert Allanis <img className="flag" src="images/flags/sk.svg" alt title="Slovakia" data-tippy-placement="top" /></a>
                            </h4>
                            <span className="freelancer-detail-item"><a href="mailto:gilbert@example.com"><i className="icon-feather-mail" />
                                gilbert@example.com</a></span>
                            <span className="freelancer-detail-item"><a href="tel:+(+421)
															123-456-789"><i className="icon-feather-phone" /> (+421)
                                123-456-789</a></span>
                            <br />
                            <span className="company-not-rated">Minimum of 3 votes
                              required</span>
                            <ul className="dashboard-task-info bid-info">
                              <li><strong>$2,800</strong><span>Fixed Price</span></li>
                              <li><strong>18 Days</strong><span>Delivery Time</span></li>
                            </ul>
                            <div className="buttons-to-right always-visible margin-top-25 margin-bottom-0">
                              <a href="#small-dialog-1" className="popup-with-zoom-anim button ripple-effect"><i className="icon-material-outline-check" /> Accept
                                Offer</a>
                              <a href="#small-dialog-2" className="popup-with-zoom-anim button dark ripple-effect"><i className="icon-feather-mail" /> Send Message</a>
                              <a href="javascript:void(0);" className="button gray ripple-effect ico" title="Remove Bid" data-tippy-placement="top"><i className="icon-feather-trash-2" /></a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div className="freelancer-overview manage-candidates">
                        <div className="freelancer-overview-inner">
                          <div className="freelancer-avatar">
                            <div className="verified-badge" />
                            <a href="javascript:void(0);"><img src="images/user-avatar-placeholder.png" alt /></a>
                          </div>
                          <div className="freelancer-name">
                            <h4><a href="javascript:void(0);">Eden Stark<img className="flag" src="images/flags/pl.svg" alt title="Poland" data-tippy-placement="top" /></a></h4>
                            <span className="freelancer-detail-item"><a href="mailto:eden@example.com"><i className="icon-feather-mail" />
                                eden@example.com</a></span>
                            <span className="freelancer-detail-item"><a href="tel:+(+48) 123-456-789"><i className="icon-feather-phone" /> (+48)
                                123-456-789</a></span>
                            <div className="freelancer-rating">
                              <div className="star-rating" data-rating={5.0} />
                            </div>
                            <ul className="dashboard-task-info bid-info">
                              <li><strong>$2,700</strong><span>Fixed Price</span></li>
                              <li><strong>30 Days</strong><span>Delivery Time</span></li>
                            </ul>
                            <div className="buttons-to-right always-visible margin-top-25 margin-bottom-0">
                              <a href="#small-dialog-1" className="popup-with-zoom-anim button ripple-effect"><i className="icon-material-outline-check" /> Accept
                                Offer</a>
                              <a href="#small-dialog-2" className="popup-with-zoom-anim button dark ripple-effect"><i className="icon-feather-mail" /> Send Message</a>
                              <a href="javascript:void(0);" className="button gray ripple-effect ico" title="Remove Bid" data-tippy-placement="top"><i className="icon-feather-trash-2" /></a>
                            </div>
                          </div>
                        </div>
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
  <div id="small-dialog-1" className="zoom-anim-dialog mfp-hide dialog-with-tabs">
    <div className="sign-in-form">
      <ul className="popup-tabs-nav">
        <li><a href="#tab1">Accept Offer</a></li>
      </ul>
      <div className="popup-tabs-container">
        <div className="popup-tab-content" id="tab">
          <div className="welcome-text">
            <h3>Accept Offer From Job</h3>
            <div className="bid-acceptance margin-top-15">
              $3200
            </div>
          </div>
          <form id="terms">
            <div className="radio">
              <input id="radio-1" name="radio" type="radio" required />
              <label htmlFor="radio-1"><span className="radio-label" /> I have read and agree to the Terms
                and Conditions</label>
            </div>
          </form>
          <button className="margin-top-15 button full-width button-sliding-icon ripple-effect" type="submit" form="terms">Accept <i className="icon-material-outline-arrow-right-alt" /></button>
        </div>
      </div>
    </div>
  </div>
  <div id="small-dialog-2" className="zoom-anim-dialog mfp-hide dialog-with-tabs">
    <div className="sign-in-form">
      <ul className="popup-tabs-nav">
        <li><a href="#tab2">Send Message</a></li>
      </ul>
      <div className="popup-tabs-container">
        <div className="popup-tab-content" id="tab2">
          <div className="welcome-text">
            <h3>Direct Message To John</h3>
          </div>
          <form method="post" id="send-pm">
            <textarea name="textarea" cols={10} placeholder="Message" className="with-border" required defaultValue={""} />
          </form>
          <button className="button full-width button-sliding-icon ripple-effect" type="submit" form="send-pm">Send <i className="icon-material-outline-arrow-right-alt" /></button>
        </div>
      </div>
    </div>
  </div>
</div>

  )
}

export default ManageBidders
