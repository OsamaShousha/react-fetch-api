import {getImageUrl} from "./images.js"



function Avatar({person, size}){
    
    return(
     <>
    <h1>Hello</h1>
     
     <img
      className="avatar"
       src={getImageUrl(person)}
         alt={person.name}
        width={size}
       height={size}
    />


</>
    );
}

export default function Profile(){
    return(
       <div className="card">

       <Avatar
         size={50}
       person={{name:"Lin Lanying",
       imageId:'1bX5QH6',
       
    }}
                   
        />
       <Avatar
                 size={50}
       person={{name:"Lin Lanying",
       imageId:'1bX5QH6'
       }}
       
       />
       <Avatar
       size={50}
       person={{name:"Lin Lanying",
       imageId:'1bX5QH6'

       }}
       
       
       />

       <Clock
            color="red"
            time={new Date().toLocaleTimeString()}
          
       />
       </div>

         
    );
}

export function Clock({color, time}){
    return(
       <h2 style={{color: color}}>
        {time}
        </h2>
    );
}