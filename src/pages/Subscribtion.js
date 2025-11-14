import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import SideBar from '../components/SideBar'
import Footer from '../components/Footer'
import { Link } from 'react-router-dom'
import { useProductContext } from '../context/productcontext'
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import CheckoutForm from "./CheckoutForm";
import axios from 'axios'
import secureLocalStorage from 'react-secure-storage'

const stripePromise = loadStripe("pk_test_51OaGhpKwjpXwQhPdv8rgxnNg7Pj8AFfUbC262RTxKVJBdTnbPLrilcPb9RlhSxraQABoaZkSq2tJqBfjAz7Ed62x00Nc6ync8L");

const Subscribtion = () => {
    const [packID, setPackID] = useState(null);
    const { pricing, auth_data, subscription } = useProductContext();
    if (auth_data.role != 2) {
        window.location.replace('/dashboard/')
    }

    const CancelSUBS = (e, packID) => {
        e.preventDefault();
        if (window.confirm('Are you sure you want cancel the subscription') === true) {
            axios.post(`https://works.demo-customproject.com:4002/cancel-subscription`, { packID: packID }, { headers: { 'Auth': secureLocalStorage.getItem('accessToken') } }).then((res) => {
                console.log(res)
                window.location.reload();
            })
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
                        <div className="dashboard-content-inner">
                            <div className="dashboard-headline">
                                <h3>Subscription</h3>
                                <nav id="breadcrumbs" className="dark">
                                    <ul>
                                        <li><Link to="/dashboard/">Dashboard</Link></li>
                                        <li>Subscription</li>
                                    </ul>
                                </nav>
                            </div>
                            <div className="row">
                                {
                                    pricing === null || subscription == null ? <div className='Loading w-100'></div> : pricing.map((prc) => {
                                        return <div className="col-lg-3 col-md-6 col-sm-6 mt-4">
                                            {
                                                subscription.status === 'none' ? <div className="pricing-inner-txt">
                                                    <h3 className="mb-0">{prc.title}</h3>
                                                    <p>you can post <span>{prc.credit === '~' ? 'Unlimited' : prc.credit}</span> jobs each month</p>
                                                    <h5 className="in-euro"><sup>$</sup>{prc.price}<sub> /{prc.duration == 0 ? "week" : (prc.duration == 1 ? "Month" : "Year")}</sub></h5>
                                                    <Link to='' onClick={(e) => { e.preventDefault(); setPackID(prc.packID) }} className="pric-equi">{prc.buttonText}</Link>
                                                </div> : <div className="pricing-inner-txt">
                                                    {subscription.items.data[0].price.id === prc.packID ?
                                                        <>
                                                            {
                                                                subscription.status == 'active' ? <h6>Activated</h6> : <h6 style={{ background: '#acacac' }}>{subscription.status.replace("_", " ")}</h6>
                                                            }
                                                        </>
                                                        : false}
                                                    <h3 className="mb-0">{prc.title}</h3>
                                                    <p>you can post <span>{prc.credit === '~' ? 'Unlimited' : prc.credit}</span> jobs each month</p>
                                                    <h5 className="in-euro"><sup>$</sup>{prc.price}<sub> /{prc.duration == 0 ? "week" : (prc.duration == 1 ? "Month" : "Year")}</sub></h5>
                                                    {subscription.items.data[0].price.id === prc.packID && subscription.status == 'active' ? <a href='' className="pric-equi cancl" onClick={(e) => { CancelSUBS(e, subscription.id) }}> Cancel</a> : <Link to='' onClick={(e) => { e.preventDefault(); setPackID(prc.packID) }} className="pric-equi">{prc.buttonText}</Link>}
                                                </div>
                                            }
                                        </div>
                                    })
                                }
                            </div>
                            {packID !== null && auth_data.role == 2 ? <Elements stripe={stripePromise} >
                                <span className='close-prc-pop' onClick={() => { setPackID(null) }}><i class="fa-sharp fa-solid fa-xmark"></i></span>
                                <CheckoutForm packID={packID} />
                            </Elements> : false}
                            <Footer />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Subscribtion
