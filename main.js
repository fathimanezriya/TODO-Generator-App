function login(){
    const username = usernameinput.value
    console.log(username);
localStorage.setItem("username",username)
    window.location = "todo.html"
    
}
