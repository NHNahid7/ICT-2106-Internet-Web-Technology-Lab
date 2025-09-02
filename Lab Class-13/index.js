
var button = document.querySelector('button');
button.addEventListener("click", addstyle);

function addstyle() {
    const para = document.getElementById('#paraId');
    para.classList.toggle('styled');
}
// var paraId= document.querySelector('#paraId');
// function addstyle(){
//      paraId.classList.add('para-style');
// }

// function next(){
//       location.href="templates/next.html";
// }

// function backstyle(){
//     location.href="/Lab 13/index.html";
// }



// function addstyle(){
//  var paraId =    document.querySelector('#paraId');
//      paraId.classList.add('para-style');
// }

var button = document.querySelector('button');
button.addEventListener("click", function() {
    var a = 1, b = 3;
    document.writeln(a + b);
});


const names  =['Asd','jgio','dhuj'];

for(let n of names){
    document.writeln(n);
}

let person={
   id : 1 ,
   name: 'Raunaq Jahan',
   profeesion: 'Student'
};

for(let info in person){
    document.writeln("<br/>"+ info );
}

//arrow function

const display = ()=>{
    return "<br/>Hello with return arrow";
}

document.write(display);

// add =(a,b)=> 