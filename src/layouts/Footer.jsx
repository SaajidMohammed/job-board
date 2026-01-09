import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-1">
          <h3 className="text-xl font-bold text-blue-600 mb-4">JobBoard</h3>
          <p className="text-gray-500 text-sm">
            Connecting the best talent with the most innovative companies
            worldwide.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-gray-900 mb-4">For Candidates</h4>
          <ul className="text-gray-500 text-sm space-y-2">
            <li>Browse Jobs</li>
            <li>Job Alerts</li>
            <li>Applied Jobs</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-gray-900 mb-4">For Employers</h4>
          <ul className="text-gray-500 text-sm space-y-2">
            <li>Post a Job</li>
            <li>Hiring Solutions</li>
            <li>Pricing</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-gray-900 mb-4">Support</h4>
          <ul className="text-gray-500 text-sm space-y-2">
            <li>Help Center</li>
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-gray-200 text-center text-gray-400 text-xs">
        © 2026 JobBoard Inc. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
