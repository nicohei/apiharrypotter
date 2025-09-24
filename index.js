

document.getElementById("search").addEventListener("click", function(){
    let myData = document.getElementById("myInput").value.toLowerCase()
    const myAPI = "https://hp-api.onrender.com/api/characters"
    fetch(myAPI)
        .then(response => response.json())
        .then(data => {
            for (const element of data) {
                if (myData == element.name.toLowerCase()){
                    document.getElementById("image").src = (element.image)
                    document.getElementById("name").innerHTML = ("Name: "+element.name);
                    document.getElementById("species").innerHTML = ("Species: "+element.species);
                    document.getElementById("gender").innerHTML = ("Gender: "+element.gender);
                    document.getElementById("house").innerHTML = ("House: "+element.house);
                    document.getElementById("dateOfBirth").innerHTML = ("Date of birth: "+element.dateOfBirth);
                    document.getElementById("ancestry").innerHTML = ("Ancestry: "+element.ancestry);
                    document.getElementById("actor").innerHTML = ("Actor: "+element.actor);
                }
                
            }
        })
})

let input = document.getElementById("myInput")

input.addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    event.preventDefault();
    document.getElementById("search").click();
  }
});
