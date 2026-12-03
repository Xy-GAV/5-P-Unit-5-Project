const queryInputContainer = document.getElementById("queryInputContainer")
const Qtextinput = document.getElementById("Qtextinput")


let Qplaceholder = [
  "Person",
  "Place",
  "Thing",
  "e.g: Thing, Tai!",
  "e.g: Planet, Terra Firma!"

]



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

    activeChara = "Hypothesis"
    console.log("Hype scene")
  }
  else if(name.toLowerCase()==="cardinal" || name.toLowerCase()==="cardinal direction" || name.toLowerCase()==="cardinal direction, pol" || name.toLowerCase()==="son of polaris"){

    activeChara = "Cardinal Direction"
    console.log("Cardinal scene")
  }
  else{
    activeChara = " ";
  }
}



if(queryInputContainer.style.display != "none"){
    changePlaceHolder()
}

function changePlaceHolder(){

  let i = 0

    const IntervalID = setInterval(function(){

      if(i <= Qplaceholder.length){
        i++;
        Qtextinput.placeholder = Qplaceholder[i]
        console.log(i)
      }
      else{
        i=0;
        Qtextinput.placeholder = Qplaceholder[i]
      }

    },1000);

}