import { useState, useEffect } from "react";
import axios from "axios";
import './blog.css';
function Blog(){
    const [data,setData] = useState([]);
    useEffect(()=>{
        axios.get("https://jsonplaceholder.typicode.com/comments").then(res=>res.data).then(d=>setData(d));
    },[data]);
    console.log(data);
    return(
        <div className='home'>
            <div className='header'>
                <h1>My Blog</h1>
            </div>
            <div>
            {
                data.map((obj)=>{
                    return(
                        <div className="main">
                            <h2>{obj.name}</h2>
                            <p>{obj.body}</p>
                        </div>
                    );
                })
            }
            </div>
        </div>
    );
}
export default Blog