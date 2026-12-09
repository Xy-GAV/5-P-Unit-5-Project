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
    
  }else{
    document.getElementById("InquirySubject").innerText = " "
    document.getElementById("QueryIndex").style.display = "block"
    document.getElementById("QueryPage").style.display = "none"
  }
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