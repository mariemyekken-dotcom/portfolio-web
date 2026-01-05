alert("Bienvenue sur le portfolio de Mariem Yekken")
let nom = prompt("Entrez votre nom :");
let prenom = prompt("Entrez votre prenom :");
let mp = prompt("Entrez votre mot de passe :");
let age = prompt("Entrez votre age :");
if (nom === "" || prenom === "") {
    alert("Le nom et le prenom sont obligatoires ");
}
if (nom.length < 3 || prenom.length < 3) {
    alert("Le nom et le prenom doivent contenir au moins 3 caracteres ");
}
if (nom[0] !== nom[0].toUpperCase() || 
    prenom[0] !== prenom[0].toUpperCase()) {
    alert("Le nom et le prenom doivent commencer par une majuscule ");
}
if (isNaN(age) || age === "") {
    alert("age invalide ");
}
if (age < 16 || age > 60) {
    alert("age doit etre entre 16 et 60 ans ");
}

if (mp.length < 6) {
    alert("Mot de passe trop cour minimum 6 caracteres");}
 else {
    
    let jour = date.getDate();
    let mois = date.getMonth() + 1; 
    let annee = date.getFullYear();

    let heure = date.getHours();
    let minute = date.getMinutes();

let dateEntree = jour + "/" + mois + "/" + annee + 
                 " a " + heure + ":" + minute;
alert(
        "Bienvenue " + prenom + " " + nom +" "+ age + "\n" +
        "Date d'entrée : " + dateEntree
    );}