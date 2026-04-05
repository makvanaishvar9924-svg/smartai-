function send(){
  let input = document.getElementById("input");
  let text = input.value;

  if(text==="") return;

  let chat = document.getElementById("chat");

  chat.innerHTML += "<p>You: "+text+"</p>";

  let reply = "Hello 👋 main Smart AI hu";

  if(text.toLowerCase().includes("kisne banaya")){
    reply = "Mujhe Parth Makwana ne banaya hai 😎";
  }

  chat.innerHTML += "<p>AI: "+reply+"</p>";

  input.value="";
}
