// create elemnt through js

// const { createElement } = require("react");

//4
const React = {
    createElement: function(tag,styles,children){
        const element = document.createElement(tag);
          
          if(typeof children === 'object'){
            for(let val of children)
            element.append(val);
          }

        else
        element.innerText = children;
        
        for(let key in styles)
        {
            element.style[key]=styles[key];
        }
        return element;
    }
}
//5
const ReactDOM ={
    render : function(element,root){
        root.append(element);
    }
}

//3
const header1 = React.createElement('h1',{fontSize : "30px",backgroundColor : "Blue" ,color:"white"},"Hello coder army");
const header2 = React.createElement('h2',{fontSize: "25px",backgroundColor: "black",color:"white"},"kaise ho aap log");
//1.
// const header1 =document.createElement('h1');
// header1.innerText = "Hello coder army";
// header1.style.backgroundColor = "blue";
// header1.style.fontSize = "30px";
// header1.style.color = "white";


// const header2 =document.createElement('h2');
// header2.innerText = "Kaise ho aap log";
// header2.style.backgroundColor = "black";
// header2.style.fontSize = "25px";
// header2.style.color = "white";

//2
// const root = document.getElementById('root');
// root.append(header1);
// root.append(header2);


// rendering : dom manipulate krne k liye oprtn prform ho
// dom manipulate means html file me changes..



//7
// unordered list

const li1 = React.createElement('li',{},"HTML");
const li2 = React.createElement('li',{},"CSS");
const li3 = React.createElement('li',{},"JavaScript");

const Ul =React.createElement('ul' ,{fontSize :"30px",backgroundColor:"blue",color:"white"},[li1,li2,li3]);

//6
ReactDOM.render(header1,document.getElementById('root'));
ReactDOM.render(header2,document.getElementById('root'));
ReactDOM.render(Ul,document.getElementById('root'));