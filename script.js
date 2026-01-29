function login(){
  document.getElementById("loginBox").style.display="none";
  document.getElementById("dashboard").style.display="block";
}

/* DARK MODE */
function toggleDark(){
  document.body.classList.toggle("dark");
}

/* LIVE GAS VALUES */
setInterval(()=>{
  let h2s = Math.floor(Math.random()*100);
  let ch4 = Math.floor(Math.random()*10);

  document.getElementById("h2s").innerText=h2s;
  document.getElementById("ch4").innerText=ch4;

  let status=document.getElementById("status");
  let card=document.getElementById("gasCard");

  if(h2s>50){
    status.innerText="DANGER";
    card.classList.add("danger");
  } else {
    status.innerText="SAFE";
    card.classList.remove("danger");
  }

  drawChart(h2s);

},2000);

/* SIMPLE CHART */
let canvas=document.getElementById("chart");
let ctx=canvas.getContext("2d");

function drawChart(value){
  ctx.clearRect(0,0,200,150);
  ctx.fillStyle="green";
  ctx.fillRect(50,150-value,50,value);
}
