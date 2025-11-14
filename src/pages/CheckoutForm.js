import React, { useMemo, useState } from "react"
import {
    useStripe,
    useElements,
    CardNumberElement,
    CardCvcElement,
    CardExpiryElement
} from "@stripe/react-stripe-js";
import { useProductContext } from "../context/productcontext";
import $ from 'jquery';
import secureLocalStorage from "react-secure-storage";
import axios from "axios";



const CheckoutForm = (props) => {
    const useOptions = () => {
        const options = useMemo(
            () => ({
                style: {
                    base: {
                        fontSize: '15px',
                        color: "#424770",
                        letterSpacing: "0.025em",
                        fontFamily: "Roboto, Source Code Pro, monospace, SFUIDisplay",
                        "::placeholder": {
                            color: "#aab7c4"
                        }
                    },
                    invalid: {
                        color: "#9e2146"
                    },

                }
            }),
            []
        );

        return options;
    };
    const [isProcessing, setProcessingTo] = useState(false);
    const [checkoutError, setCheckoutError] = useState();

    const { auth_data } = useProductContext();
    const stripe = useStripe();
    const elements = useElements();
    const options = useOptions();
    if (auth_data === null || Object.keys(auth_data).length === 0 || auth_data.role != 2) {
        return false;
    }
    const handleCardDetailsChange = event => {
        event.error ? setCheckoutError(event.error.message) : setCheckoutError();
    };
    let name = auth_data.company_name;
    let email = auth_data.email;
    let packID = props.packID;
    // main function
    const createSubscription = async (e) => {
        e.target.classList.add('loadin');
        e.preventDefault();
        try {

            // create a payment method
            const paymentMethod = await stripe?.createPaymentMethod({
                type: "card",
                card: elements?.getElement(CardNumberElement),
                billing_details: {
                    name,
                    email,
                },
            });

            // call the backend to create subscription
            const response = await fetch("https://works.demo-customproject.com:4002/create-subscription", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    'Auth': secureLocalStorage.getItem('accessToken')
                },
                body: JSON.stringify({
                    paymentMethod: paymentMethod?.paymentMethod?.id,
                    name,
                    email,
                    packID,
                }),
            }).then((res) => res.json());

            const confirmPayment = await stripe?.confirmCardPayment(
                response.clientSecret
            );

            if (confirmPayment?.error) {
                e.target.classList.remove('loadin');
                $('.msg-box').removeClass('green')
                $('.msg-box').addClass('red').text(confirmPayment.error.message);
            } else {
                $('.msg-box').removeClass('red')
                $('.msg-box').addClass('green').text("Payment Success!");
                secureLocalStorage.setItem('login_data', JSON.stringify(response.user_up));
                const Sucesd = await axios.post(`https://works.demo-customproject.com:4002/save-order`, {
                    user_id: response.user_up?.id,
                    package_id: packID,
                    email: email,
                }, {
                    headers: {
                        'Auth': secureLocalStorage.getItem('accessToken')
                    }
                }).then((res) =>{
                    if (res.data.status == '200') {
                        window.location.replace('/dashboard/subscription/')
                    }
                });
            }
            e.target.classList.remove('loadin');
        } catch (error) {
            $('.msg-box').removeClass('green');
            $('.msg-box').addClass('red').text("Fields Empty");
            e.target.classList.remove('loadin');
        }
    };
    return (
        <form className="cardd-form">
            <div className="msg-box"></div>
            <label>
                <span>Card number</span>
                <CardNumberElement options={options} onChange={handleCardDetailsChange} />
            </label>
            <label>
                <span>Expiration date</span>

                <CardExpiryElement options={options} onChange={handleCardDetailsChange} />
            </label>
            <label>
                <span>CVC</span>
                <CardCvcElement options={options} onChange={handleCardDetailsChange} />
            </label>

            {/* {!checkoutError && <CheckoutError>{checkoutError}</CheckoutError>} */}
            <button
                type="submit"
                disabled={isProcessing || !stripe}
                onClick={createSubscription}
            >
                Subscribe
            </button>
        </form>
    );
}

export default CheckoutForm