import React from 'react'
import Card from './components/Card'

const App = () => {

  const people = [
    {
      name: "Ava Johnson",
      profilePic: "https://randomuser.me/api/portraits/women/21.jpg",
      jobRole: "Frontend Developer",
      experience: 4,
      skills: ["React", "JavaScript", "CSS", "HTML"],
      age: 27,
      ratePerHour: 45
    },
    {
      name: "Ethan Miller",
      profilePic: "https://randomuser.me/api/portraits/men/35.jpg",
      jobRole: "Backend Engineer",
      experience: 6,
      skills: ["Node.js", "Express", "MongoDB", "AWS"],
      age: 32,
      ratePerHour: 60
    },
    {
      name: "Sophia Brown",
      profilePic: "https://randomuser.me/api/portraits/women/12.jpg",
      jobRole: "UI/UX Designer",
      experience: 5,
      skills: ["Figma", "Adobe XD", "Illustrator", "Prototyping"],
      age: 29,
      ratePerHour: 50
    },
    {
      name: "Liam Smith",
      profilePic: "https://randomuser.me/api/portraits/men/41.jpg",
      jobRole: "Full Stack Developer",
      experience: 7,
      skills: ["React", "Node.js", "GraphQL", "TypeScript"],
      age: 34,
      ratePerHour: 70
    },
    {
      name: "Mia Davis",
      profilePic: "https://randomuser.me/api/portraits/women/33.jpg",
      jobRole: "Data Scientist",
      experience: 5,
      skills: ["Python", "Pandas", "TensorFlow", "Machine Learning"],
      age: 31,
      ratePerHour: 65
    },
    {
      name: "Noah Wilson",
      profilePic: "https://randomuser.me/api/portraits/men/16.jpg",
      jobRole: "DevOps Engineer",
      experience: 8,
      skills: ["Docker", "Kubernetes", "CI/CD", "AWS"],
      age: 36,
      ratePerHour: 75
    },
    {
      name: "Isabella Garcia",
      profilePic: "https://randomuser.me/api/portraits/women/45.jpg",
      jobRole: "Mobile App Developer",
      experience: 4,
      skills: ["Flutter", "Dart", "Firebase", "UI Design"],
      age: 26,
      ratePerHour: 48
    },
    {
      name: "Oliver Martinez",
      profilePic: "https://randomuser.me/api/portraits/men/28.jpg",
      jobRole: "Cybersecurity Specialist",
      experience: 9,
      skills: ["Network Security", "Penetration Testing", "Python", "SIEM"],
      age: 38,
      ratePerHour: 85
    },
    {
      name: "Charlotte Lee",
      profilePic: "https://randomuser.me/api/portraits/women/56.jpg",
      jobRole: "Product Manager",
      experience: 10,
      skills: ["Agile", "Scrum", "Roadmapping", "Leadership"],
      age: 37,
      ratePerHour: 90
    },
    {
      name: "James Anderson",
      profilePic: "https://randomuser.me/api/portraits/men/50.jpg",
      jobRole: "AI Engineer",
      experience: 6,
      skills: ["Python", "PyTorch", "NLP", "Deep Learning"],
      age: 33,
      ratePerHour: 80
    }
  ];



  return (
    <div className="parent  flex flex-wrap p-5 m-5  border-dark border-2 rounded-xl shadow-2xl justify-around">
      {people.map((el, idx) => {
        return <Card key={idx} name={el.name} pic={el.profilePic} job={el.jobRole} age={el.age} experience={el.experience} rate={el.ratePerHour} skills={el.skills} />
      })}

    </div>
  )
}

export default App

