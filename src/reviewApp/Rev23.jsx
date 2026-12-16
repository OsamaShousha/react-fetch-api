import React from 'react';

// Level 1: Props Practice
const Greeting = ({name})=>{
  return <h2>Hello, {name}  👋</h2>;
}
const Greeting_2 = ({src})=>{
  return <img src={src} alt="Image" />
}

const UserCard = ({name, role, age, isOnline})=>
  {
    return(
      <div style={{border:"1px solid", padding: "10px", margin: "10px 0",
        borderRadius:"8px"
      }}>
       <h3>{name}-{age} years old</h3> 
       <p>Role: {role}</p>
       <p>Statis: {isOnline ? "🟢 Online" : "🔴 Offline" }</p>
        </div>
    )
  }

const Rev23 = () => {
  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>📦 Props Playground (Rev23)</h1>
       <Greeting name="Osama"/>
       <Greeting name="Sara"/>
       <UserCard name="Eba" role="Web" age={67}
       isOnline={true} />
       <UserCard name="Sara" role="Designer" age={24}
       isOnline={false} />

       <Greeting_2 src="placholde.com/140/140"/>
    </div>
  );
};

export default Rev23;

