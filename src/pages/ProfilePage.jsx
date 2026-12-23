// import React from 'react'

// const ProfilePage = (props) => {

//   return (
//     <div>
//       <h1>hello profile user </h1>
//       <h1>{props.name}</h1>
//       <h1>{props.age}</h1>
//     </div>
//   )
// }

// export default ProfilePage









// data destructuring method :





import React from 'react'

const ProfilePage = ({name,age,userName}) => {
  return (
    <div>
        <div  style={{height:200,width:200,backgroundColor:"blue",fontSize:20}}>

        <h1 style={{fontSize:20}}>welcome {name}</h1>
        <h1 style={{fontSize:20}}>your username {userName}</h1>
        </div>
      
    </div>
  )
}

export default ProfilePage
