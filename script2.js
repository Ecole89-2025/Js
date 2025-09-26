function handleChange() {
    //todo séléctionner la balise "input"
    let inputElement = document.getElementById("reponse")

    //todo récupérer le contenu de cette balise
    let reponse = inputElement.value
    console.log(reponse)

    return reponse
}

let nombreADeviner = Math.floor((Math.random()*10)+1)

function handleSubmit(e){
    e.preventDefault()
    let resultat

    if(handleChange() == nombreADeviner){
        resultat = "gagné"
    }else if(handleChange() > nombreADeviner){
        resultat = `${handleChange()} est trop grand`
    }else{
        resultat = `${handleChange()} est trop petit`
    }
    document.getElementById("reponse").value = ""
    document.querySelector("h1").innerText = resultat
}
