import React from 'react'
import Scripts from './Scripts'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <div>
        <div className="dashboard-footer-spacer" />
            <div className="small-footer margin-top-15">
                <div className="small-footer-copyrights">
                © 2023 <strong> Work Wise.</strong> All Right Reserved.
                </div>
                <ul className="footer-social-links">
                <li>
                    <Link to="" title="Facebook" data-tippy-placement="top">
                    <i className="icon-brand-facebook-f" />
                    </Link>
                </li>
                <li>
                    <Link to="" title="Twitter" data-tippy-placement="top">
                    <i className="icon-brand-twitter" />
                    </Link>
                </li>
                <li>
                    <Link to="" title="Google Plus" data-tippy-placement="top">
                    <i className="icon-brand-google-plus-g" />
                    </Link>
                </li>
                <li>
                    <Link to="" title="LinkedIn" data-tippy-placement="top">
                    <i className="icon-brand-linkedin-in" />
                    </Link>
                </li>
                </ul>
            <div className="clearfix" />
        </div>
        <Scripts/>
    </div>
  )
}

export default Footer
