const username = document.getElementById('Name');
const email = document.getElementById('email');
const pass = document.getElementById('pass');
const cpass = document.getElementById('cpass');
const form = document.getElementById('frm')

form.addEventListener('submit',(e)=>{
	e.preventDefault();
	validInput();
});

function validInput(){
	const usernameV = username.value.trim();
	const emailV = email.value.trim();
	const passV = pass.value.trim();
	const cpassV = cpass.value.trim();

 if(usernameV == ''){
 	setE(username,"Name is Required")
 }else{
 	setS(username)
 }

 if (emailV == '') {
	setE(email, "Email is required");
} else if (!validateEmail(email)) {
	setE(email, "Invalid email format");
} else {
	setS(email);
}

if (passV == '') {
	setE(pass, "Password is required");
} else if (passV.length < 8) {
	setE(pass, "Password must be at least 8 characters");
} else {
	setS(pass);
}

if (cpassV == '') {
	setE(cpass, "Please confirm your password");
} else if (cpassV != passV) {
	setE(cpass, "Passwords do not match");
} else {
	setS(cpass);
}

}

function setE(el,msg){
	const ing = el.parentElement;
	const er = ing.querySelector(".error")
	er.textContent = msg
	ing.classList.add("error")
	ing.classList.remove("success")
}

function setS(el){
	const ing = el.parentElement;
	const er = ing.querySelector(".error")
	er.textContent = " "
	ing.classList.add("success")
	ing.classList.remove("error")
}

function validateEmail(email) {
	const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	return re.test(email);
}