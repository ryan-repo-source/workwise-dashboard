import React, { useEffect } from 'react'
import Header from '../components/Header'
import SideBar from '../components/SideBar'
import Footer from '../components/Footer'
import { Link } from 'react-router-dom'

function Reviews() {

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
                            <h3>Reviews</h3>
                            <nav id="breadcrumbs" className="dark">
                            <ul>
                            <li><Link to="/dashboard/">Dashboard</Link></li>
                                <li>Reviews</li>
                            </ul>
                            </nav>
                        </div>
                        <div className="row">
                            <div className="col-xl-12">
                            <div className="dashboard-box margin-top-0">
                                <div className="headline">
                                <h3><i className="icon-material-outline-business" /> Rate Employers</h3>
                                </div>
                                <div className="content">
                                <ul className="dashboard-box-list review-box-list">
                                    <li>
                                    <div className="boxed-list-item">
                                        <div className="item-content">
                                        <h4>XYZ Company</h4>
                                        <span className="company-not-rated margin-bottom-5">Not Rated</span>
                                        </div>
                                    </div>
                                    <a href="#small-dialog-2" className="popup-with-zoom-anim button ripple-effect margin-top-5 margin-bottom-10"><i className="icon-material-outline-thumb-up" /> Leave a Review</a>
                                    </li>
                                    <li>
                                    <div className="boxed-list-item">
                                        <div className="item-content">
                                        <h4>ABC Company</h4>
                                        <span className="company-not-rated margin-bottom-5">Not Rated</span>
                                        </div>
                                    </div>
                                    <a href="#small-dialog-2" className="popup-with-zoom-anim button ripple-effect margin-top-5 margin-bottom-10"><i className="icon-material-outline-thumb-up" /> Leave a Review</a>
                                    </li>
                                    <li>
                                    <div className="boxed-list-item">
                                        <div className="item-content">
                                        <h4>XYZ Company</h4>
                                        <div className="item-details margin-top-10">
                                            <div className="star-rating" data-rating={5.0} />
                                            <div className="detail-item"><i className="icon-material-outline-date-range" /> August
                                            2023
                                            </div>
                                        </div>
                                        <div className="item-description">
                                            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nam
                                            doloremque nulla sapiente velit magnam labore odio fugiat
                                            cupiditate fugit est omnis dignissimos nesciunt neque error
                                            architecto cum, voluptatum, delectus iusto!
                                            </p>
                                        </div>
                                        </div>
                                    </div>
                                    <a href="#small-dialog-1" className="popup-with-zoom-anim button gray ripple-effect margin-top-5 margin-bottom-10"><i className="icon-feather-edit" /> Edit Review</a>
                                    </li>
                                    <li>
                                    <div className="boxed-list-item">
                                        <div className="item-content">
                                        <h4>ABC Company</h4>
                                        <div className="item-details margin-top-10">
                                            <div className="star-rating" data-rating={5.0} />
                                            <div className="detail-item"><i className="icon-material-outline-date-range" /> August
                                            2023
                                            </div>
                                        </div>
                                        <div className="item-description">
                                            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nam
                                            doloremque nulla sapiente velit.
                                            </p>
                                        </div>
                                        </div>
                                    </div>
                                    <a href="#small-dialog-1" className="popup-with-zoom-anim button gray ripple-effect margin-top-5 margin-bottom-10"><i className="icon-feather-edit" /> Edit Review</a>
                                    </li>
                                </ul>
                                </div>
                            </div>
                            <div className="clearfix" />
                            <div className="pagination-container margin-top-40 margin-bottom-0">
                                <nav className="pagination">
                                <ul>
                                    <li><Link to="" className="ripple-effect current-page">1</Link>
                                    </li>
                                    <li><Link to="#" className="ripple-effect">2</Link></li>
                                    <li><Link to="#" className="ripple-effect">3</Link></li>
                                    <li className="pagination-arrow"><Link to="#" className="ripple-effect"><i className="icon-material-outline-keyboard-arrow-right" /></Link></li>
                                </ul>
                                </nav>
                            </div>
                            <div className="clearfix" />
                            </div>
                            <div className="col-xl-12">
                            <div className="dashboard-box margin-top-0">
                                <div className="headline">
                                <h3><i className="icon-material-outline-face" /> Rate Freelancers</h3>
                                </div>
                                <div className="content">
                                <ul className="dashboard-box-list review-box-list">
                                    <li>
                                    <div className="boxed-list-item">
                                        <div className="item-content">
                                        <h4>John Smith</h4>
                                        <span className="company-not-rated margin-bottom-5">Not Rated</span>
                                        </div>
                                    </div>
                                    <a href="#small-dialog-2" className="popup-with-zoom-anim button ripple-effect margin-top-5 margin-bottom-10"><i className="icon-material-outline-thumb-up" /> Leave a Review</a>
                                    </li>
                                    <li>
                                    <div className="boxed-list-item">
                                        <div className="item-content">
                                        <h4>Jennifer Auguste</h4>
                                        <div className="item-details margin-top-10">
                                            <div className="star-rating" data-rating={5.0} />
                                            <div className="detail-item"><i className="icon-material-outline-date-range" /> August
                                            2019</div>
                                        </div>
                                        <div className="item-description">
                                            <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit.</p>
                                        </div>
                                        </div>
                                    </div>
                                    <a href="#small-dialog-1" className="popup-with-zoom-anim button gray ripple-effect margin-top-5 margin-bottom-10"><i className="icon-feather-edit" /> Edit Review</a>
                                    </li>
                                </ul>
                                </div>
                            </div>
                            <div className="clearfix" />
                            <div className="pagination-container margin-top-40 margin-bottom-0">
                                <nav className="pagination">
                                <ul>
                                    <li><Link to="" className="ripple-effect current-page">1</Link>
                                    </li>
                                    <li><Link to="" className="ripple-effect">2</Link></li>
                                    <li><Link to="" className="ripple-effect">3</Link></li>
                                    <li className="pagination-arrow"><Link to="" className="ripple-effect"><i className="icon-material-outline-keyboard-arrow-right" /></Link></li>
                                </ul>
                                </nav>
                            </div>
                            <div className="clearfix" />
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
                </ul>
                <div className="popup-tabs-container">
                    <div className="popup-tab-content" id="tab1">
                    <div className="welcome-text">
                        <h3>Change Review</h3>
                        <span>Rate <a href="#">John Smith</a> for the project <a href="#">JAVA Web Development</a>
                        </span>
                    </div>
                    <form method="post" id="change-review-form">
                        <div className="feedback-yes-no">
                        <strong>Was this delivered on budget?</strong>
                        <div className="radio">
                            <input id="radio-rating-1" name="radio" type="radio" defaultChecked />
                            <label htmlFor="radio-rating-1"><span className="radio-label" /> Yes</label>
                        </div>
                        <div className="radio">
                            <input id="radio-rating-2" name="radio" type="radio" />
                            <label htmlFor="radio-rating-2"><span className="radio-label" /> No</label>
                        </div>
                        </div>
                        <div className="feedback-yes-no">
                        <strong>Was this delivered on time?</strong>
                        <div className="radio">
                            <input id="radio-rating-3" name="radio2" type="radio" defaultChecked />
                            <label htmlFor="radio-rating-3"><span className="radio-label" /> Yes</label>
                        </div>
                        <div className="radio">
                            <input id="radio-rating-4" name="radio2" type="radio" />
                            <label htmlFor="radio-rating-4"><span className="radio-label" /> No</label>
                        </div>
                        </div>
                        <div className="feedback-yes-no">
                        <strong>Your Rating</strong>
                        <div className="leave-rating">
                            <input type="radio" name="rating" id="rating-1" defaultValue={1} defaultChecked />
                            <label htmlFor="rating-1" className="icon-material-outline-star" />
                            <input type="radio" name="rating" id="rating-2" defaultValue={2} />
                            <label htmlFor="rating-2" className="icon-material-outline-star" />
                            <input type="radio" name="rating" id="rating-3" defaultValue={3} />
                            <label htmlFor="rating-3" className="icon-material-outline-star" />
                            <input type="radio" name="rating" id="rating-4" defaultValue={4} />
                            <label htmlFor="rating-4" className="icon-material-outline-star" />
                            <input type="radio" name="rating" id="rating-5" defaultValue={5} />
                            <label htmlFor="rating-5" className="icon-material-outline-star" />
                        </div>
                        <div className="clearfix" />
                        </div>
                        <textarea className="with-border" placeholder="Comment" name="message" id="message" cols={7} required defaultValue={"Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nam doloremque nulla sapiente velit"} />
                    </form>
                    <button className="button full-width button-sliding-icon ripple-effect" type="submit" form="change-review-form">Save Changes <i className="icon-material-outline-arrow-right-alt" /></button>
                    </div>
                </div>
                </div>
            </div>
            <div id="small-dialog-2" className="zoom-anim-dialog mfp-hide dialog-with-tabs">
                <div className="sign-in-form">
                <ul className="popup-tabs-nav">
                </ul>
                <div className="popup-tabs-container">
                    <div className="popup-tab-content" id="tab2">
                    <div className="welcome-text">
                        <h3>Leave a Review</h3>
                        <span>Rate <a href="#">Jennifer Auguste</a> for the project <a href="#">Creating UI/UX using
                            HTML CSS</a> </span>
                    </div>
                    <form method="post" id="leave-review-form">
                        <div className="feedback-yes-no">
                        <strong>Was this delivered on budget?</strong>
                        <div className="radio">
                            <input id="radio-1" name="radio" type="radio" required />
                            <label htmlFor="radio-1"><span className="radio-label" /> Yes</label>
                        </div>
                        <div className="radio">
                            <input id="radio-2" name="radio" type="radio" required />
                            <label htmlFor="radio-2"><span className="radio-label" /> No</label>
                        </div>
                        </div>
                        <div className="feedback-yes-no">
                        <strong>Was this delivered on time?</strong>
                        <div className="radio">
                            <input id="radio-3" name="radio2" type="radio" required />
                            <label htmlFor="radio-3"><span className="radio-label" /> Yes</label>
                        </div>
                        <div className="radio">
                            <input id="radio-4" name="radio2" type="radio" required />
                            <label htmlFor="radio-4"><span className="radio-label" /> No</label>
                        </div>
                        </div>
                        <div className="feedback-yes-no">
                        <strong>Your Rating</strong>
                        <div className="leave-rating">
                            <input type="radio" name="rating" id="rating-radio-1" defaultValue={1} required />
                            <label htmlFor="rating-radio-1" className="icon-material-outline-star" />
                            <input type="radio" name="rating" id="rating-radio-2" defaultValue={2} required />
                            <label htmlFor="rating-radio-2" className="icon-material-outline-star" />
                            <input type="radio" name="rating" id="rating-radio-3" defaultValue={3} required />
                            <label htmlFor="rating-radio-3" className="icon-material-outline-star" />
                            <input type="radio" name="rating" id="rating-radio-4" defaultValue={4} required />
                            <label htmlFor="rating-radio-4" className="icon-material-outline-star" />
                            <input type="radio" name="rating" id="rating-radio-5" defaultValue={5} required />
                            <label htmlFor="rating-radio-5" className="icon-material-outline-star" />
                        </div>
                        <div className="clearfix" />
                        </div>
                        <textarea className="with-border" placeholder="Write a review" name="message2" id="message2" cols={7} required defaultValue={""} />
                    </form>
                    <button className="button full-width button-sliding-icon ripple-effect" type="submit" form="leave-review-form">Leave a Review <i className="icon-material-outline-arrow-right-alt" /></button>
                    </div>
                </div>
                </div>
            </div>
        </div>

  )
}

export default Reviews
