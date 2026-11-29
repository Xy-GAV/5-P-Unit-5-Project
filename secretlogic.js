let name = " "
const CDcase = document.getElementById("CDcase")
let playing = false
let varURI = "spotify:track:1L6ymppWvonsBdQhuBLaJS"
let activeChara = " "


if(activeChara === "Hypothesis"){
  varURI = "spotify:track:1L6ymppWvonsBdQhuBLaJS"
}


window.onSpotifyIframeApiReady = (IFrameAPI) => {
  const element = document.getElementById('songFrameContain');
  const options = {
      uri: varURI,
      width: 0,
      height: 0,
    };
  const callback = (EmbedController) => {
    // document.getElementById('henlo').onclick = function(){
    //   EmbedController.play();
    // }
    CDcase.onclick = function() {
  if(playing===false){
    EmbedController.play();
    playing=true
   } else{
    EmbedController.pause();
    playing=false
   }
   console.log(playing)
}
  };
  IFrameAPI.createController(element, options, callback);

  
};




$("#textinput").on('keyup', function (e) {
    if (e.key === 'Enter' || e.keyCode === 13) {
        submitfunc()
    }
});



// CDcase.onclick = function() {togglePlay()}




function submitfunc(){
  name = document.getElementById("textinput").value;
  //if it's empty, name = nothing instead of the last input
  if(document.getElementById("textinput").value === ""){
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

