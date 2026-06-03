import { useEffect, useState } from "react"
import Navbar from "../../components/Navbar"

const Home = () => {

  const [jobs,setJobs] = useState([])
  const [users,setUsers] = useState([])
  console.log("===>" , users)

  function callApi(url) {
    fetch(url)
        .then((res) =>res.json())
        .then((res) => {
           const {data} = res
           setJobs(data)
        })
        .catch((err) => console.log(err) )
  }

    function callUserApi(url) {
    fetch(url)
        .then((res) =>res.json())
        .then((res) => {
           const {data} = res
           setUsers(data)
        })
        .catch((err) => console.log(err) )
  }

  useEffect(() => {
      callApi('https://api.hiringmine.com/api/jobAds/all?limit=10&pageNo=1&keyWord=&category=&isPending=false&skills=')
      callUserApi('https://api.hiringmine.com/api/users/home?sortBy=mostViewed') 
    },[])
  return (
    <div>
        <Navbar/>
      <h1 className="text-center">Home</h1>

     {
      jobs.slice(0,3).map(({companyName,
                            designation,
                            payRangeStart,
                            country,
                            city})=> {
        return (
           <div className="flex flex-col gap-2 h-40 border-2 text-center">
        <h2>{companyName}</h2>
        <h1>{designation}</h1>
        <h4>{payRangeStart || "No Salary Disclosed"}</h4>
        <h5>{country}</h5>
        <h5>{city}</h5>
      </div>
        )
      })
     }

        {
      users.map(({frisrName,
                  jobTitle,
                  lastName,
                  profilePic,
                  userName})=> {
        return (
        <div className="flex flex-col gap-2 h-60 border-2 text-center items-center">
        <img className="w-25 h-25 rounded-full" src={profilePic} alt="user pic" /> 
        <h2>{frisrName} {lastName}</h2>
        <h1>{jobTitle}</h1>
        <h4>{userName}</h4>
        
        
      </div>
        )
      })
     }
    </div>
  )
}

export default Home
