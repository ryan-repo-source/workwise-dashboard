import React, { useEffect, useState, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import $ from 'jquery';
import secureLocalStorage from 'react-secure-storage';
import axios from 'axios';
import Footer from '../components/Footer';
import Header from '../components/Header';
import SideBar from '../components/SideBar';
import { useProductContext } from '../context/productcontext';

const API_BASE_URL = 'https://works.demo-customproject.com:4002';
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png'];
const ALLOWED_DOC_TYPES = ['doc', 'docx', 'pdf'];

function Setting() {
  const { auth_data, setAuthData, AuthData } = useProductContext();
  const [users, setUsers] = useState(null);
  const [profilePic, setProfilePic] = useState(null);
  const [resume, setResume] = useState(null);
  const [preview, setPreview] = useState(null);
  const [resumeError, setResumeError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });
  const fileInputRef = useRef(null);

  const userId = auth_data?.id || JSON.parse(secureLocalStorage.getItem("login_data"))?.id;

  const getFileExtension = useCallback((filename) => {
    return filename.split('.').pop().toLowerCase();
  }, []);

  const showMessage = useCallback((text, type) => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 3000);
  }, []);

  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;
    setUsers(prev => ({ ...prev, [name]: value }));
  }, []);

  const handleCompanyDataChange = useCallback((e) => {
    const { name, value } = e.target;
    setUsers(prev => ({
      ...prev,
      company_data: { ...prev.company_data, [name]: value }
    }));
  }, []);

  const handleSocialMediaChange = useCallback((e) => {
    const { name, value } = e.target;
    setUsers(prev => ({
      ...prev,
      social_media: { ...prev.social_media, [name]: value }
    }));
  }, []);

  const handleImageUpload = useCallback((e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      showMessage('Please select a valid image file (JPEG or PNG)', 'error');
      return;
    }

    setProfilePic(file);
    
    const reader = new FileReader();
    reader.onload = (event) => {
      setPreview(event.target.result);
    };
    reader.readAsDataURL(file);
  }, [showMessage]);

  const handleDocumentUpload = useCallback((e) => {
    const file = e.target.files[0];
    if (!file) return;

    const extension = getFileExtension(file.name);
    
    if (file.size > MAX_FILE_SIZE) {
      setResumeError('File size must be less than 10MB');
      return;
    }

    if (!ALLOWED_DOC_TYPES.includes(extension)) {
      setResumeError('File must be DOC, DOCX, or PDF format');
      return;
    }

    setResume(file);
    setResumeError(null);
  }, [getFileExtension]);

  const fetchUserData = useCallback(async () => {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/get-user-data/${userId}`,
        { headers: { 'Auth': secureLocalStorage.getItem('accessToken') } }
      );
      
      const userData = response.data.data[0];
      secureLocalStorage.setItem('login_data', JSON.stringify({...userData, id: userId}));
      AuthData();
      setUsers({
        ...userData,
        company_data: userData.company_data ? JSON.parse(userData.company_data) : {},
        social_media: userData.social_media ? JSON.parse(userData.social_media) : {}
      });
    } catch (error) {
      console.error('Error fetching user data:', error);
      showMessage('Failed to load user data', 'error');
    }
  }, [userId, showMessage]);

  const updateUserProfile = async () => {
    try {
      const formData = new FormData();
      formData.append('file', profilePic);
      
      const response = await axios.post(
        `${API_BASE_URL}/updateUser-Profilepic/${userId}`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            'Auth': secureLocalStorage.getItem('accessToken')
          }
        }
      );
      
      if (response.data.status === '200') {
        // Update auth_data to reflect the new profile picture
        const updatedAuthData = {
          ...auth_data,
          profile_pic: response.data.profile_pic || profilePic.name
        };
        setAuthData(updatedAuthData);
        secureLocalStorage.setItem('login_data', JSON.stringify(updatedAuthData));
        
        // Refresh user data to get the latest profile picture
        await fetchUserData();
      }
      
      return response;
    } catch (error) {
      console.error('Error updating profile picture:', error);
      throw error;
    }
  };

  const updateUserResume = async () => {
    try {
      const formData = new FormData();
      formData.append('file', resume);
      
      return await axios.post(
        `${API_BASE_URL}/updateUser-Resume/${userId}`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            'Auth': secureLocalStorage.getItem('accessToken')
          }
        }
      );
    } catch (error) {
      console.error('Error updating resume:', error);
      throw error;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      let userData = { ...users };
      let endpoint = users.role === 0 ? 'updateUser' : 'updateComp';
      
      // Collect form data using jQuery (maintaining existing functionality)
      if (users.role === 0) {
        const formData = {};
        
        $('.wrapper-boxes').each(function () {
          const sectionData = [];
          $(this).find('.content_box_new').each(function () {
            const itemData = {};
            $(this).find('input').each(function () {
              const name = $(this).attr('name');
              const value = $(this).val();
              if (value) {
                itemData[name] = value;
              }
            });
            if (Object.keys(itemData).length > 0) {
              sectionData.push(itemData);
            }
          });
          if (sectionData.length > 0) {
            formData[$(this).attr('id')] = sectionData;
          }
        });

        // Collect skills
        let skills = [];
        $('.keywords-list>.keyword').each(function () {
          const skill = $(this).find('.keyword-text').text().trim();
          if (skill) skills.push(skill);
        });
        if (skills.length > 0) {
          formData.skills = skills.join(',');
        }

        // Collect languages
        const languages = [];
        $('.lang-flexxs>div').each(function () {
          const lang = $(this).find('h5').text().trim();
          const level = $(this).find('p').text().trim();
          if (lang && level) {
            languages.push({ lang, level });
          }
        });
        if (languages.length > 0) {
          formData.language = languages;
        }

        userData = { ...userData, ...formData };
        delete userData.company_data;
        delete userData.company_name;
        delete userData.company_size;
        delete userData.industry;
      } else {
        userData.company_data = JSON.stringify(userData.company_data);
        userData.social_media = JSON.stringify(userData.social_media);
      }

      // Update main user data
      const response = await axios.post(
        `${API_BASE_URL}/${endpoint}/${userId}`,
        userData,
        { headers: { 'Auth': secureLocalStorage.getItem('accessToken') } }
      );

      if (response.data.status === '200') {
        showMessage(response.data.message, 'success');
        
        // Update profile picture if changed
        if (profilePic) {
          await updateUserProfile();
        }
        
        // Update resume if changed
        if (resume) {
          await updateUserResume();
        }
        
        // Refresh data after successful update
        setTimeout(() => {
          fetchUserData();
          setProfilePic(null);
          setResume(null);
          setPreview(null);
          if (fileInputRef.current) {
            fileInputRef.current.value = '';
          }
        }, 1000);
      } else {
        showMessage(response.data.message, 'error');
      }
    } catch (error) {
      console.error('Error updating user:', error);
      showMessage('Failed to update profile', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const addLanguage = useCallback((e) => {
    e.preventDefault();
    const lang = $('.language-form>input').val().trim();
    const proficiency = $('.language-form input[name="proff"]:checked + div>h5').text().trim();
    
    if (!lang || !proficiency) {
      $('.language-form .err').removeClass('d-none');
      return;
    }
    
    $('.language-form .err').addClass('d-none');
    $('.lang-flexxs').append(`
      <div>
        <i class="fal fa-times"></i>
        <h5>${lang}</h5>
        <p>${proficiency}</p>
      </div>
    `);
    
    $('.language-form>input').val('');
    $('.language-form input[name="proff"]:checked').prop('checked', false);
    
    // Re-bind click events
    $('.lang-flexxs>div>i').off('click').on('click', function () {
      $(this).parent().remove();
    });
  }, []);

  useEffect(() => {
    if (userId) {
      fetchUserData();
    }
  }, [userId, fetchUserData]);

  useEffect(() => {
    // Initialize jQuery event handlers
    const initializeEventHandlers = () => {
      $('.btn-work-more').off('click').on('click', function (e) {
        e.preventDefault();
        const box = $(this).parent().find('.content_box_new').eq(0).clone();
        box.find('input').val('');
        $(this).parent().find('.wrapper-boxes').append(box);
        
        // Re-bind delete events
        $('.delete-box').off('click').on('click', function (e) {
          e.preventDefault();
          $(this).closest('.content_box_new').remove();
        });
      });
      
      $('.delete-box').off('click').on('click', function (e) {
        e.preventDefault();
        $(this).closest('.content_box_new').remove();
      });
      
      $('.lang-flexxs>div>i').off('click').on('click', function () {
        $(this).parent().remove();
      });
    };

    initializeEventHandlers();
    
    // Re-initialize when users data changes
    if (users) {
      setTimeout(initializeEventHandlers, 100);
    }
  }, [users]);


  return (

    <div>
      <div id="wrapper">
        <Header />
        <div className="clearfix" />
        <div className="dashboard-container">
          <SideBar />
          <div className="dashboard-content-container" data-simplebar>
            <div className="dashboard-content-inner">
              {
                users === null ? <div className='Loading'></div>
                  : <>
                    <div className="dashboard-headline prgrs">
                      {users.role == 0 ? <div className="progress-container">
                        <h4>Profile Completion <span>{users.completion + '%'}</span></h4>
                        <div className="progress" style={{ width: users.completion + '%' }} id="progress" />
                      </div> : false}
                      <h3>Settings</h3>
                      <nav id="breadcrumbs" className="dark">
                        <ul>
                          <li><Link to="/dashboard/">Dashboard</Link></li>
                          <li>Settings</li>
                        </ul>
                      </nav>
                    </div>

                    <div className="row">
                      <div className="col-xl-12">
                        <div className="dashboard-box margin-top-0">
                          <div className="headline new_boxx">
                            <h3><i class="fa-solid fa-circle-info"></i> {users.role == 0 ? "Personal" : 'Company'} Info</h3>
                            <span>Verified <img src="images/verified-badge.png" /></span>
                          </div>
                          <div className="content with-padding padding-bottom-0">
                            <div className="row">
                              <div className="col-auto">
                                <div className="avatar-wrapper" data-tippy-placement="bottom" title="Change Avatar">
                                  {preview ? (
                                    <img className="profile-pic" src={preview} alt="Profile Preview" />
                                  ) : users.profile_pic ? (
                                    <img 
                                      className="profile-pic" 
                                      src={`https://works.demo-customproject.com/admin/backend/public/uploads/users/${users.profile_pic}`} 
                                      alt="Profile" 
                                    />
                                  ) : (
                                    <img 
                                      className="profile-pic" 
                                      src={users.role === 0 ? "images/user-avatar-placeholder.png" : "images/company-logo.png"} 
                                      alt="Default Avatar" 
                                    />
                                  )}

                                  <div className="upload-button" />
                                  <input 
                                    className="file-upload" 
                                    type="file" 
                                    accept="image/*" 
                                    id='profile' 
                                    name='file' 
                                    onChange={handleImageUpload}
                                    ref={fileInputRef}
                                  />
                                </div>
                              </div>
                              <div className="col">
                                <div className="row">
                                  {users.role == 0 ? <> <div className="col-xl-4">
                                    <div className="submit-field">
                                      <h5>Full Name</h5>
                                      <input type="text" className="with-border" name='first_name' defaultValue={users.first_name} onChange={handleInputChange} />
                                    </div>
                                  </div>
                                    <div className="col-xl-4">
                                      <div className="submit-field">
                                        <h5>Last Name</h5>
                                        <input type="text" className="with-border" name='last_name' defaultValue={users.last_name} onChange={handleInputChange} />
                                      </div>
                                    </div> </> : <><div className="col-xl-4">
                                      <div className="submit-field">
                                        <h5>Company Name</h5>
                                        <input type="text" className="with-border" name='company_name' defaultValue={users.company_name} onChange={handleInputChange} />
                                      </div>
                                    </div>
                                    <div className="col-xl-4">
                                      <div className="submit-field">
                                        <h5>Company Size</h5>
                                        <select className="selectpicker with-border" name="company_size" onChange={handleInputChange}>
                                          <option hidden disabled selected>{users.company_size}</option>
                                          <option value="10">10</option>
                                          <option value="10-50">10-50</option>
                                          <option value="50-500">50-500</option>
                                          <option value="500+">500+</option>
                                        </select>
                                      </div>
                                    </div> </>}
                                  <div className="col-xl-4">
                                    <div className="submit-field">
                                      <h5>Location</h5>
                                      <select className="selectpicker with-border" data-size={7} title="Select Job Type" data-live-search="true" onChange={handleInputChange} name='country'>
                                        <option value={users.country} selected hidden disabled>{users.country}</option>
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
                                  </div>
                                  {users.role == 0 ? <><div className="col-xl-4">
                                    <div className="submit-field">
                                      <h5>Gender</h5>
                                      <select className="selectpicker with-border" data-size={7} title="Select Job Type" data-live-search="true" onChange={handleInputChange} name='gender'>
                                        <option value={users.gender} selected hidden disabled>{users.gender}</option>
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                        <option value="Transgender">Transgender</option>
                                      </select>
                                    </div>
                                  </div>
                                    <div className="col-xl-4">
                                      <div className="submit-field">
                                        <h5>Designation</h5>
                                        <input type="text" className="with-border" defaultValue={users.designation} name='designation' onChange={handleInputChange} />
                                      </div>
                                    </div>
                                  </> : <div className="col-xl-4">
                                    <div className="submit-field">
                                      <h5>Phone Number</h5>
                                      <input type="text" className="with-border" defaultValue={users.phone} name='phone' onChange={handleInputChange} />
                                    </div>
                                  </div>}
                                  <div className="col-xl-4">
                                    <div className="submit-field">
                                      <h5>{users.role == 0 ? 'Age' : 'Founded on'}</h5>
                                      <input type={users.role === 0 ? 'text' : 'date'} className="with-border" defaultValue={users.age} name='age' onChange={handleInputChange} />
                                    </div>
                                  </div>
                                  {users.role == 2 ? <div className="col-xl-4">
                                    <div className="submit-field">
                                      <h5>Industry</h5>
                                      <select className='p-0 with-border' onChange={handleInputChange} name='industry'>
                                        {users.industry !== null ? <option hidden disabled selected>{users.industry}</option> : <option hidden disabled selected>Select industry</option>}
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
                                    </div>
                                  </div> : false}
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className='row texttarea_boxx'>
                            <div className="col-xl-12">
                              <div className="submit-field">
                                <h5>{users.role == 0 ? "Introduce Yourself" : "Company Description"}</h5>
                                <textarea cols={30} rows={5} defaultValue={users.introduce} className="with-border" name='introduce' onChange={handleInputChange} />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* Candiate */}
                      {users.role == 0 ? <div className="col-xl-12">
                        <div className="dashboard-box">
                          <div className="headline">
                            <h3><i class="fas fa-user-circle"></i> My Profile</h3>
                          </div>
                          <div className="content">
                            <ul className="fields-ul">
                              <li>
                                <div className="row">
                                  <div className="col-xl-6">
                                    <div className="submit-field">
                                      <div className="bidding-widget">
                                        <span className="bidding-detail">Set your <strong>minimal hourly rate</strong></span>
                                        {/* <span className='hourly_rateee'>${users.hourly_rate === null ? '5' : users.hourly_rate}</span> */}
                                        <div className='row mt-5'>
                                          <div className='col-md-7'>
                                            <div className="submit-field">
                                              <input type="text" className="with-border" defaultValue={users.hourly_rate} name='hourly_rate' onChange={handleInputChange} />
                                            </div>
                                          </div>
                                          <div className="col-xl-4 p-2">
                                            <div className="submit-field">
                                              <select onChange={handleInputChange} className="selectpicker with-border" name='currency'>
                                                <option disabled hidden selected>{users.currency == null ? 'Currency': users.currency}</option>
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
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="col-xl-6">
                                    <div className="submit-field">
                                      <h5>Add Your Resume</h5>
                                      <div className="attachments-container margin-top-0 margin-bottom-0">
                                        {
                                          users.resume !== null ? <div className="attachment-box ripple-effect">
                                            <a download={true} href={`https://works.demo-customproject.com/admin/backend/public/uploads/users/${users.resume}`}><span>{users.resume.split('.')[0]}</span></a>
                                            <i>{users.resume.split('.')[1]}</i>
                                          </div> : false
                                        }
                                      </div>
                                      <div className="clearfix" />
                                      {resumeError && <p className='err'>{resumeError}</p>}
                                      <div className="uploadButton margin-top-0">
                                        <input className="uploadButton-input" type="file" onChange={handleDocumentUpload} id="upload" />
                                        <label className="uploadButton-button ripple-effect" htmlFor="upload">Upload Files</label>
                                        <span className="uploadButton-file-name">Maximum file size: 10
                                          MB</span>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="col-xl-6">
                                    <div className="submit-field">
                                      <h5>Languages</h5>
                                      <div className='language-form'>
                                        <p className='err d-none'>Invalid fields</p>
                                        <input type="text" className="with-border" placeholder='eg. English, Spanish' />
                                        <div className='proffessioncy-box'>
                                          <div className='button-radioo'>
                                            <input type='radio' name='proff' />
                                            <div>
                                              <h5>Basic</h5>
                                              <p>I write in this language decently</p>
                                            </div>
                                          </div>
                                          <div className='button-radioo'>
                                            <input type='radio' name='proff' />
                                            <div>
                                              <h5>Conversational</h5>
                                              <p>I write and speak this language well</p>
                                            </div>
                                          </div>
                                          <div className='button-radioo'>
                                            <input type='radio' name='proff' />
                                            <div>
                                              <h5>Fluent</h5>
                                              <p>I write and speak this language almost perfectly</p>
                                            </div>
                                          </div>
                                          <div className='button-radioo'>
                                            <input type='radio' name='proff' />
                                            <div>
                                              <h5>Native or Bilingual</h5>
                                              <p>I write and speak this language perfectly. including colloquialisms</p>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                      <div className='button-add' onClick={addLanguage}>Add Language <i className="fas fa-add"></i></div>
                                      <div className='lang-flexxs'>
                                        {
                                          users.language !== null ? JSON.parse(users.language).map((item) => {
                                            return <div>
                                              <i className="fal fa-times"></i>
                                              <h5>{item.lang}</h5>
                                              <p>{item.lavel}</p>
                                            </div>
                                          }) : false
                                        }
                                      </div>
                                    </div>
                                  </div>
                                  <div className="col-xl-6">
                                    <div className="submit-field">
                                      <h5>Skills <i className="help-icon" data-tippy-placement="right" title="Add Your skills" /></h5>
                                      <div className="keywords-container">
                                        <div className="keyword-input-container">
                                          <input type="text" className="keyword-input with-border" placeholder="e.g. React, Angular, NEXT" />
                                          <button className="keyword-input-button ripple-effect"><i className="icon-material-outline-add" /></button>
                                        </div>
                                        <div className="keywords-list">
                                          {
                                            users.skills === null ? false : users.skills.split(',').map((itm) => {
                                              return <span class="keyword">
                                                <span class="keyword-remove"></span>
                                                <span class="keyword-text">{itm}</span>
                                              </span>
                                            })
                                          }

                                        </div>
                                        <div className="clearfix" />
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div> : false}
                      {users.role == 0 ? <div className="col-xl-12">
                        <div className="dashboard-box">
                          <div className="headline">
                            <h3><i class="fas fa-history"></i> Work history</h3>
                          </div>
                          <div className="content">
                            <div className='wrapper-boxes' id='work_history'>
                              {
                                users.work_history === null ? <div className='content_box_new'>
                                  <div className='row'>
                                    <div className="col-xl-6">
                                      <div className="submit-field">
                                        <h5>Job Title</h5>
                                        <input type="text" name='designation' className="with-border" />
                                      </div>
                                    </div>
                                    <div className="col-xl-6">
                                      <div className="submit-field">
                                        <h5>Company Name</h5>
                                        <input type="text" name='company_name' className="with-border" />
                                      </div>
                                    </div>
                                    <div className="col-xl-6">
                                      <div className="submit-field">
                                        <h5>Key Takeaways</h5>
                                        <input type="text" name='description' className="with-border" />
                                      </div>
                                    </div>
                                    <div className="col-xl-3">
                                      <div className="submit-field">
                                        <h5>Started Date</h5>
                                        <input type="date" name='start_date' className="with-border" />
                                      </div>
                                    </div>
                                    <div className="col-xl-3">
                                      <div className="submit-field">
                                        <h5>Ending Date</h5>
                                        <input type="date" name='end_date' className="with-border" defaultValue="Lorem ipusum" />
                                      </div>
                                    </div>
                                  </div>
                                  <a className="delete-box"><i className="fa-sharp fa-solid fa-trash"></i> <span>Remove</span></a>
                                </div> : JSON.parse(users.work_history).map((item) => {
                                  if (item !== null) {
                                    return <div className='content_box_new'>
                                      <div className='row'>
                                        <div className="col-xl-6">
                                          <div className="submit-field">
                                            <h5>Job Title</h5>
                                            <input type="text" name='designation' defaultValue={item.designation} className="with-border" />
                                          </div>
                                        </div>
                                        <div className="col-xl-6">
                                          <div className="submit-field">
                                            <h5>Company Name</h5>
                                            <input type="text" name='company_name' defaultValue={item.company_name} className="with-border" />
                                          </div>
                                        </div>
                                        <div className="col-xl-6">
                                          <div className="submit-field">
                                            <h5>Key Takeaways</h5>
                                            <input type="text" name='description' defaultValue={item.description} className="with-border" />
                                          </div>
                                        </div>
                                        <div className="col-xl-3">
                                          <div className="submit-field">
                                            <h5>Started Date</h5>
                                            <input type="date" name='start_date' defaultValue={item.start_date} className="with-border" />
                                          </div>
                                        </div>
                                        <div className="col-xl-3">
                                          <div className="submit-field">
                                            <h5>Ending Date</h5>
                                            <input type="date" name='end_date' defaultValue={item.end_date} className="with-border" />
                                          </div>
                                        </div>
                                      </div>
                                      <a className="delete-box"><i className="fa-sharp fa-solid fa-trash"></i> <span>Remove</span></a>
                                    </div>
                                  }
                                })
                              }
                            </div>
                            <a className='btn-work-more'>+ <span>Add More</span></a>
                          </div>
                        </div>
                      </div> : false}
                      {users.role == 0 ? <div className="col-xl-12">
                        <div className="dashboard-box">
                          <div className="headline">
                            <h3><i class="fas fa-certificate"></i> Certification</h3>
                          </div>
                          <div className="content">
                            <div className='wrapper-boxes' id='certification'>
                              {
                                users.certification === null ? <div className='content_box_new'>
                                  <div className='row'>
                                    <div className="col-xl-6">
                                      <div className="submit-field">
                                        <h5>Title</h5>
                                        <input type="text" name="title" className="with-border" />
                                      </div>
                                    </div>
                                    <div className="col-xl-6">
                                      <div className="submit-field">
                                        <h5>Institute Name</h5>
                                        <input type="text" name="institute" className="with-border" />
                                      </div>
                                    </div>
                                  </div>
                                  <a className="delete-box"><i className="fa-sharp fa-solid fa-trash"></i> <span>Remove</span></a>
                                </div> : JSON.parse(users.certification).map((item) => {
                                  if (item !== null) {
                                    return <div className='content_box_new'>
                                      <div className='row'>
                                        <div className="col-xl-6">
                                          <div className="submit-field">
                                            <h5>Title</h5>
                                            <input type="text" name="title" className="with-border" defaultValue={item.title} />
                                          </div>
                                        </div>
                                        <div className="col-xl-6">
                                          <div className="submit-field">
                                            <h5>Institute Name</h5>
                                            <input type="text" name="institute" className="with-border" defaultValue={item.institute} />
                                          </div>
                                        </div>
                                      </div>
                                      <a className="delete-box"><i className="fa-sharp fa-solid fa-trash"></i> <span>Remove</span></a>
                                    </div>
                                  }
                                })
                              }
                            </div>
                            <a className='btn-work-more'>+ <span>Add More</span></a>
                          </div>
                        </div>
                      </div> : false}
                      {users.role == 0 ? <div className="col-xl-12">
                        <div className="dashboard-box">
                          <div className="headline">
                            <h3><i class="fas fa-award"></i> Awards</h3>
                          </div>
                          <div className="content">
                            <div className='wrapper-boxes' id='awards'>
                              {
                                users.awards === null ? <div className='content_box_new'>
                                  <div className='row'>
                                    <div className="col-xl-6">
                                      <div className="submit-field">
                                        <h5>Award Title</h5>
                                        <input type="text" name="title" className="with-border" />
                                      </div>
                                    </div>
                                    <div className="col-xl-6">
                                      <div className="submit-field">
                                        <h5>Awarted By</h5>
                                        <input type="text" name="institute" className="with-border" />
                                      </div>
                                    </div>
                                  </div>
                                  <a className="delete-box"><i className="fa-sharp fa-solid fa-trash"></i> <span>Remove</span></a>
                                </div> : JSON.parse(users.awards).map((item) => {
                                  if (item !== null) {
                                    return <div className='content_box_new'>
                                      <div className='row'>
                                        <div className="col-xl-6">
                                          <div className="submit-field">
                                            <h5>Award Title</h5>
                                            <input type="text" name="title" className="with-border" defaultValue={item.title} />
                                          </div>
                                        </div>
                                        <div className="col-xl-6">
                                          <div className="submit-field">
                                            <h5>Awarted By</h5>
                                            <input type="text" name="institute" className="with-border" defaultValue={item.institute} />
                                          </div>
                                        </div>
                                      </div>
                                      <a className="delete-box"><i className="fa-sharp fa-solid fa-trash"></i> <span>Remove</span></a>
                                    </div>
                                  }
                                })
                              }
                            </div>
                            <a className='btn-work-more'>+ <span>Add More</span></a>
                          </div>
                        </div>
                      </div> : false}
                      {users.role == 0 ? <div className="col-xl-12">
                        <div className="dashboard-box">
                          <div className="headline">
                            <h3><i class="fas fa-school"></i> Education</h3>
                          </div>
                          <div className="content">
                            <div className='wrapper-boxes' id='education'>
                              {
                                users.education === null ? <div className='content_box_new'>
                                  <div className='row'>
                                    <div className="col-xl-6">
                                      <div className="submit-field">
                                        <h5>Degree</h5>
                                        <input type="text" name='degree' className="with-border" />
                                      </div>
                                    </div>
                                    <div className="col-xl-6">
                                      <div className="submit-field">
                                        <h5>University Name</h5>
                                        <input type="text" name='institute' className="with-border" />
                                      </div>
                                    </div>
                                    <div className="col-xl-6">
                                      <div className="submit-field">
                                        <h5>Started Date</h5>
                                        <input type="date" name='start_date' className="with-border" />
                                      </div>
                                    </div>
                                    <div className="col-xl-6">
                                      <div className="submit-field">
                                        <h5>Ending Date</h5>
                                        <input type="date" name='end_date' className="with-border" defaultValue="Lorem ipusum" />
                                      </div>
                                    </div>
                                  </div>
                                  <a className="delete-box"><i className="fa-sharp fa-solid fa-trash"></i> <span>Remove</span></a>
                                </div> : JSON.parse(users.education).map((item) => {
                                  if (item !== null) {
                                    return <div className='content_box_new'>
                                      <div className='row'>
                                        <div className="col-xl-6">
                                          <div className="submit-field">
                                            <h5>Degree</h5>
                                            <input type="text" name='degree' className="with-border" defaultValue={item.degree} />
                                          </div>
                                        </div>
                                        <div className="col-xl-6">
                                          <div className="submit-field">
                                            <h5>University Name</h5>
                                            <input type="text" name='institute' className="with-border" defaultValue={item.institute} />
                                          </div>
                                        </div>
                                        <div className="col-xl-6">
                                          <div className="submit-field">
                                            <h5>Started Date</h5>
                                            <input type="date" name='start_date' className="with-border" defaultValue={item.start_date} />
                                          </div>
                                        </div>
                                        <div className="col-xl-6">
                                          <div className="submit-field">
                                            <h5>Ending Date</h5>
                                            <input type="date" name='end_date' className="with-border" defaultValue={item.end_date} />
                                          </div>
                                        </div>
                                      </div>
                                      <a className="delete-box"><i className="fa-sharp fa-solid fa-trash"></i> <span>Remove</span></a>
                                    </div>
                                  }
                                })
                              }
                            </div>
                            <a className='btn-work-more'>+ <span>Add More</span></a>
                          </div>
                        </div>
                      </div> : false}
                      {/* Candiate */}
                      {/* Employer */}
                      {users.role == 2 ? <div className="col-xl-12">
                        <div className="dashboard-box">
                          <div className="headline">
                            <h3><i class="fas fa-user-circle"></i> Social Media Links</h3>
                          </div>
                          <div className='row socail_boxx margin-top-10'>
                            <div className="col-lg-4">
                              <div className="submit-field">
                                <h5>Facebook</h5>
                                <input type="text" className="with-border" name='facebook' defaultValue={users.social_media && users.social_media.facebook} onChange={handleSocialMediaChange} />
                              </div>
                            </div>
                            <div className="col-lg-4">
                              <div className="submit-field">
                                <h5>Linkedin</h5>
                                <input type="text" className="with-border" name='linkedin' defaultValue={users.social_media && users.social_media.linkedin} onChange={handleSocialMediaChange} />
                              </div>
                            </div>
                            <div className="col-lg-4">
                              <div className="submit-field">
                                <h5>Twitter</h5>
                                <input type="text" className="with-border" name='twitter' defaultValue={users.social_media && users.social_media.twitter} onChange={handleSocialMediaChange} />
                              </div>
                            </div>
                            <div className="col-lg-4">
                              <div className="submit-field">
                                <h5>Instagram</h5>
                                <input type="text" className="with-border" name='instagram' defaultValue={users.social_media && users.social_media.instagram} onChange={handleSocialMediaChange} />
                              </div>
                            </div>
                            <div className="col-lg-4">
                              <div className="submit-field">
                                <h5>Website</h5>
                                <input type="text" className="with-border" name='website' defaultValue={users.social_media && users.social_media.website} onChange={handleSocialMediaChange} />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div> : false}
                      {users.role == 2 ? <div className="col-xl-12">
                        <div className="dashboard-box">
                          <div className="headline">
                            <h3><i class="fas fa-user-circle"></i> Mission and Values</h3>
                          </div>
                          <div className='row texttarea_boxx margin-top-10'>
                            <div className="col-xl-12">
                              <div className="submit-field">
                                <h5>Company Mission</h5>
                                <textarea cols={30} rows={5} defaultValue={users.company_data?.mission || ''} className="with-border" name='mission' onChange={handleCompanyDataChange} />
                              </div>
                              <div className="submit-field">
                                <h5>Company Vission</h5>
                                <textarea cols={30} rows={5} defaultValue={users.company_data?.vission || ''} className="with-border" name='vission' onChange={handleCompanyDataChange} />
                              </div>
                              <div className="submit-field">
                                <h5>Core Values</h5>
                                <textarea cols={30} rows={5} defaultValue={users.company_data?.core_values || ''} className="with-border" name='core_values' onChange={handleCompanyDataChange} />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div> : false}
                      {users.role == 2 ? <div className="col-xl-12">
                        <div className="dashboard-box">
                          <div className="headline">
                            <h3><i class="fas fa-user-circle"></i> Culture and Work Environment</h3>
                          </div>
                          <div className='row texttarea_boxx margin-top-10'>
                            <div className="col-xl-12">
                              <div className="submit-field">
                                <h5>Company Culture</h5>
                                <textarea cols={30} rows={5} defaultValue={users.company_data?.company_culture || ''} className="with-border" name='company_culture' onChange={handleCompanyDataChange} />
                              </div>
                              <div className="submit-field">
                                <h5>Diversity and Inclusion</h5>
                                <textarea cols={30} rows={5} defaultValue={users.company_data?.diversity_inclusion || ''} className="with-border" name='diversity_inclusion' onChange={handleCompanyDataChange} />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div> : false}
                      {users.role == 2 ? <div className="col-xl-12">
                        <div className="dashboard-box">
                          <div className="headline">
                            <h3><i class="fas fa-user-circle"></i> Benefits and Perks</h3>
                          </div>
                          <div className='row texttarea_boxx margin-top-10'>
                            <div className="col-xl-12">
                              <div className="submit-field">
                                <h5>Employee Benefits</h5>
                                <textarea cols={30} rows={5} defaultValue={users.company_data?.employee_benefits || ''} className="with-border" name='employee_benefits' onChange={handleCompanyDataChange} />
                              </div>
                              <div className="submit-field">
                                <h5>Perks</h5>
                                <textarea cols={30} rows={5} defaultValue={users.company_data?.perks || ''} className="with-border" name='perks' onChange={handleCompanyDataChange} />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div> : false}
                      {users.role == 2 ? <div className="col-xl-12">
                        <div className="dashboard-box">
                          <div className="headline">
                            <h3><i class="fas fa-user-circle"></i> About Leadership</h3>
                          </div>
                          <div className='row texttarea_boxx margin-top-10'>
                            <div className="col-xl-12">
                              <div className="submit-field">
                                <h5>Leadership Team</h5>
                                <textarea cols={30} rows={5} defaultValue={users.company_data?.leadership || ''} className="with-border" name='leadership' onChange={handleCompanyDataChange} />
                              </div>
                              <div className="submit-field">
                                <h5>CEO Message</h5>
                                <textarea cols={30} rows={5} defaultValue={users.company_data?.ceo_message || ''} className="with-border" name='ceo_message' onChange={handleCompanyDataChange} />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div> : false}
                      {users.role == 2 ? <div className="col-xl-12">
                        <div className="dashboard-box">
                          <div className="headline">
                            <h3><i class="fas fa-user-circle"></i> More About Company</h3>
                          </div>
                          <div className='row texttarea_boxx margin-top-10'>
                            <div className="col-xl-12">
                              <div className="submit-field">
                                <h5>Awards and Achievements</h5>
                                <textarea cols={30} rows={5} defaultValue={users.company_data?.awards || ''} className="with-border" name='awards' onChange={handleCompanyDataChange} />
                              </div>
                              <div className="submit-field">
                                <h5>Industry Rankings</h5>
                                <textarea cols={30} rows={5} defaultValue={users.company_data?.industry_rankings || ''} className="with-border" name='industry_rankings' onChange={handleCompanyDataChange} />
                              </div>
                              <div className="submit-field">
                                <h5>Social Responsibility and Sustainability</h5>
                                <textarea cols={30} rows={5} defaultValue={users.company_data?.social_responsibility || ''} className="with-border" name='social_responsibility' onChange={handleCompanyDataChange} />
                              </div>
                              <div className="submit-field">
                                <h5>Corporate Social Responsibility (CSR)</h5>
                                <textarea cols={30} rows={5} defaultValue={users.company_data?.corporate_social || ''} className="with-border" name='corporate_social' onChange={handleCompanyDataChange} />
                              </div>
                              <div className="submit-field">
                                <h5>Sustainability Initiatives</h5>
                                <textarea cols={30} rows={5} defaultValue={users.company_data?.sustainability_initiatives || ''} className="with-border" name='sustainability_initiatives' onChange={handleCompanyDataChange} />
                              </div>
                              <div className="submit-field">
                                <h5>Career Development</h5>
                                <textarea cols={30} rows={5} defaultValue={users.company_data?.career_development || ''} className="with-border" name='career_development' onChange={handleCompanyDataChange} />
                              </div>
                              <div className="submit-field">
                                <h5>Training and Education</h5>
                                <textarea cols={30} rows={5} defaultValue={users.company_data?.training_education || ''} className="with-border" name='training_education' onChange={handleCompanyDataChange} />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div> : false}
                      {/* Employer */}
                    </div>
                    <button 
                      type='submit' 
                      className={`btn11 ${isLoading ? 'loadin' : ''}`} 
                      onClick={handleSubmit}
                      disabled={isLoading}
                    >
                      {isLoading ? 'Saving...' : 'Save'}
                    </button>
                    {message.text && (
                      <div className={`msg-box ${message.type === 'success' ? 'green' : 'red'}`}>
                        {message.text}
                      </div>
                    )}
                  </>
              }
            </div>
            <Footer />
          </div>
        </div>
      </div>
    </div >

  )
}

export default Setting
