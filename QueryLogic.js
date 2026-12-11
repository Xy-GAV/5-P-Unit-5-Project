const queryInputContainer = document.getElementById("queryInputContainer")
const Qtextinput = document.getElementById("Qtextinput")
const QInputPlaceholder = document.getElementById("QInputPlaceholder")
const submitbutton = document.getElementById("submitbutton")


let name = " "
let activeChara = " "
let recognized = false


let Qplaceholder = [
  "Enter Query",
  "Person",
  "Place",
  "Thing",
  "e.g: Thing, Tai",
  "Place, TerraFirma"
]


$("#Qtextinput").on('keyup', function (e) {
    if (e.key === 'Enter' || e.keyCode === 13) {
        submitfunc();
    }
});

function submitfunc(){
  name = document.getElementById("Qtextinput").value;
  //if it's empty, name = nothing instead of the last input
  if(document.getElementById("Qtextinput").value === ""){
    name=" "
  }
  console.log(name);
  changeScene();
}

function changeScene(){
  if(name.toLowerCase()==="hypothesis" || name.toLowerCase()==="hypothesis sol" || name.toLowerCase()==="hypothesis, sol"){
    recognized = true
    activeChara = "Hypothesis"
    console.log("Hype scene")
  }
  else if(name.toLowerCase()==="cardinal" || name.toLowerCase()==="cardinal direction" || name.toLowerCase()==="cardinal direction, pol" || name.toLowerCase()==="son of polaris"){
    recognized = true
    activeChara = "Cardinal Direction"
    console.log("Cardinal scene")
  }
  else if(name.toLowerCase()==="hypothetical statement" || name.toLowerCase()==="hypothetical statement, sol"){
    recognized = true
    activeChara = "Hypothetical Statement"
    console.log("hyp state scene")
  }
  else if(name.toLowerCase()==="saint bernard" || name.toLowerCase()==="bernard" || name.toLowerCase()==="banner"){
    recognized = true
    activeChara = "Saint Bernard"
    console.log("Saint Bernard scene")
  }
  else{
    activeChara = " ";
    recognized = false
  }
  console.log(recognized)

  if(recognized === true){
    document.getElementById("QueryIndex").style.display = "none"
    document.getElementById("QueryPage").style.display = "block"
    document.getElementById("InquirySubject").innerText = activeChara

    if(CSS.supports("translate", "random(-30px,30px)","random(-30px,30px)")){
      console.log("random is supported")
    } else{
      console.log("random not supported.")
      
      const pearls = document.querySelectorAll(".pearl")
      pearls.forEach((pearls) => {
        let ranY = getRandomInt(-30,30)
        let ranX = getRandomInt(-30,30)
        console.log(ranY)
        pearls.style.transform = `translateY(${ranY}px)`
        pearls.style.transform = `translateX(${ranX}px)`
      });

    }
    
  }else{
    document.getElementById("InquirySubject").innerText = " "
    document.getElementById("QueryIndex").style.display = "block"
    document.getElementById("QueryPage").style.display = "none"
  }
}

function getRandomInt(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}





if(queryInputContainer.style.display != "none"){
  document.getElementById("QueryPage").style.display = "none"
  changePlaceHolder()
  }

addEventListener("input", (event) => {
  if(Qtextinput.value.length == 0){
      QInputPlaceholder.style.visibility = "visible"
      QInputPlaceholder.style.zIndex = "1"
      submitbutton.style.transform = "translateY(0px)"
    } else{
      QInputPlaceholder.style.visibility = "hidden"
      QInputPlaceholder.style.zIndex= "-10"
      submitbutton.style.transform = "translateY(-250px)"
    }
})

function changePlaceHolder(){
  let i = 0
  console.log(i)

  const IntervalID = setInterval(function(){
    
    if(i < Qplaceholder.length-1){
      i++;
      QInputPlaceholder.innerText = Qplaceholder[i]
        
    }
    else{
      i=0;
      QInputPlaceholder.innerText = Qplaceholder[i]
    }

  },3000);

}














// https://jsfiddle.net/au6opnb0/
//LINES OUGH ITS COMPLCATEDED 

window.addEventListener('DOMContentLoaded', (event) => {
  console.log("henlo")
  connect(
    getId("s1-3"),
    getId("s2-1"),
    "red",
    2
  );
})

function getId(id) {
  const el = document.getElementById(id);
  if(!el) throw Error(`cannot find #${id}`);
  return el;
}

function getOffset( el ) {
    var rect = el.getBoundingClientRect();
    return {
        left: rect.left + window.pageXOffset,
        top: rect.top + window.pageYOffset,
        width: rect.width || el.offsetWidth,
        height: rect.height || el.offsetHeight
    };
}

function connect(div1, div2, color, thickness) { // draw a line connecting elements
    var off1 = getOffset(div1);
    var off2 = getOffset(div2);
    // bottom right
    var x1 = off1.left + off1.width;
    var y1 = off1.top + off1.height;
    // top right
    var x2 = off2.left + off2.width;
    var y2 = off2.top;
    // distance
    var length = Math.sqrt(((x2-x1) * (x2-x1)) + ((y2-y1) * (y2-y1)));
    // center
    var cx = ((x1 + x2) / 2) - (length / 2);
    var cy = ((y1 + y2) / 2) - (thickness / 2);
    // angle
    var angle = Math.atan2((y1-y2),(x1-x2))*(180/Math.PI);
    // make hr
    var htmlLine = "<div style='padding:0px; margin:0px; height:" + thickness + "px; background-color:" + color + "; line-height:1px; position:absolute; left:" + cx + "px; top:" + cy + "px; width:" + length + "px; -moz-transform:rotate(" + angle + "deg); -webkit-transform:rotate(" + angle + "deg); -o-transform:rotate(" + angle + "deg); -ms-transform:rotate(" + angle + "deg); transform:rotate(" + angle + "deg);' />";
    //
    // alert(htmlLine);
    document.body.innerHTML += htmlLine;
}