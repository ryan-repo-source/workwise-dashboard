import React, { useEffect, useState } from 'react'
import Footer from '../components/Footer'
import Header from '../components/Header'
import SideBar from '../components/SideBar'
import { Link, useParams } from 'react-router-dom'
import { Editor } from 'primereact/editor';
import { omit } from 'lodash'
import $ from 'jquery'
import { useProductContext } from '../context/productcontext'
import axios from 'axios'
import secureLocalStorage from 'react-secure-storage'

const Edit_Job = () => {
    const { id } = useParams();
    const { auth_data } = useProductContext();
    const [errors, setErrors] = useState({});
    const [discription, setEditor] = useState(null);
    const validate = (name, value) => {
        switch (name) {
            case 'title':
                if (value == null || value == '') {
                    setErrors({
                        ...errors,
                        title: 'Field cannot be empty'
                    })
                } else {
                    let newObj = omit(errors, "title");
                    setErrors(newObj);
                }
                break;
            case 'type':
                if (value == null || value == '') {
                    setErrors({
                        ...errors,
                        type: 'Field cannot be empty'
                    })
                } else {
                    let newObj = omit(errors, "type");
                    setErrors(newObj);
                }
                break;
            case 'category':
                if (value == null || value == '') {
                    setErrors({
                        ...errors,
                        category: 'Field cannot be empty'
                    })
                } else {
                    let newObj = omit(errors, "category");
                    setErrors(newObj);
                }
                break;
            case 'location':
                if (value == null || value == '') {
                    setErrors({
                        ...errors,
                        location: 'Field cannot be empty'
                    })
                } else {
                    let newObj = omit(errors, "location");
                    setErrors(newObj);
                }
                break;
            case 'deadline':
                if (value == null || value == '') {
                    setErrors({
                        ...errors,
                        deadline: 'Field cannot be empty'
                    })
                } else if (value > 99) {
                    setErrors({
                        ...errors,
                        deadline: 'Deadline connot be more than 99 days'
                    })
                } else {
                    let newObj = omit(errors, "deadline");
                    setErrors(newObj);
                }
                break;
            case 'salary_min':
                if (value == null || value == '') {
                    setErrors({
                        ...errors,
                        salary_min: 'Field cannot be empty'
                    })
                } else if (parseInt(value) > parseInt(data.salary_max)) {
                    setErrors({
                        ...errors,
                        salary_min: 'Min salary ammount cannot be greater than Max ammount'
                    })
                } else {
                    let newObj = omit(errors, "salary_min");
                    setErrors(newObj);
                }
                break;
            case 'salary_max':
                if (value == null || value == '') {
                    setErrors({
                        ...errors,
                        salary_max: 'Field cannot be empty'
                    })
                } else if (parseInt(value) < parseInt(data.salary_min)) {
                    setErrors({
                        ...errors,
                        salary_max: 'Max salary ammount cannot be less than Min ammount'
                    })
                } else {
                    let newObj = omit(errors, "salary_max");
                    setErrors(newObj);
                }
                break;
            case 'skills':
                if (value == null || value == '') {
                    setErrors({
                        ...errors,
                        skills: 'Field cannot be emptysssss'
                    })
                } else {
                    let newObj = omit(errors, "skills");
                    setErrors(newObj);
                }
                break;
            case 'short_discription':
                if (value == null || value == '') {
                    setErrors({
                        ...errors,
                        short_discription: 'Field cannot be empty'
                    })
                } else if (value.length > 250) {
                    setErrors({
                        ...errors,
                        short_discription: 'Length Should be below 250'
                    })
                } else {
                    let newObj = omit(errors, "short_discription");
                    setErrors(newObj);
                }
                break;
            case 'discription':
                if (value == null || value == '') {
                    setErrors({
                        ...errors,
                        discription: 'Field cannot be empty'
                    })
                } else {
                    let newObj = omit(errors, "discription");
                    setErrors(newObj);
                }
                break;

            default:
                break;
        }
    }
    let err = {};
    const validate2 = (name, value) => {
        if (name == 'title')
            if (value == null || value == '') {
                err = {
                    ...err,
                    title: 'Field cannot be empty'
                }
            } else {
                delete errors.title
            }
        if (name == 'type')
            if (value == null || value == '') {
                err = {
                    ...err,
                    type: 'Field cannot be empty'
                }
            } else {
                delete errors.type
            }
        if (name == 'category')
            if (value == null || value == '') {
                err = {
                    ...err,
                    category: 'Field cannot be empty'
                }
            } else {
                delete errors.category
            }
        if (name == 'location')
            if (value == null || value == '') {
                err = {
                    ...err,
                    location: 'Field cannot be empty'
                }
            } else {
                delete errors.location
            }
        if (name == 'deadline')
            if (value == null || value == '') {
                err = {
                    ...err,
                    deadline: 'Field cannot be empty'
                }
            } else if (value > 99) {
                err = {
                    ...err,
                    deadline: 'Deadline cannot be more than 99 days'
                }
            } else {
                delete errors.deadline
            }
        if (name == 'salary_min')
            if (value == null || value == '') {
                err = {
                    ...err,
                    salary_min: 'Field cannot be empty'
                }
            } else if (parseInt(value) > parseInt(data.salary_max)) {
                err = {
                    ...err,
                    salary_min: 'Min salary ammount cannot be greater than Max ammount'
                }
            } else {
                delete errors.salary_min
            }
        if (name == 'salary_max')
            if (value == null || value == '') {
                err = {
                    ...err,
                    salary_max: 'Field cannot be empty'
                }
            } else if (parseInt(value) < parseInt(data.salary_min)) {
                err = {
                    ...err,
                    salary_max: 'Max salary ammount cannot be less than Min ammount'
                }
            } else {
                delete errors.salary_max
            }
        if (name == 'skills') {
            if (value == null || value == '') {
                err = {
                    ...err,
                    skills: 'Field cannot be emptyaaaa'
                }
            } else {
                delete errors.skills
            }
        }
        if (name == 'short_discription')
            if (value == null || value == '') {
                err = {
                    ...err,
                    short_discription: 'Field cannot be empty'
                }
            } else if (value.length > 250) {
                err = {
                    ...err,
                    short_discription: 'Length Should be below 250'
                }
            } else {
                delete errors.short_discription
            }
        if (name == 'discription') {
            if (value == null || value == '') {
                err = {
                    ...err,
                    discription: 'Field cannot be empty'
                }
            } else {
                delete errors.discription
            }
        }
        setErrors(err);
    }
    const [data, setData] = useState(null);

    // API
    const getData = async () => {
        await axios.get(`https://works.demo-customproject.com:4002/get-single-jobs-comp/${id}`, { headers: { 'Auth': secureLocalStorage.getItem('accessToken') } }).then((res) => {
            setData(res.data[0]);
            setEditor(res.data[0].discription)
        })
    }
    useEffect(() => {
        getData();
    }, [id])
    // API


    const setVal = (e) => {
        e.persist();
        setData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
        validate(e.target.name, e.target.value);
    }


    const UpdatePost = (e) => {
        e.preventDefault();
        e.target.classList.add('loadin');
        let post_data = data;
        let skillss = null;
        $('.keywords-list>.keyword').each(function () {
            let val = $(this).find('.keyword-text').text();
            skillss === null ? skillss = val : skillss = `${skillss},${val}`;
        })
        post_data = { ...post_data, "skills": skillss, "user_id": auth_data.id, "discription": discription };
        console.log(post_data, skillss);

        Object.keys(post_data).map((item) => {
            validate2(item, post_data[item]);
        })

        if (Object.keys(errors).length === 0 && Object.keys(err).length === 0) {
            axios.post(`https://works.demo-customproject.com:4002/edit-job`, { ...post_data }, { headers: { 'Auth': secureLocalStorage.getItem('accessToken') } }).then((res) => {
                if (res.data.status == '200') {
                    $('.msg-box').removeClass('red')
                    $('.msg-box').addClass('green').text(res.data.message);
                    e.target.classList.remove('loadin');
                } else {
                    e.target.classList.remove('loadin');
                    $('.msg-box').removeClass('green')
                    $('.msg-box').addClass('red').text(res.data.message);
                }
            })
        } else {
            e.target.classList.remove('loadin');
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
                                <h3>Post a Job</h3>
                                <nav id="breadcrumbs" className="dark">
                                    <ul>
                                        <li><Link to="/dashboard/">Dashboard</Link></li>
                                        <li>Post a Job</li>
                                    </ul>
                                </nav>
                            </div>
                            {data === null ? <div className='Loading'></div> : <div className="row">
                                {auth_data.id !== data.company_id && window.location.replace('/dashboard')}
                                <div className="col-xl-12">
                                    <div className="dashboard-box margin-top-0">
                                        <div className="headline">
                                            <h3><i className="icon-feather-folder-plus" /> Job Submission Form</h3>
                                        </div>
                                        <div className="content with-padding padding-bottom-10">
                                            <div className="row">
                                                <div className="col-xl-4">
                                                    <div className="submit-field">
                                                        <h5>Job Title</h5>
                                                        <input type="text" name='title' defaultValue={data.title} onChange={setVal} className="with-border" />
                                                        {errors.title && <div className='errorr'>{errors.title}</div>}
                                                    </div>
                                                </div>
                                                <div className="col-xl-4">
                                                    <div className="submit-field">
                                                        <h5>Job Type</h5>
                                                        <select name='type' onClick={setVal} className="selectpicker with-border" data-size={7} title="Select Job Type">
                                                            <option hidden disabled selected>{data.type}</option>
                                                            <option value='Full Time'>Full Time</option>
                                                            <option value='Freelance'>Freelance</option>
                                                            <option value='Part Time'>Part Time</option>
                                                            <option value='Internship'>Internship</option>
                                                            <option value='Temporary'>Temporary</option>
                                                        </select>
                                                        {errors.type && <div className='errorr'>{errors.type}</div>}
                                                    </div>
                                                </div>
                                                <div className="col-xl-4">
                                                    <div className="submit-field">
                                                        <h5>Industry</h5>
                                                        <select name='category' onChange={setVal} className="selectpicker with-border" data-size={7} title="Select Industry">
                                                            <option hidden disabled selected>{data.category}</option>
                                                            <option value="Accounting and Finance">Accounting and Finance</option>
                                                            <option value="Clerical &amp; Data Entry">Clerical &amp; Data Entry</option>
                                                            <option value="Counseling">Counseling</option>
                                                            <option value="Consulting">Consulting</option>
                                                            <option value="Court Administration">Court Administration</option>
                                                            <option value="Human Resources">Human Resources</option>
                                                            <option value="Investigative">Investigative</option>
                                                            <option value="IT and Computers">IT and Computers</option>
                                                            <option value="Law Enforcement">Law Enforcement</option>
                                                            <option value="Management">Management</option>
                                                            <option value="Miscellaneous">Miscellaneous</option>
                                                            <option value="Public Relations">Public Relations</option>
                                                        </select>
                                                        {errors.category && <div className='errorr'>{errors.category}</div>}
                                                    </div>
                                                </div>
                                                <div className="col-xl-3">
                                                    <div className="submit-field">
                                                        <h5>Location</h5>
                                                        <div className="input-with-icon">
                                                            <div id="autocomplete-container">
                                                                {/* <input id="autocomplete-input" defaultValue={data.location} name='location' onChange={setVal} className="with-border" type="text" placeholder="Type Address" /> */}
                                                                <select className="selectpicker with-border" data-size={7} title="Select Job Type" data-live-search="true" onChange={setVal} name='location'>
                                                                    <option selected disabled hidden>{data.location}</option>
                                                                    <option value="Argentina">Argentina</option>
                                                                    <option value="Armenia">Armenia</option>
                                                                    <option value="Aruba">Aruba</option>
                                                                    <option value="Australia">Australia</option>
                                                                    <option value="Austria">Austria</option>
                                                                    <option value="Azerbaijan">Azerbaijan</option>
                                                                    <option value="Bahamas">Bahamas</option>
                                                                    <option value="Bahrain">Bahrain</option>
                                                                    <option value="Bangladesh">Bangladesh</option>
                                                                    <option value="Barbados">Barbados</option>
                                                                    <option value="Belarus">Belarus</option>
                                                                    <option value="Belgium">Belgium</option>
                                                                    <option value="Belize">Belize</option>
                                                                    <option value="Benin">Benin</option>
                                                                    <option value="Bermuda">Bermuda</option>
                                                                    <option value="Bhutan">Bhutan</option>
                                                                    <option value="Bulgaria">Bulgaria</option>
                                                                    <option value="Burkina Faso">Burkina Faso</option>
                                                                    <option value="Burundi">Burundi</option>
                                                                    <option value="Cambodia">Cambodia</option>
                                                                    <option value="Cameroon">Cameroon</option>
                                                                    <option value="Canada">Canada</option>
                                                                    <option value="Cape Verde">Cape Verde</option>
                                                                    <option value="Cayman Islands">Cayman Islands</option>
                                                                    <option value="Colombia">Colombia</option>
                                                                    <option value="Comoros">Comoros</option>
                                                                    <option value="Congo">Congo</option>
                                                                    <option value="Cook Islands">Cook Islands</option>
                                                                    <option value="Costa Rica">Costa Rica</option>
                                                                    <option value="Côte d'Ivoire">Côte d'Ivoire</option>
                                                                    <option value="Croatia">Croatia</option>
                                                                    <option value="Cuba">Cuba</option>
                                                                    <option value="Curaçao">Curaçao</option>
                                                                    <option value="Cyprus">Cyprus</option>
                                                                    <option value="Czech Republic">Czech Republic</option>
                                                                    <option value="Denmark">Denmark</option>
                                                                    <option value="Djibouti">Djibouti</option>
                                                                    <option value="Dominica">Dominica</option>
                                                                    <option value="Dominican Republic">Dominican Republic</option>
                                                                    <option value="Ecuador">Ecuador</option>
                                                                    <option value="Egypt">Egypt</option>
                                                                    <option value="Guadeloupe">Guadeloupe</option>
                                                                    <option value="Guam">Guam</option>
                                                                    <option value="Guatemala">Guatemala</option>
                                                                    <option value="Guernsey">Guernsey</option>
                                                                    <option value="Guinea">Guinea</option>
                                                                    <option value="Guinea-Bissau">Guinea-Bissau</option>
                                                                    <option value="Guyana">Guyana</option>
                                                                    <option value="Haiti">Haiti</option>
                                                                    <option value="Honduras">Honduras</option>
                                                                    <option value="Hong Kong">Hong Kong</option>
                                                                    <option value="Hungary">Hungary</option>
                                                                    <option value="Iceland">Iceland</option>
                                                                    <option value="India">India</option>
                                                                    <option value="Indonesia">Indonesia</option>
                                                                    <option value="Norway">Norway</option>
                                                                    <option value="Oman">Oman</option>
                                                                    <option value="Pakistan">Pakistan</option>
                                                                    <option value="Palau">Palau</option>
                                                                    <option value="Panama">Panama</option>
                                                                    <option value="Papua">Papua New Guinea</option>
                                                                    <option value="Paraguay">Paraguay</option>
                                                                    <option value="Peru">Peru</option>
                                                                    <option value="Philippines">Philippines</option>
                                                                    <option value="Pitcairn">Pitcairn</option>
                                                                    <option value="Poland">Poland</option>
                                                                    <option value="Portugal">Portugal</option>
                                                                    <option value="Puerto Rico">Puerto Rico</option>
                                                                    <option value="Qatar">Qatar</option>
                                                                    <option value="Réunion">Réunion</option>
                                                                    <option value="Romania">Romania</option>
                                                                    <option value="Russian Federation">Russian Federation</option>
                                                                    <option value="Rwanda">Rwanda</option>
                                                                    <option value="Swaziland">Swaziland</option>
                                                                    <option value="Sweden">Sweden</option>
                                                                    <option value="Switzerland">Switzerland</option>
                                                                    <option value="Turkey">Turkey</option>
                                                                    <option value="Turkmenistan">Turkmenistan</option>
                                                                    <option value="Tuvalu">Tuvalu</option>
                                                                    <option value="Uganda">Uganda</option>
                                                                    <option value="Ukraine">Ukraine</option>
                                                                    <option value="United Kingdom">United Kingdom</option>
                                                                    <option value="United States">United States</option>
                                                                    <option value="Uruguay">Uruguay</option>
                                                                    <option value="Uzbekistan">Uzbekistan</option>
                                                                    <option value="Yemen">Yemen</option>
                                                                    <option value="Zambia">Zambia</option>
                                                                    <option value="Zimbabwe">Zimbabwe</option>
                                                                </select>
                                                            </div>
                                                            <i className="icon-material-outline-location-on" />
                                                        </div>
                                                        {errors.location && <div className='errorr'>{errors.location}</div>}
                                                    </div>
                                                </div>
                                                <div className="col-xl-5">
                                                    <div className="submit-field">
                                                        <h5>Salary</h5>
                                                        <div className="row">
                                                            <div className="col-xl-4">
                                                                <div className="input-with-icon">
                                                                    <input className="with-border" defaultValue={data.salary_min} onChange={setVal} name='salary_min' type="number" placeholder="Min" />
                                                                    <i className="currency">{data.currency}</i>
                                                                </div>
                                                                {errors.salary_min && <div className='errorr'>{errors.salary_min}</div>}
                                                            </div>
                                                            <div className="col-xl-4">
                                                                <div className="input-with-icon">
                                                                    <input className="with-border" defaultValue={data.salary_max} onChange={setVal} name='salary_max' type="number" placeholder="Max" />
                                                                    <i className="currency">{data.currency}</i>
                                                                </div>
                                                                {errors.salary_max && <div className='errorr'>{errors.salary_max}</div>}
                                                            </div>
                                                            <div className="col-xl-4 p-2">
                                                                <div className="submit-field">
                                                                    <select onClick={setVal} className="selectpicker with-border" name='currency'>
                                                                        <option selected disabled hidden>{data.currency}</option>
                                                                        <option value="USD" label="US dollar">USD</option>
                                                                        <option value="EUR" label="Euro">EUR</option>
                                                                        <option value="JPY" label="Japanese yen">JPY</option>
                                                                        <option value="GBP" label="Pound sterling">GBP</option>
                                                                        <option disabled>──────────</option>
                                                                        <option value="AED" label="United Arab Emirates dirham">AED</option>
                                                                        <option value="AFN" label="Afghan afghani">AFN</option>
                                                                        <option value="ALL" label="Albanian lek">ALL</option>
                                                                        <option value="AMD" label="Armenian dram">AMD</option>
                                                                        <option value="ANG" label="Netherlands Antillean guilder">ANG</option>
                                                                        <option value="AOA" label="Angolan kwanza">AOA</option>
                                                                        <option value="ARS" label="Argentine peso">ARS</option>
                                                                        <option value="AUD" label="Australian dollar">AUD</option>
                                                                        <option value="AWG" label="Aruban florin">AWG</option>
                                                                        <option value="AZN" label="Azerbaijani manat">AZN</option>
                                                                        <option value="BAM" label="Bosnia and Herzegovina convertible mark">BAM</option>
                                                                        <option value="BBD" label="Barbadian dollar">BBD</option>
                                                                        <option value="BDT" label="Bangladeshi taka">BDT</option>
                                                                        <option value="BGN" label="Bulgarian lev">BGN</option>
                                                                        <option value="BHD" label="Bahraini dinar">BHD</option>
                                                                        <option value="BIF" label="Burundian franc">BIF</option>
                                                                        <option value="BMD" label="Bermudian dollar">BMD</option>
                                                                        <option value="BND" label="Brunei dollar">BND</option>
                                                                        <option value="BOB" label="Bolivian boliviano">BOB</option>
                                                                        <option value="BRL" label="Brazilian real">BRL</option>
                                                                        <option value="BSD" label="Bahamian dollar">BSD</option>
                                                                        <option value="BTN" label="Bhutanese ngultrum">BTN</option>
                                                                        <option value="BWP" label="Botswana pula">BWP</option>
                                                                        <option value="BYN" label="Belarusian ruble">BYN</option>
                                                                        <option value="BZD" label="Belize dollar">BZD</option>
                                                                        <option value="CAD" label="Canadian dollar">CAD</option>
                                                                        <option value="CDF" label="Congolese franc">CDF</option>
                                                                        <option value="CHF" label="Swiss franc">CHF</option>
                                                                        <option value="CLP" label="Chilean peso">CLP</option>
                                                                        <option value="CNY" label="Chinese yuan">CNY</option>
                                                                        <option value="COP" label="Colombian peso">COP</option>
                                                                        <option value="CRC" label="Costa Rican colón">CRC</option>
                                                                        <option value="CUC" label="Cuban convertible peso">CUC</option>
                                                                        <option value="CUP" label="Cuban peso">CUP</option>
                                                                        <option value="CVE" label="Cape Verdean escudo">CVE</option>
                                                                        <option value="CZK" label="Czech koruna">CZK</option>
                                                                        <option value="DJF" label="Djiboutian franc">DJF</option>
                                                                        <option value="DKK" label="Danish krone">DKK</option>
                                                                        <option value="DOP" label="Dominican peso">DOP</option>
                                                                        <option value="DZD" label="Algerian dinar">DZD</option>
                                                                        <option value="EGP" label="Egyptian pound">EGP</option>
                                                                        <option value="ERN" label="Eritrean nakfa">ERN</option>
                                                                        <option value="ETB" label="Ethiopian birr">ETB</option>
                                                                        <option value="EUR" label="EURO">EUR</option>
                                                                        <option value="FJD" label="Fijian dollar">FJD</option>
                                                                        <option value="FKP" label="Falkland Islands pound">FKP</option>
                                                                        <option value="GBP" label="British pound">GBP</option>
                                                                        <option value="GEL" label="Georgian lari">GEL</option>
                                                                        <option value="GGP" label="Guernsey pound">GGP</option>
                                                                        <option value="GHS" label="Ghanaian cedi">GHS</option>
                                                                        <option value="GIP" label="Gibraltar pound">GIP</option>
                                                                        <option value="GMD" label="Gambian dalasi">GMD</option>
                                                                        <option value="GNF" label="Guinean franc">GNF</option>
                                                                        <option value="GTQ" label="Guatemalan quetzal">GTQ</option>
                                                                        <option value="GYD" label="Guyanese dollar">GYD</option>
                                                                        <option value="HKD" label="Hong Kong dollar">HKD</option>
                                                                        <option value="HNL" label="Honduran lempira">HNL</option>
                                                                        <option value="HRK" label="Croatian kuna">HRK</option>
                                                                        <option value="HTG" label="Haitian gourde">HTG</option>
                                                                        <option value="HUF" label="Hungarian forint">HUF</option>
                                                                        <option value="IDR" label="Indonesian rupiah">IDR</option>
                                                                        <option value="ILS" label="Israeli new shekel">ILS</option>
                                                                        <option value="IMP" label="Manx pound">IMP</option>
                                                                        <option value="INR" label="Indian rupee">INR</option>
                                                                        <option value="IQD" label="Iraqi dinar">IQD</option>
                                                                        <option value="IRR" label="Iranian rial">IRR</option>
                                                                        <option value="ISK" label="Icelandic króna">ISK</option>
                                                                        <option value="JEP" label="Jersey pound">JEP</option>
                                                                        <option value="JMD" label="Jamaican dollar">JMD</option>
                                                                        <option value="JOD" label="Jordanian dinar">JOD</option>
                                                                        <option value="JPY" label="Japanese yen">JPY</option>
                                                                        <option value="KES" label="Kenyan shilling">KES</option>
                                                                        <option value="KGS" label="Kyrgyzstani som">KGS</option>
                                                                        <option value="KHR" label="Cambodian riel">KHR</option>
                                                                        <option value="KID" label="Kiribati dollar">KID</option>
                                                                        <option value="KMF" label="Comorian franc">KMF</option>
                                                                        <option value="KPW" label="North Korean won">KPW</option>
                                                                        <option value="KRW" label="South Korean won">KRW</option>
                                                                        <option value="KWD" label="Kuwaiti dinar">KWD</option>
                                                                        <option value="KYD" label="Cayman Islands dollar">KYD</option>
                                                                        <option value="KZT" label="Kazakhstani tenge">KZT</option>
                                                                        <option value="LAK" label="Lao kip">LAK</option>
                                                                        <option value="LBP" label="Lebanese pound">LBP</option>
                                                                        <option value="LKR" label="Sri Lankan rupee">LKR</option>
                                                                        <option value="LRD" label="Liberian dollar">LRD</option>
                                                                        <option value="LSL" label="Lesotho loti">LSL</option>
                                                                        <option value="LYD" label="Libyan dinar">LYD</option>
                                                                        <option value="MAD" label="Moroccan dirham">MAD</option>
                                                                        <option value="MDL" label="Moldovan leu">MDL</option>
                                                                        <option value="MGA" label="Malagasy ariary">MGA</option>
                                                                        <option value="MKD" label="Macedonian denar">MKD</option>
                                                                        <option value="MMK" label="Burmese kyat">MMK</option>
                                                                        <option value="MNT" label="Mongolian tögrög">MNT</option>
                                                                        <option value="MOP" label="Macanese pataca">MOP</option>
                                                                        <option value="MRU" label="Mauritanian ouguiya">MRU</option>
                                                                        <option value="MUR" label="Mauritian rupee">MUR</option>
                                                                        <option value="MVR" label="Maldivian rufiyaa">MVR</option>
                                                                        <option value="MWK" label="Malawian kwacha">MWK</option>
                                                                        <option value="MXN" label="Mexican peso">MXN</option>
                                                                        <option value="MYR" label="Malaysian ringgit">MYR</option>
                                                                        <option value="MZN" label="Mozambican metical">MZN</option>
                                                                        <option value="NAD" label="Namibian dollar">NAD</option>
                                                                        <option value="NGN" label="Nigerian naira">NGN</option>
                                                                        <option value="NIO" label="Nicaraguan córdoba">NIO</option>
                                                                        <option value="NOK" label="Norwegian krone">NOK</option>
                                                                        <option value="NPR" label="Nepalese rupee">NPR</option>
                                                                        <option value="NZD" label="New Zealand dollar">NZD</option>
                                                                        <option value="OMR" label="Omani rial">OMR</option>
                                                                        <option value="PAB" label="Panamanian balboa">PAB</option>
                                                                        <option value="PEN" label="Peruvian sol">PEN</option>
                                                                        <option value="PGK" label="Papua New Guinean kina">PGK</option>
                                                                        <option value="PHP" label="Philippine peso">PHP</option>
                                                                        <option value="PKR" label="Pakistani rupee">PKR</option>
                                                                        <option value="PLN" label="Polish złoty">PLN</option>
                                                                        <option value="PRB" label="Transnistrian ruble">PRB</option>
                                                                        <option value="PYG" label="Paraguayan guaraní">PYG</option>
                                                                        <option value="QAR" label="Qatari riyal">QAR</option>
                                                                        <option value="RON" label="Romanian leu">RON</option>
                                                                        <option value="RSD" label="Serbian dinar">RSD</option>
                                                                        <option value="RUB" label="Russian ruble">RUB</option>
                                                                        <option value="RWF" label="Rwandan franc">RWF</option>
                                                                        <option value="SAR" label="Saudi riyal">SAR</option>
                                                                        <option value="SEK" label="Swedish krona">SEK</option>
                                                                        <option value="SGD" label="Singapore dollar">SGD</option>
                                                                        <option value="SHP" label="Saint Helena pound">SHP</option>
                                                                        <option value="SLL" label="Sierra Leonean leone">SLL</option>
                                                                        <option value="SLS" label="Somaliland shilling">SLS</option>
                                                                        <option value="SOS" label="Somali shilling">SOS</option>
                                                                        <option value="SRD" label="Surinamese dollar">SRD</option>
                                                                        <option value="SSP" label="South Sudanese pound">SSP</option>
                                                                        <option value="STN" label="São Tomé and Príncipe dobra">STN</option>
                                                                        <option value="SYP" label="Syrian pound">SYP</option>
                                                                        <option value="SZL" label="Swazi lilangeni">SZL</option>
                                                                        <option value="THB" label="Thai baht">THB</option>
                                                                        <option value="TJS" label="Tajikistani somoni">TJS</option>
                                                                        <option value="TMT" label="Turkmenistan manat">TMT</option>
                                                                        <option value="TND" label="Tunisian dinar">TND</option>
                                                                        <option value="TOP" label="Tongan paʻanga">TOP</option>
                                                                        <option value="TRY" label="Turkish lira">TRY</option>
                                                                        <option value="TTD" label="Trinidad and Tobago dollar">TTD</option>
                                                                        <option value="TVD" label="Tuvaluan dollar">TVD</option>
                                                                        <option value="TWD" label="New Taiwan dollar">TWD</option>
                                                                        <option value="TZS" label="Tanzanian shilling">TZS</option>
                                                                        <option value="UAH" label="Ukrainian hryvnia">UAH</option>
                                                                        <option value="UGX" label="Ugandan shilling">UGX</option>
                                                                        <option value="USD" label="United States dollar">USD</option>
                                                                        <option value="UYU" label="Uruguayan peso">UYU</option>
                                                                        <option value="UZS" label="Uzbekistani soʻm">UZS</option>
                                                                        <option value="VES" label="Venezuelan bolívar soberano">VES</option>
                                                                        <option value="VND" label="Vietnamese đồng">VND</option>
                                                                        <option value="VUV" label="Vanuatu vatu">VUV</option>
                                                                        <option value="WST" label="Samoan tālā">WST</option>
                                                                        <option value="XAF" label="Central African CFA franc">XAF</option>
                                                                        <option value="XCD" label="Eastern Caribbean dollar">XCD</option>
                                                                        <option value="XOF" label="West African CFA franc">XOF</option>
                                                                        <option value="XPF" label="CFP franc">XPF</option>
                                                                        <option value="ZAR" label="South African rand">ZAR</option>
                                                                        <option value="ZMW" label="Zambian kwacha">ZMW</option>
                                                                        <option value="ZWB" label="Zimbabwean bonds">ZWB</option>
                                                                    </select>
                                                                    {errors.currency && <div className='errorr'>{errors.currency}</div>}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-xl-4">
                                                    <div className="submit-field">
                                                        <h5>Skills </h5>
                                                        <div className="keywords-container">
                                                            <div className="keyword-input-container">
                                                                <input type="text" className="keyword-input with-border" placeholder="e.g. Java, Python" />
                                                                <button className="keyword-input-button ripple-effect"><i className="icon-material-outline-add" /></button>
                                                            </div>
                                                            {errors.skills && <div className='errorr'>{errors.skills}</div>}
                                                            <div className="keywords-list">
                                                                {
                                                                    data.skills.split(',').map((skil) => {
                                                                        return <span class="keyword">
                                                                            <span class="keyword-remove"></span>
                                                                            <span class="keyword-text">{skil}</span>
                                                                        </span>
                                                                    })
                                                                }
                                                            </div>
                                                            <div className="clearfix" />
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-xl-12">
                                                    <div className='submit-field'>
                                                        <h5>Redirect to another Job application post <span>(Optional)</span></h5>
                                                        <input className='with-border' type='text' defaultValue={data.redirect_url} onChange={setVal} name='redirect_url' />
                                                    </div>
                                                </div>
                                                <div className="col-xl-12">
                                                    <div className="submit-field">
                                                        <h5>Short Description</h5>
                                                        <textarea cols={30} rows={2} defaultValue={data.short_discription} onChange={setVal} name='short_discription' className="with-border" />
                                                        {errors.short_discription && <div className='errorr'>{errors.short_discription}</div>}
                                                    </div>
                                                </div>
                                                <div className="col-xl-12">
                                                    <div className="submit-field">
                                                        <h5>Job Description</h5>
                                                        <Editor value={discription} onTextChange={(e) => setEditor(e.htmlValue)} name='discription' style={{ height: '320px' }} />
                                                        {errors.discription && <div className='errorr'>{errors.discription}</div>}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-12">
                                    <div className='msg-box'></div>
                                    <a href="javascript:void(0);" onClick={UpdatePost} className="button ripple-effect big margin-top-30">
                                        Update Job
                                    </a>
                                </div>
                            </div>}
                            <Footer />
                        </div>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default Edit_Job