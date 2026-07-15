const nom = document.getElementById("nom");
const description = document.getElementById("description");
const priorite = document.getElementById("priorite");
const responsable = document.getElementById("responsable");
const date = document.getElementById("date_limite");
const statut = document.getElementById("statut");
const btnAdd = document.getElementById("btn-add");
const divForm = document.getElementById("div-form");
const btnFermer = document.getElementById("btn-fermer");
const contenuListe = document.getElementById("contenu-liste");
let tabTache = [];


btnAdd.onclick = function () {
    // Afficher le formulaire en supprimant l'attribut hidden
    divForm.removeAttribute("hidden");
    // cache le bouton en ajoutant l'attribut hidden nb:cet attribut prend toujours deux parametres (le nom de l attribut et sa valeur)
    btnAdd.setAttribute("hidden", "");
}
btnFermer.onclick = function () {
    divForm.setAttribute("hidden", "");
    btnAdd.removeAttribute("hidden");
}

function listerTache() {
    contenuListe.innerHTML = "";
    tabTache.forEach((element, index) => {

        let couleurStatut = "";
        if (element.statut.toUpperCase() == "EN COURS") {
            couleurStatut = "text-bg-warning";
        }
        else if (element.statut.toUpperCase() == "A FAIRE") {
            couleurStatut = "text-bg-info";
        }
        else {
            couleurStatut = "text-bg-success";
        }

        let couleurPriorite = "";
        if (element.priorite.toUpperCase() == "HAUTE") {
            couleurPriorite = "text-bg-danger";
        }
        else if (element.priorite.toUpperCase() == "MOYENNE") {
            couleurPriorite = "text-bg-warning";
        }
        else {
            couleurPriorite = "text-bg-success";
        }

 contenuListe.innerHTML += `
   <div class="col-md-4">
                <div class="card">
                    <div class="card-header bg-dark text-white fw-bold">
                       ${element.nom}
                    </div>
                    <div class="card-body">
                        <p class="text-justify">${element.description}</p>
                        <span class="bagde ${couleurStatut} rounded-pill p-2">${element.statut}</span>
                        <p class="text-end">Responsable: <span>${element.responsable}</span></p>
                        <p class="text-end">Date limite: <span>${element.dateLimite}</span></p>
                        <p class="text-end">Priorité<span
                                class="bagde ${couleurPriorite} rounded-pill p-2">${element.priorite}</span></p>
                    </div>
                    <div class="card-footer" ${element.statut=="TERMINEE" ? "hidden" :""}>
                        <button type="button" class="btn btn-sm btn-warning" onclick="changeStatut('${index}','EN COURS')"> En cours</button>
                        <button type="button" class="btn btn-sm btn-success" onclick="changeStatut('${index}','TERMINEE')"> Terminé</button>
                        <button type="button" class="btn btn-sm btn-danger" onclick="supprimer('${index}')"> Supprimer</button>
                    </div>
                </div>
            </div>
        `
    });
}
let indice = 1;
function ajouter() {
    let tache = {
        id: indice,
        nom: nom.value,
        description: description.value,
        priorite: priorite.value,
        responsable: responsable.value,
        dateLimite: date.value,
        statut: statut.value
    };
    tabTache.push(tache);
    indice++;
    listerTache();
    nom.value = "";
    description.value = "";
    priorite.value = "Basse";
    statut.value = "A FAIRE";
    responsable.value="";
}
function supprimer(index){
    if(confirm("Voulez vous supprimer cette tache")){
        tabTache.splice(index,1);
        listerTache();
    }
}
function changeStatut(index,valeur){
    tabTache[index].statut=valeur;
    listerTache();
}