const rovars = [
    
     {id:"R 01", zone:"Library",status:"online",battery:92,temperature:32,sonar:150,speed:1.2} 
     {id:"R 02", zone:"R block",status:"online",battery:85,temperature:31,sonar120,speed:1.3}
     {id:"R 03", zone:"c block",status:"online",battery:80,temperature:30,sonar100,speed:1.4} 
     {id:"R 04", zone:"s block",status:"online",battery:55,temperature:36,sonar:95,speed:1.0}
     {id:"R 05", zone:"sk block",status:"online",battery:65,temperature:34,sonar110,speed:1.1}
     {id:"R 06", zone:"c block",status:"online",battery:75,temperature:33,sonar:60,speed:0.8}       
    
]
let selectedRovar;
let historyData;
function updateClock() {
    const clock = document.getElementById("clock");
    if (clock)
        clock.textContent = new Date().toLocaleTimeString();
}
// Run once now, then repeat every 1000 ms
updateClock();
setInterval(updateClock, 1000);
function renderFleet(){
    const body=document.getElementById("fleet-body");

    const search=document.getElementById("rovar-search").value.toLowerCase();

    if(!body) return;
    body.innerHTML="";
    rovars.filter(rovar=>rovar.id.toLowerCase().includes(search)||
    rovar.zone.toLowerCase().includes(search)).forEach(rovar=>{
        const row=document.createElement("tr");
        if(rovar.id === selectedRovar?.id){
            roe.classList.add("selected-row");
        } 
    })
    row.innerHTML={'
    <td>${rovar.id}</td>
    <td>${rovar.zone}</td>
    <td>${rovar.status}</td>
    <td>${rovar.battery}</td>
    <td>${rovar.temperature}</td>
    <td>${rovar.sonar}</td>
    <td>${rovar.speed}</td>';
    row.addEventListener("click",()=>{
        selectedRovar=rovar;
        renderFleet();
    });
    body.appendChild(row);
    
}