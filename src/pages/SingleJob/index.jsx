import { useParams } from "react-router-dom"


const SingleJob = () => {

    const abc = useParams()
    console.log(abc, "====>")
  return (
    <div>
      <h1>{abc.specialUniqeId}</h1>
    </div>
  )
}

export default SingleJob
