const urlParams = new URLSearchParams(window.location.search);

const header = document.getElementById("heading");
const dateElement = document.getElementById("date");

const name = urlParams.get("name");
const email = urlParams.get("email");
const github = urlParams.get("github");


// ===== DATE =====
const today = new Date();
const day = today.getDate();
const month = today.getMonth() + 1;
const year = today.getFullYear();

const generatorElement =  document.getElementById("generator")

dateElement.textContent = `${month} / ${day} / ${year} - Nairobi/Ke`;



// ===== USER INFO =====
//document.getElementById("userName").textContent = name;
document.getElementById("username").textContent = name; // beside photo
//document.getElementById("userEmail").textContent = email;
document.getElementById("userGithub").textContent = github;


// ===== HEADER MESSAGE =====
header.innerHTML = `Congrats, <span style="color:orange">${name}!</span><br>Your ticket is ready`;

document.getElementById("congratsMessage").innerHTML =
  `We have emailed your ticket to <span style="color: orange">${email}</span><br>and we will send updates in the run up to the event`;


// ===== PHOTO =====
const userImage = localStorage.getItem("userImage");
const photo = document.getElementById("userPhoto");

if (userImage) {
  photo.src = userImage;
} else {
  photo.style.display = "none";
}


function generateTicketID() {
  const randomNumber = Math.floor(Math.random() * 90000) + 10000;
  const ticketID = `#${randomNumber}`;
  console.log(ticketID); 
  return ticketID;
}

// Get the ticket ID as a string
const ticketID = generateTicketID();

// Display vertically inside the ticket
generatorElement.innerHTML = ticketID.split('').join("<br>");