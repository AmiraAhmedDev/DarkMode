// SETTING & CLOSE 
var setting=document.getElementById("setting");
var panel=document.getElementById("panel");
setting.addEventListener("click",function(){  
      panel.style.transform = 'translateX(0)';
})
var close=document.getElementById("close");
close.addEventListener("click",function(){
    panel.style.transform = 'translateX(100%)';

})
//DARK MODE , EHITE MODE
var btn_dark_mode=document.getElementById("btn_dark_mode");
const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'css/styledarkmode.css';

btn_dark_mode.addEventListener("click",function(){
    if(btn_dark_mode.innerHTML == '<i class="fa-solid fa-moon"></i>'){
        document.head.appendChild(link);
        btn_dark_mode.innerHTML = '<i class="fa-solid fa-sun"></i>';
        localStorage.setItem('theme', 'dark');
    }
    else{
        link.remove();
        btn_dark_mode.innerHTML = '<i class="fa-solid fa-moon"></i>';
        localStorage.setItem('theme', 'light');
    }
})

if (localStorage.getItem('theme') === 'dark') {
  document.head.appendChild(link);
  btn_dark_mode.innerHTML = '<i class="fa-solid fa-sun"></i>';
}
else {
  btn_dark_mode.innerHTML = '<i class="fa-solid fa-moon"></i>';
}
// CUSTOM COLOR
var change_color=document.getElementById("change_color");
var savedColor = localStorage.getItem('color');

change_color.addEventListener("input",function(){
    var color=change_color.value;
    document.documentElement.style.setProperty('--maincolor', color);
    localStorage.setItem('color', color);
})
  change_color.addEventListener('change', function () {
      var color = change_color.value;
      document.documentElement.style.setProperty('--maincolor', color);
      localStorage.setItem('color', color);
    });
if (localStorage.getItem('color')) {
    change_color.value = localStorage.getItem('color');
    document.documentElement.style.setProperty('--maincolor', localStorage.getItem('color'));
}
