import React, { useEffect, useState } from 'react'
// import { useLoaderData } from 'react-router-dom'

// function Github() {
//     const data = useLoaderData()
//     console.log(data)
// //   const [data, setData] = useState({})

// //   useEffect(() => {
// //     fetch('https://api.github.com/users/shreyaslande1')
// //       .then(response => response.json())
// //       .then(data => {
// //         console.log(data)
// //         setData(data)
// //       })
// //   }, [])

//   return (
//     <div className='text-center m-4 bg-gray-600 text-white p-4 text-3xl'>
//       Github followers : {data.followers}
//       <img
//         src={data.avatar_url}
//         alt="Git picture"
//         width={300}
//       />
//     </div>
//   )
// }

// export default Github

// export const githubInfoLoader = async()=>{
//     const response = await fetch('https://api.github.com/users/shreyaslande1')
//     return response.json()
// }
// Github.jsx
import { useLoaderData } from "react-router-dom";

function Github() {
  const data = useLoaderData();

  return (
    <div className="text-center m-4 bg-gray-600 text-white p-4 text-3xl">
      Github followers: {data.followers}
      <img
        src={data.avatar_url}
        alt="Git picture"
        width="300"
      />
    </div>
  );
}

export default Github;

export const githubInfoLoader = async () => {
  const response = await fetch(
    "https://api.github.com/users/hiteshchoudhary"
  );

  console.log(response.status);

  const data = await response.json();
  console.log(data);

  return data;
};