function displayTime(){
     var dateTime= new Date();
     var hrs = dateTime.getHours();
     var min = dateTime.getMinutes();
     var sec = dateTime.getSeconds();
     var session = document.getElementById('session');
     if (hrs>=12) {
        session.innerHTML= "PM"
     }else{
        session.innerHTML = "AM"
     }
     if (hrs>12) {
        hrs = hrs-12;
     }

     min = ("0"+min).slice(-2);
     sec = ("0"+sec).slice(-2);
     document.getElementById('hours').innerHTML = hrs;
     document.getElementById('minutes').innerHTML = min;
     document.getElementById('seconds').innerHTML = sec;
}
setInterval((displayTime),10);

const btn = document.getElementById('btn');
const showTime = document.querySelector('span');

btn.addEventListener('click',function(){
   document.getElementById('hours').style.display = 'block'
   document.getElementById('dotes').style.display = 'block'
   document.getElementById('minutes').style.display = 'block'
   document.getElementById('dotes2').style.display = 'block'
   document.getElementById('seconds').style.display = 'block'
   document.getElementById('session').style.display = 'block'
   document.querySelector('h1').style.display = 'none'
})



