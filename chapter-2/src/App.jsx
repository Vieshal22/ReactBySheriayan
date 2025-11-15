import React from 'react'
import Section1 from './components/section1/Section1'
import Section2 from './components/section2/section2'

const App = () => {

  const users = [
    {

      "image": "https://plus.unsplash.com/premium_photo-1675349488583-5e3473df6c2c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cHJvZmVzc2lvbiUyMHdvcmtpbmclMjBwZW9wbGV8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500",
      "name": "John Doe",
      "intro": "A seasoned software engineer with 15 years of experience in developing scalable web applications using JavaScript and Python.",
      "tag": "Software Engineer"
    },
    {

      "image": "https://images.unsplash.com/photo-1693008748938-cb8e0c35307f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHByb2Zlc3Npb24lMjB3b3JraW5nJTIwcGVvcGxlfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500",
      "name": "Jane Smith",
      "intro": "A UX/UI designer specializing in creating intuitive and engaging user experiences for mobile and web platforms.",
      "tag": "Product Designer"
    },
    {

      "image": "https://images.unsplash.com/photo-1620828771830-fb3fa87866b6?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHByb2Zlc3Npb24lMjB3b3JraW5nJTIwcGVvcGxlfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500",
      "name": "Peter Jones",
      "intro": "An expert in digital marketing, with a focus on SEO, content strategy, and social media campaigns for B2B clients.",
      "tag": "Digital Marketer"
    },
    {

      "image": "https://plus.unsplash.com/premium_photo-1675349488583-5e3473df6c2c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cHJvZmVzc2lvbiUyMHdvcmtpbmclMjBwZW9wbGV8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500",
      "name": "John Doe",
      "intro": "A seasoned software engineer with 15 years of experience in developing scalable web applications using JavaScript and Python.",
      "tag": "Software Engineer"
    },
    {

      "image": "https://images.unsplash.com/photo-1693008748938-cb8e0c35307f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHByb2Zlc3Npb24lMjB3b3JraW5nJTIwcGVvcGxlfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500",
      "name": "Jane Smith",
      "intro": "A UX/UI designer specializing in creating intuitive and engaging user experiences for mobile and web platforms.",
      "tag": "Product Designer"
    },
    {

      "image": "https://images.unsplash.com/photo-1620828771830-fb3fa87866b6?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHByb2Zlc3Npb24lMjB3b3JraW5nJTIwcGVvcGxlfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500",
      "name": "Peter Jones",
      "intro": "An expert in digital marketing, with a focus on SEO, content strategy, and social media campaigns for B2B clients.",
      "tag": "Digital Marketer"
    }
  ]

  return (
    <div>
      <Section1 users={users} />
      <Section2 />
    </div>
  )
}

export default App