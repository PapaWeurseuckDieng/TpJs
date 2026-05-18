//EXERCICE 1
//===>1. Centrer, souligner, changer la police d'ecriture en "algerian" et colorier en "antiquewhite" le texte "Quatre Images Un Mot"
//var titre = document.getElementsByTagName('h2')[0]// par nom de balise
//var titre = document.getElementsByClassName('titre')[0]// par nom de classe
//var titre = document.getElementById('titreJeu')// par nom d'id

    let paragraphe= document.getElementById("titreJeu");
        paragraphe.style.textAlign="center";
        paragraphe.style.textDecoration="underline";
        paragraphe.style.fontFamily="algerian";
        paragraphe.style.color="antiquewhite";
//===>2. Mettre le niveau 2 à la place du 1 du premier span
    let niveau=document.getElementsByClassName("niveau")[0];
        niveau.textContent="2" ;

//===>3. Ajouter l'image 4.png manquante dans le tableau
     let image= document.getElementById("img4");
         image.setAttribute("src","images/4.png");

//===>4. Enlever les bordures du tableau
    let table=document.querySelector("table")
        table.removeAttribute("border");

//===>5. Appliquer un border-radius de 50% à toutes les images du tableau
    let images=document.querySelectorAll(".img");
        for (let i=0; i<images.length; i++){
            images[i].style.borderRadius="50%";
            }

//===>6. Afficher la lettre 'H' au bouton dont l'id = "lettre2" et la lettre 'L' à celui d'id="lettre4"
    document.getElementById("lettre2").textContent="H";
    document.getElementById("lettre4").textContent="L";

            
//===>7.Mettre 'Y' à la place de la lettre 'X';
    document.getElementById("6").innerText="Y";
    
//===>8.Appliquer des padding à gauche et à droite du lien de class="btnRset"
    let btn=document.getElementsByClassName("btnRset")[0];
        btn.style.paddingLeft=("5px");
        btn.style.paddingRight=("5px");

//===>9.Arrondire les bordures du lien de class="btnRset" de 35% et mettre son opacité a 0.3
    btn.style.borderRadius=("35%");
    btn.style.opacity=("0.3");


//EXERCICE 2
//===>1. Ajouter le titre de page (<title>) "JavaScript TP DOM"
    document.getElementsByTagName("title")[0].textContent="JavaScript TP DOM";
     
//===>2.Ajouter un élément hr avec le size=5 et la couleur = darkred dans la division de classe container
    let div=document.getElementsByClassName("container")[0];
    let hr=document.createElement("hr"); 
    hr.setAttribute("size","5");
    hr.setAttribute("color","green");
    div.appendChild(hr);
    // hr.style.size="5";
    // hr.style.color="green";
    // div.appendChild(hr);
    // console.log(hr);

//===>3.Ajouter une division avec class="exam", id="lastDiv", hauteur = 500px et couleur d'arrière-plan = #393939 dans la division de class="container"
    let nvellediv=document.createElement("div");
        nvellediv.setAttribute("class","exam");
        nvellediv.setAttribute("id","lastDiv");
        nvellediv.style.height=("500px");
        nvellediv.style.backgroundColor=("#393939");
        div.appendChild(nvellediv);

//===>4.Changer le type de la liste ordonnée en i et de la liste non ordonnée en circle
    document.getElementsByTagName("ol")[0].type=("i");
    document.getElementsByTagName("ul")[0].type=("circle");


//===>5.Ajouter l'item "SVP!!! Sortez des qu'on vous le demande." à la liste non ordonnée et mettez sa couleur à "darkred";
    let item=document.createElement("item");
    let uli=document.getElementsByTagName("ul")[0];
        item.textContent=("SVP!!! Sortez des qu'on vous le demande.");
         item.style.color=("darkred");
         uli.appendChild(item);



//===>6. Ajouter deux paragraphes séparés par un hr à la division créee à la question N°3 avec les contenus suivants :
            //1er P= "Ceci est un examen de javascript sur le dom"
            //2eme P= "Ceci est un examen de Pyton "
    let par1=document.createElement("p1");
        par1.textContent="Ceci est un examen de javascript sur le dom";
    let par2=document.createElement("p2");
        par2.textContent="Ceci est un examen de Pyton";
    let hr2=document.createElement("hr");
        hr2.setAttribute("size","5");
        hr2.setAttribute("color","white");
    let div3=document.querySelector("#lastdiv");
        // document.getElementById("lastdiv");
        div3.appendChild("par1");
        div3.appendChild("hr2");
        div3.appendChild("par2");
        // document.getElementById("lastdiv").appendChild(par1);

//===>7. Appliquer pour tous les paragraphes de la div d'id="lastDiv" :
       //padding: 2%; police: veranda; taille:300%; alignement au centre à tous les paragraphes 
       let paragraphes=document.querySelectorAll("p");
       for(let i=0;i<paragraphes.length;i++){
        paragraphes[i].style.padding="2%";
        paragraphes[i].style.fontFamily="veranda";
        paragraphes[i].style.fontSize="300%";
        paragraphes[i].style.textAlign="center";
        }


//===>8. Remplacer les images 1.png, 2.png, 3.png et 4.png respectivement par 5.png, 6.png, 7.png, et 8.png.
    for(i=0;i<images.length;i++){
        images[i].setAttribute("src" , `images/${i+5}.png`);
    }


//===>9. Afficher "Effacer" à la place de "reset" dans le lien de class="btnRset"
    // let bouton = document.getElementsByClassName('btnRset')[0];
    // bouton.textContent = 'Effacer';


