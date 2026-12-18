(() => {
 const splashScreen = document.getElementById('splashScreen');
 const login=document.getElementById('loginScreen');
 const otpScreen=document.getElementById('otpScreen');
 const errorScreen=document.getElementById('errorScreen');
 const phone=document.getElementById('phone');
 const pin=document.getElementById('pin');
 const digits=[...document.querySelectorAll('.otp-digit')];
 const notice=document.getElementById('notice');
 const dialog=document.getElementById('dialog');
 const dialogText=document.getElementById('dialogText');
 let completed=false;

 // --- Lógica de Splash Screen ---
 window.addEventListener('load', () => {
   setTimeout(() => {
     splashScreen.classList.remove('active');
     login.classList.add('active');
   }, 2000); // Duração do splash (2 segundos)
 });

 const clean=(el,max)=>{el.value=el.value.replace(/
