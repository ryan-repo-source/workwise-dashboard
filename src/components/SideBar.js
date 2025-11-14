import React, { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom';
import $ from 'jquery';
import secureLocalStorage from 'react-secure-storage';
import { useProductContext } from '../context/productcontext';

function SideBar() {

  const { auth_data, jobs } = useProductContext();

  const { pathname } = useLocation();

  useEffect(() => {
    $(".dashboard-nav ul li a").on("click", function (e) {
      if ($(this).closest("li").children("ul").length !== 0) {
        if ($(this).closest("li").is(".active-submenu")) {
          $(".dashboard-nav ul li").removeClass("active-submenu");
        } else {
          $(".dashboard-nav ul li").removeClass("active-submenu");
          $(this).parent("li").addClass("active-submenu");
        }
      }
    });
    var str = pathname;
    $(".dashboard-nav ul>li>a").each(function () {
      if (str.indexOf($(this).attr('href')) > -1) {
        $(".dashboard-nav ul>li").removeClass("active-submenu");
        $(this).parent('li').addClass("active-submenu");
      }
    });
  }, [])

  const Logout = (e) => {
    e.preventDefault();
    secureLocalStorage.removeItem('login_data');
    secureLocalStorage.removeItem('accessToken');
    window.location.href = "/login/"
  }

  return (
    <div>
      <div className="dashboard-sidebar">
        <div className="dashboard-sidebar-inner" data-simplebar>
          <div className="dashboard-nav-container">
            <a href="javascript:;" className="dashboard-responsive-nav-trigger">
              <span className="hamburger hamburger--collapse">
                <span className="hamburger-box">
                  <span className="hamburger-inner" />
                </span>
              </span>
              <span className="trigger-title">Dashboard Navigation</span>
            </a>
            <div className="dashboard-nav">
              <div className="dashboard-nav-inner">
                <ul>
                  <li className="active-submenu"><Link to="/dashboard/"><i className="icon-material-outline-dashboard" /> Dashboard</Link></li>
                  <li><Link to="/dashboard/messages/"><i className="icon-material-outline-question-answer" /> Messages</Link></li>
                  {auth_data.role == 0 ? <li><Link to="/dashboard/bookmarks/"><i className="icon-material-outline-star-border" /> Bookmarks</Link></li> : false}
                  {/* <li><Link to="/dashboard/reviews/"><i className="icon-material-outline-rate-review" /> Reviews</Link></li> */}
                  {auth_data.role == 2 ? <li><Link to="/dashboard/subscription/"><i className="icon-material-outline-assignment" /> Subscription</Link></li> : false}
                </ul>
                <ul>
                  <li><a href="javascript:;"><i className="icon-material-outline-business-center" />
                    Jobs</a>
                    <ul>
                      {
                        auth_data.role == 2 ? <>
                          <li><Link to="/dashboard/manage-jobs/">Manage Jobs <span className="nav-tag">{jobs && jobs.length}</span></Link></li>
                          <li><Link to="/dashboard/post-a-job/">Post a Job</Link></li>
                        </> : <>
                          <li><a href="/job-listing/">New Jobs <span className="nav-tag">3</span></a></li>
                          <li><Link to="/dashboard/applied-jobs/">Applied Jobs</Link></li>
                          <li><Link to="/dashboard/save-jobs/">Save Jobs</Link></li>
                          
                        </>
                      }
                    </ul>
                  </li>
                </ul>
                {auth_data.role == 2 ? <ul>
                  <li><a href="javascript:;"><i className="icon-material-outline-business-center" />
                    Talent Search</a>
                    <ul>
                      <li><a href="/candidate-listing">Search for Candidates</a></li>
                      <li><Link to="/dashboard/save-candidates/">Saved Candidates</Link></li>
                    </ul>
                  </li>
                </ul> : false}
                <ul>
                  <li><Link to="/dashboard/setting/"><i className="icon-material-outline-settings" /> Settings</Link></li>
                  <li><Link to="/log" onClick={Logout}><i className="icon-material-outline-power-settings-new" /> Logout</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SideBar

