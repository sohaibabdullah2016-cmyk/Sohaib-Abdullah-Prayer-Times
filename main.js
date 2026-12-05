const city_title=document.getElementById("city-title")
const city_select=document.getElementById("city-select")
const current_date=document.getElementById("current-date")
const prayer_times=["Fajr","Sunrise","Dhuhr","Asr","Maghrib","Isha"]

function dateformat(date){
    return date.toLocaleDateString('ar-EG',{
        weekday:'long' ,year:'numeric' ,month:'long' ,day:'numeric'
    })
}



async function fetchprayertimes(city){
    city_title.textContent=`مواقيت الصلاة - ${city_select.options[city_select.selectedIndex].text}`
    const today=new Date()
     dateformat(today)
     current_date.textContent=dateformat(today)

     const day=today.getDate()
     const month=today.getMonth()+1
     const year=today.getFullYear()

     try{
        const response= await fetch(`https://api.aladhan.com/v1/timingsByCity/${day}-${month}-${year}?city=${city}&country=Egypt&method=5`)
        const data= await response.json()
        
        if (data.code == 200 && data.data){
        const timings=data.data.timings
        prayer_times.forEach(id => document.getElementById(id).textContent=timings[id])      
        
     }

       else{
        alert("فشل في جلب مواقيت الصلاة")
     }
}

     catch{
        alert("خطأ في جلب مواقيت الصلاة ")
     }


}

city_select.addEventListener('change',()=>fetchprayertimes(city_select.value) )

fetchprayertimes(city_select.value)