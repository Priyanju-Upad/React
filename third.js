// 1
const element=React.createElement("h1",{id:"first",className: "Pinki",style:{backgroundColor: "blue",color :"white"}},"Hello Coder Army");

// 4
const element2=React.createElement("h2",{id:"sec",className: "Pinki",style:{backgroundColor: "black",color :"white"}}," Army");

// 6
const div1 = React.createElement('div',{},[element,element2]);


2// const roots=document.getElementById('root');
// ReactDOM.render(element,roots);  

// 3
const Reactroot= ReactDOM.createRoot(document.getElementById('root'));
// root.render(element);
// 5
// root.render(element2);

// 7
Reactroot.render(div1);

//JSX

{/* <div>
    <h1>
        <p>hello</p>
    </h1>
// </div> */}