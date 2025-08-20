 function updateClock() {
   let now = moment();

    let h = now.format("hh");  
    let m = now.format("mm");   
    let s = now.format("ss");  
   let = now.format("A");
   
    document.getElementById("hours").innerText = h;
    document.getElementById("minutes").innerText = m;
    document.getElementById("seconds").innerText = s;
    document.getElementById("ampm").innerText = ampm;
  }

  setInterval(updateClock, 1000);
  updateClock();