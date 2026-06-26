const services = [

{
    image:"ambulance.jpg",
    title:"🚑 Ambulance",
    number:"108",
    description:"The Ambulance Service provides immediate medical assistance during emergencies. It helps transport patients safely to the nearest hospital with trained medical staff.",
    uses:[
        "Medical emergencies",
        "Road accidents",
        "Heart attack or stroke",
        "Pregnancy emergencies"
    ]
},

{
    image:"police.jpg",
    title:"👮 Police",
    number:"100",
    description:"The Police Department ensures public safety, prevents crime, and responds quickly during emergencies and law enforcement situations.",
    uses:[
        "Theft or robbery",
        "Violence or assault",
        "Public disturbance",
        "Any criminal activity"
    ]
},

{
    image:"fire.jpg",
    title:"🚒 Fire Service",
    number:"101",
    description:"The Fire Service responds to fires, rescue operations, and other dangerous situations involving flames, smoke, or hazardous materials.",
    uses:[
        "House fire",
        "Building fire",
        "Vehicle fire",
        "Rescue operations"
    ]
},

{
    image:"women.jpg",
    title:"👩 Women Helpline",
    number:"1091",
    description:"This helpline supports women facing abuse, harassment, domestic violence, stalking, or any situation where immediate protection is needed.",
    uses:[
        "Domestic violence",
        "Harassment",
        "Stalking",
        "Women safety emergencies"
    ]
},

{
    image:"child.jpg",
    title:"👶 Child Helpline",
    number:"1098",
    description:"Child Helpline provides emergency support for children who are in danger, abused, neglected, or in need of immediate protection.",
    uses:[
        "Child abuse",
        "Child labour",
        "Missing children",
        "Children in distress"
    ]
},

{
    image:"cyber.jpg",
    title:"💻 Cyber Crime",
    number:"1930",
    description:"Cyber Crime Helpline helps people report online fraud, cyber scams, hacking, identity theft, and financial fraud.",
    uses:[
        "UPI fraud",
        "Bank fraud",
        "Social media hacking",
        "Online scams"
    ]
},

{
    image:"gas.jpg",
    title:"🔥 Gas Leakage",
    number:"1906",
    description:"Gas Emergency Service should be contacted immediately if you notice an LPG leak or smell gas in your home or workplace.",
    uses:[
        "Gas leakage",
        "LPG emergency",
        "Pipeline leakage",
        "Gas smell in house"
    ]
}

];

let index = 0;

function showCard(){

document.getElementById("image").src = services[index].image;

document.getElementById("title").innerHTML = services[index].title;

document.getElementById("number").innerHTML = "Emergency Number : " + services[index].number;

document.getElementById("description").innerHTML = services[index].description;

let list = "";

for(let i=0;i<services[index].uses.length;i++){

list += "<li>"+services[index].uses[i]+"</li>";

}

document.getElementById("uses").innerHTML = list;

}

function nextCard(){

index++;

if(index>=services.length){

index=0;

}

showCard();

}

function previousCard(){

index--;

if(index<0){

index=services.length-1;

}

showCard();

}

showCard();