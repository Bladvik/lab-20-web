// sav 1 
/*
function perBank(bankNumber){


const pattern = /^[45]\d{15}$/;
return pattern.test(bankNumber);
}

console.log(perBank('4123456789012345'));
console.log(perBank('3123456789012345'));
console.log(perBank('412345678901234'));
*/

// sav 2
/*
function perEmail (emailText){

const pattern = /^(?!.*--)[a-zA-Z0-9][a-zA-Z0-9_-]*@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
if(pattern.test(emailText)){
    return console.log("Email is correct " + pattern.test(emailText));
    
}
else{
    return console.log("Email is uncorrect " + pattern.test(emailText));
}
}

perEmail('my_mail@gmail.com');   
perEmail('#my_mail@gmail.com');  
perEmail('my_ma--il@gmail.com'); 
*/

// sav 3
/*
function isInvalidUrl(url){
const pattern = /^(http|https|ftp):\/\//;
return pattern.test(url);

}
let url1 = "https://www.example.com";
let url2 = "ftp://fileserver/documents";
let url3 = "invalid-url";
let url4 = "http://example.com";
console.log(isInvalidUrl(url1)); // true
console.log(isInvalidUrl(url2)); // true
console.log(isInvalidUrl(url3)); // false
console.log(isInvalidUrl(url4)); // true
*/

// sav 4

const butOpen = document.querySelector('#btnOpen');
const butClose = document.querySelector('#btnClose');
const overlay = document.querySelector('#modalOverlay');
const form = document.querySelector('form');

const nick = document.querySelector('#nickName');
const email = document.querySelector('#email');
const pass1 = document.querySelector('#pas');
const pass2 = document.querySelector('#pas2');

butOpen.addEventListener('click',()=> {
overlay.style.display = 'flex';
});

butClose.addEventListener('click', () => {
overlay.style.display = 'none';
});

overlay.addEventListener('click', (event) => {
if(event.target == overlay){
    overlay.style.display = 'none';
}
});

form.addEventListener('submit', (event) => {
event.preventDefault();

const pat_email = /^(?!.*--)[a-zA-Z0-9][a-zA-Z0-9_-]*@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
if (!pat_email.test(email.value)){
    alert('Будь ласка, введіть коректну електронну адресу.');
return;
}
if(pass1.value != pass2.value){
     alert('Паролі не співпадають.');
return;
}
console.log("Успіх! Користувач зареєстрований.");
    alert("Реєстрація успішна!");

    overlay.style.display = 'none';
    form.reset();

});

