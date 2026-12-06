const queryInputContainer = document.getElementById("queryInputContainer")
const Qtextinput = document.getElementById("Qtextinput")
const QInputPlaceholder = document.getElementById("QInputPlaceholder")

let name = " "
let activeChara = " "
let recognized = false


let Qplaceholder = [
  "Enter Query",
  "Person",
  "Place",
  "Thing",
  "e.g: Thing, Tai",
  "Place, Terra Firma"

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
  else{
    activeChara = " ";
    recognized = false
  }
  console.log(recognized)
}


if(queryInputContainer.style.display != "none"){
  changePlaceHolder()
  }
addEventListener("keydown", (event) => {
  if(Qtextinput.value.trim().length == 0){
      QInputPlaceholder.style.visibility = "visible"
      QInputPlaceholder.style.zIndex = "1"
    } else{
      QInputPlaceholder.style.visibility = "hidden"
      QInputPlaceholder.style.zIndex= "-10"
    }
})

addEventListener("mousemove", (event) => {
  if(Qtextinput.value.trim().length == 0){
      QInputPlaceholder.style.visibility = "visible"
      QInputPlaceholder.style.zIndex = "1"
    } else{
      QInputPlaceholder.style.visibility = "hidden"
      QInputPlaceholder.style.zIndex= "-10"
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