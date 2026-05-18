window.onload = function(){
	try{
		const savedEmail = localStorage.getItem("email");	

		if(savedEmail){
			document.getElementById("email").value = savedEmail;
			document.getElementById("rememberMe").checked = true;
		}
	}
	catch(error){
		console.log("LocalStorage not available!");
	}
};

function handleLogin(event){
	
	event.preventDefault();

	const email = document.getElementById("email").value.trim();
	const password = document.getElementById("password").value.trim();
	const rememberMe = document.getElementById("rememberMe");
	
	const emailError = document.getElementById("emailError");
	const passwordError = document.getElementById("passwordError");
	const successMessage = document.getElementById("successMessage");

	emailError.textContent = "";
	passwordError.textContent = "";
	successMessage.textContent = "";

	let isValid = true;

	if(email === ""){
		emailError.textContent = "Email is required!";
		isValid = false;
	}
	else if(!email.includes("@") || !email.includes(".")){
		emailError.textContent = "Invalid email format";
		isValid = false;
	}

	if(password === ""){
		passwordError.textContent = "Password is required";
		isValid = false;
	}
	else if(password.length < 6){
		passwordError.textContent = "Password must be at least 6 characters";
		isValid = false;
	}

	if(isValid){
		if(rememberMe.checked){
			localStorage.setItem("email",  email);
		}
		else{
			localStorage.removeItem("email");
		}
		successMessage.textContent = "Login Successful!";
	}
}

function togglePassword(){

	const password = document.getElementById("password");
	const eyeIcon = document.querySelector(".eye-icon");

	if(password.type === "password"){
		password.type = "text";
		eyeIcon.textContent = "⌣";
	}
	else{
		password.type = "password";
		eyeIcon.textContent = "👁";
	}
}
	
function forgotPassword(){
	alert("Password reset link is sent to your email!");
	
}