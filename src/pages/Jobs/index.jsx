import { useEffect, useState } from "react"
import Navbar from "../../components/Navbar"
import { Link } from "react-router-dom"


const Jobs = () => {

  const [filters,setFilters] = useState({ filteration: [] })
  const [jobs,setJobs] = useState([])

  async function callFilterApi(url) {
    const resJson = await fetch(url)
    const {data} = await resJson.json()
    setFilters(data)
  }

  async function callJobsApi(url) {
    const resJson = await fetch(url)
    const {data} = await resJson.json()
    setJobs(data)
  }

  useEffect(() => {
    async function loadData() {
      await callFilterApi("https://api.hiringmine.com/api/filterations/all")
      await callJobsApi("https://api.hiringmine.com/api/jobAds/all?limit=10&pageNo=1&keyWord=&category=&isPending=false&skills=")
    }

    loadData()
  },[])

  return (
    <div>
        <Navbar/>
      <h1>jobs</h1>

    <div className="flex justify-around">
      {filters.filteration?.map((filter) => {
        return (
          <div key={filter.filterationName}>
            <select name="category" id="">
              <option value="Developer">{filter.filterationName}</option>
              {filter?.filterationOptons?.map((option) => (
                <option key={option.title} value="Developer">
                  {option.title}
                </option>
              ))}
            </select>
          </div>
        )
      })}
    </div>

    <h1>Our Jobs</h1>

    {
      jobs.slice(0,3).map(({companyName,
                            designation,
                            payRangeStart,
                            country,
                            city,
                            _id})=> {
        return (
           <Link to={`/jobs/${_id}`} className="flex flex-col gap-2 h-40 border-2 text-center">
        <h2>{companyName}</h2>
        <h1>{designation}</h1>
        <h4>{payRangeStart || "No Salary Disclosed"}</h4>
        <h5>{country}</h5>
        <h5>{city}</h5>
      </Link>
        )
      })
    }

  
    </div>
  )
}

export default Jobs
