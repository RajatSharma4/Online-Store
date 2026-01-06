
import React from 'react'
import Profile from './Profile'
import ProfileClass from './ProfileClass'
import { Component } from 'react'

class About extends Component {
  constructor() {
    super()
  }

  componentDidMount() {
    // console.log("parent mount is called");
  }

  render() {
    return (
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Page Heading */}
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-10">
          About Us
        </h1>

        <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto mb-12">
          Welcome to <span className="font-semibold text-blue-600">AJIO</span> clone. 
          This is a demo project built using React & Tailwind CSS. 
          We are passionate about delivering stylish, affordable fashion and seamless 
          online shopping experiences. Meet our awesome team below 👇
        </p>

        {/* Team Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-8">
          {/* Functional Component */}
          <div className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition">
            <Profile
              name="Vaibhav Patel"
              address="Alambagh"
              email="vaibhav@gmail.com"
            />
          </div>

          {/* Class Component */}
          <div className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition">
            <ProfileClass
              name="Aman Yadav"
              address="Charbagh"
              email="aman@gmail.com"
            />
          </div>
        </div>
      </div>
    )
  }
}

export default About

