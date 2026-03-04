import React from "react";

function Hello() {
  return <h2>Hello REACT</h2>;
}
function Welcome() {
  return <h2>Welcome ta a React Class</h2>;
}
function Header({ message }) {
  return <h1>{message}</h1>;
}
function Two() {
  return (
    <div>
      <p>First</p>
      <p>Second</p>
    </div>
  );
}
function MyName() {
  return <p>My name is User</p>;
}
function HelloUser() {
  const nam = "UserS";
  return <p>Hello {nam}</p>;
}
function Sum() {
  return <h3>{10 + 20}</h3>;
}
function Admin() {
  const c = true;
  const f=false;
  return <p>{c && "Admin User"}</p>;
}

function User({n}) {
  return <p>User Name: <h1>{n}</h1></p>;
}
function Person({n,a}) {
  return (
    <p>
      Name: {n},Age:{a}
    </p>
  );
}
function Title({t}) {
  return <h1>{t}</h1>;
}

function Button({l}) {
  return <button>{l}</button>;
}

function Status({Log}) {
  return <p>{Log ?"Logged In":"Logged Out"}</p>;
}
function Info({u}) {
  return (
    <p>
 Name: {u.name} | Email: {u.email} </p>
  );
}

function Skills({ sk }) {
  return (
    <ul>
      {sk.map((skill, index) => (
        <li key={index}>{skill}</li>
      ))}
    </ul>
  );
}


function Card({t,des}) {
  return (
    <div style={{border:"3px solid green",padding:"5px",margin:"15px"}}>
      <h3>{t}</h3>
      <p>{des}</p>
    </div>
  );
}

function Child1({d}) {
  return <p>Child One: {d}</p>;
}

function Child2({d}) {
  return <p>Child Two: {d}</p>;
}

function Parent() {
  return (
    <div>
      <Child1 d="How are you Child One ?" />
      <Child2 d="How are you Child Two ?" />
    </div>
  );
}

function ChildBut({ onClick }) {
  return <button onClick={onClick}>Click Me</button>;
}

function ParentFun() {
  const show = () => {
    alert("Button Clicked!");
  };

  return <ChildBut onClick={show} />;
}
function Content({mes}) {
  return <p>{mes}</p>;
}

function Footer({mes}) {
  return <h4>{mes}</h4>;
}

function App() {
  return (
    <div>
      <Header mes="This is Header TAG" />
      <Content mes="This is Content TAG" />
      <Footer mes="This is Footer TAG" />

      <Hello />
      <Welcome />
      <Two />
      <MyName />
      <HelloUser />
      <Sum />
      <Admin />

      <User n="Dharaneesh" />
      <Person n="Harry" a={35} />
      <Title t="React props sample" />
      <Button l="Submit" />
      <Status Log={true} />

      <Info u={{ name: "User1", email: "user123@gmail.com" }} />
      <Skills sk={["HTML", "CSS", "React"]} />

      <User name="User 0" />
      <User name="User 1" />
      <User name="User 2" />

      <Card t="Card A" des="This is card A" />
      <Card t="Card B" des="This is card B" />
      <Card t="Card C" des="This is card C" />

      <Parent />
      <ParentFun />
    </div>
  );
}

export default App;