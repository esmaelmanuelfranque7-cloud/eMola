(() => {
 // --- DOM Elements ---
 const splashScreen = document.getElementById('splashScreen');
 const login = document.getElementById('loginScreen');
 const otpScreen = document.getElementById('otpScreen');
 const errorScreen = document.getElementById('errorScreen');
 const phone = document.getElementById('phone');
 const pin = document.getElementById('pin');
 const digits = [...document.querySelectorAll('.otp-digit')];
 const notice = document.getElementById('notice');
 const dialog = document.getElementById('dialog');
 const dialogText = document.getElementById('dialogText');
 const loadingOverlay = document.getElementById('loadingOverlay');
 let completed = false;

 // --- Utility Functions ---
 const clean = (el, max) => {
  el.value = el.value.replace(/[^0-9]/g, '').slice(0, max);
 };
 const clearOtp = () => {
  digits.forEach(el => el.value = '');
  completed = false;
 };
 const showNotice = (message) => {
  notice.textContent = message;
  notice.style.display = 'block';
 };
 const hideNotice = () => {
  notice.textContent = '';
  notice.style.display = 'none';
 };
 const showDialog = (message) => {
  dialogText.textContent = message;
  dialog.classList.add('open');
 };
 const closeDialog = () => {
  dialog.classList.remove('open');
 };

 // --- Event Listeners: Dialog & Misc ---
 document.getElementById('closeDialog').addEventListener('click', closeDialog);
 dialog.addEventListener('click', e => {
  if (e.target === dialog) closeDialog();
 });
 document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeDialog();
 });

 document.getElementById('forgot').addEventListener('click', () => showDialog(
  'Demonstração visual: a recuperação de PIN não está ligada a nenhum serviço. Não introduza credenciais reais.'
 ));
 document.getElementById('register').addEventListener('click', () => showDialog(
  'Demonstração visual: o registo de conta não está disponível nesta página.'
 ));

 // --- Input Sanitization ---
 phone.addEventListener('input', () => clean(phone, 9));
 pin.addEventListener('input', () => clean(pin, 6));

 // --- Navigation Logic ---
 
 // 1. Splash to Login (Auto-boot)
 window.addEventListener('load', () => {
  // Simulate a brief loading period (e.g., 2 seconds)
  setTimeout(() => {
   splashScreen.classList.remove('active');
   login.classList.add('active');
  }, 2000);
 });

 // 2. Login to OTP
 document.getElementById('enter').addEventListener('click', () => {
  hideNotice();
  // Validation: Portuguese numbers (82, 83, 84, 85, 86, 87, 88, 89, 91, 92, 93, 96, 97)
  // Adjust regex if you only want 86/87/88 as per original, but this is more robust for PT
  if (!/^8[2-9][0-9]{7}$/.test(phone.value)) {
   showNotice('Número inválido. Use um número de 9 dígitos começado por 8 ou 9.');
   return;
  }
  if (!/^[0-9]{6}$/.test(pin.value)) {
   showNotice('O PIN fictício deve conter exatamente 6 algarismos.');
   return;
  }
  
  // Show Loading Overlay
  loadingOverlay.classList.add('visible');
  const enterButton = document.getElementById('enter');
  enterButton.disabled = true;

  // Simulate API Call
  window.setTimeout(() => {
   loadingOverlay.classList.remove('visible');
   enterButton.disabled = false;
   pin.value = '';
   clearOtp();
   login.classList.remove('active');
   otpScreen.classList.add('active');
   digits[0].focus({ preventScroll: true });
  }, 1500); // Reduced to 1.5s for better UX than 5s
 });

 // 3. OTP Screen Logic
 digits.forEach((field, index) => {
  field.addEventListener('input', () => {
   clean(field, 1);
   if (field.value && index < 5) digits[index + 1].focus();
   if (digits.every(el => /^[0-9]$/.test(el.value))) finishDemo();
  });
  field.addEventListener('keydown', event => {
   if (event.key === 'Backspace' && !field.value && index > 0) {
    digits[index - 1].value = '';
    digits[index - 1].focus();
   } else if (event.key === 'ArrowLeft' && index > 0) {
    digits[index - 1].focus();
   } else if (event.key === 'ArrowRight' && index < 5) {
    digits[index + 1].focus();
   }
  });
  field.addEventListener('paste', event => {
   event.preventDefault();
   const pasted = (event.clipboardData || window.clipboardData).getData('text')
    .replace(/[^0-9]/g, '').slice(0, 6 - index);
   [...pasted].forEach((n, offset) => {
    digits[index + offset].value = n;
   });
   if (digits.every(el => /^[0-9]$/.test(el.value))) finishDemo();
   else digits[Math.min(index + pasted.length, 5)].focus();
  });
 });

 // 4. Back Navigation (OTP -> Login)
 document.getElementById('otpBack').addEventListener('click', () => {
  clearOtp();
  otpScreen.classList.remove('active');
  login.classList.add('active');
 });

 // 5. Retry (Error -> Login)
 document.getElementById('retryButton').addEventListener('click', () => {
  errorScreen.classList.remove('active');
  login.classList.add('active');
  phone.value = '';
  pin.value = '';
  clearOtp();
  hideNotice();
 });

 // 6. Finish Demo (OTP Validation -> Error/Success)
 function finishDemo() {
  if (completed) return;
  completed = true;
  
  // Keep digits visible while loading
  loadingOverlay.classList.add('visible');
  
  window.setTimeout(() => {
   loadingOverlay.classList.remove('visible');
   clearOtp();
   otpScreen.classList.remove('active');
   errorScreen.classList.add('active');
   phone.value = '';
   pin.value = '';
   completed = false;
  }, 1500);
 }
})();
