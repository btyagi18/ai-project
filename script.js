
const API_KEY = "AIzaSyBhZqNVv8EZdTMyzg5Wn_bvhHubeYTfYa0";

async function analyzeEthics(){

const dilemma = document.getElementById("dilemma").value;

if(!dilemma){
alert("Please enter an ethical dilemma.");
return;
}

document.getElementById("result").innerText = "AI is analyzing the dilemma...";

const prompt = `
Analyze this ethical dilemma:

"${dilemma}"

Provide perspectives from:

1. Utilitarian perspective (greatest good for most people)
2. Human rights perspective
3. Legal perspective
4. Moral / philosophical perspective

Then provide a balanced conclusion.
Keep the explanation simple.
`;

try{

const response = await fetch(
`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body: JSON.stringify({
contents:[
{
parts:[{text:prompt}]
}
]
})
}
);

const data = await response.json();

const text =
data.candidates?.[0]?.content?.parts?.[0]?.text || "No response received.";

document.getElementById("result").innerText = text;

}
catch(error){

document.getElementById("result").innerText = "Error connecting to AI.";

}

}