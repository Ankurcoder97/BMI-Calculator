// //   create an element
// // function attach(content){
// // const element = document.createElement('li');
// // element.innerHTML = content;

// // const element2 = document.createElement('li');
// // element2.innerHTML = content+"v2.0";
// // const parent = document.getElementById("root");
// // // parent.appendChild(element);
// // parent.append(element, element2 );
// // }

// // attach("TS");
// // attach("React");
// // attach("Node");


// // **************Text Node******************

// // const element = document.createTextNode("Hello coder Army");

// // const parent = document.getElementById("root");

// // parent.append(element);


// //*********** Attribute Node *************

// // access to first list
// // const element = document.createAttribute("id");

// // element.value = "first";

// // const curr_list = document.querySelector('li');
// // curr_list.setAttributeNode(element);


// // access to second list
// // const parent = document.getElementById("root");
// // parent.children[1].setAttributeNode(element);


// // access attribute of a element

// // const element  = document.getElementById("root");
// // // console.log(element.getAttribute("class"));

// // element.setAttribute("Custom","20");
// // element.setAttribute("class","rohan");
// // element.removeAttribute("custom");


// // ****************Add Nodes to the DOM*********************

// const parent = document.getElementById("root");
// //array
// const element = document.createElement('li');
// element.innerHTML ="TS";
// //data
// // parent.prepend(element);
// // parent.append(element);

// const ss = parent.children[1];
// // parent.insertBefore(element,ss)
// // ;

// parent.replaceChild(element,ss);

// const parent = document.getElementById("root");
// // parent.innerHTML += "<li>TS</li>";

// const element = document.createElement("div");
// element.innerHTML = "Hello coder Army";

// parent.insertAdjacentElement("beforebegin",element);

// parent.insertAdjacentElement("afterbegin",element);

// parent.insertAdjacentElement("afterend",element);


//Delete node or element

document.querySelector('li').remove();

