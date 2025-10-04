const pass = document.getElementById("pass")
const btn = document.getElementById("btn")
const err = document.getElementById("err")


btn.addEventListener("click", () => {
    const lowercasePattern = /[a-z]/;
const uppercasePattern = /[A-Z]/;
const numberPattern = /[0-9]/;
const specialCharPattern = /[~!@#$%^&*()_+?><]/;


    // get input values here 
        let code = pass.value.trim()
          err.classList.remove("success")
   

    // here will condtion on code
    if (code.length < 6) {
        err.innerHTML = "Password too short — minimum 6 characters required."
    } else  if (!lowercasePattern.test(code)) {
        err.innerHTML = "Password must include at least one lowercase letter (a–z)."
    }else if (!uppercasePattern.test(code)) {
        err.innerHTML = "Password must include at least one uppercase letter (A–Z).";
    }else if (!numberPattern.test(code)) {
        err.innerHTML = "Password must include at least one number (0–9).";
    }else if (!specialCharPattern.test(code)) {
        err.innerHTML = "Password must include at least one special character (~!@#$%^&* etc.).";
    }else{
       err.innerHTML = "✅ Strong password! Your password meets all security requirements.";
       err.classList.add("success");
}
    

// clear input value
    pass.value = ""
})


pass.addEventListener("input", () => {
  err.innerHTML = "";
  err.classList.remove("success");
});
