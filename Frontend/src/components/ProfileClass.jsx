import React from 'react'
import UserContext from "../utils/UserContext"


class ProfileClass extends React.Component {
    constructor() {
        super()
        this.state = {
            userData:null
        }
        console.log("ctr is called");
        
        
    }

   async componentDidMount(){
       const data = await fetch("https://api.github.com/users/RajatSharma4")
       const resData = await data.json()
    //    console.log(resData);
       this.setState({
        userData:resData
   })
//    console.log("mount is called");   

   this.timer = setInterval(()=>{
    // console.log("Rajat Sharma");
    
   }, 1000)
    }

    componentDidUpdate(){
        // console.log("update is called");
        
    }

    componentWillUnmount(){
        // console.log("will Unmount is called");
        clearInterval(this.timer)
        
    }

    render() {
        console.log("render is called");
        
        if(this.state.userData === null){
            return <h1>Loading...</h1>
        }

        const{name, avatar_url} = this.state.userData
        
        return  (
            <div style={{
                "border":"1px solid black"
            }}>
                <h1>Profile class based component</h1>

                <UserContext.Consumer>
                    {(data)=>(
                            <h3>Name: {data.name}</h3>
                    )}
                </UserContext.Consumer>

                <img src={avatar_url} alt="" />
               
               


            </div>
        )
    }
}
export default ProfileClass
