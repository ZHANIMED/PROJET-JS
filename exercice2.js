
//  1  Écrivez une fonction qui inverse une chaîne de caractères donnée.


function  invch(str) {

 ch1 = str.split(" ");                    // defalquer la chaine

 ch2 =""


for (i=ilength.str ; i=0;i--) {         //  parcourire la chaine   a l'enver 

ch2 =ch2 +str [i]                 // ajouter l'elemnt lit a la chaine


}

return ch2



//  une autre methode apres recherche


return str.split('').revrse().join('')   // split  chaine en tableau   . riverse inverse  la chaine  .join regroupa le tableau "chaine"


}


// 2  Créez une fonction qui compte le nombre de caractères dans une chaîne de caractères.

function compcar(str)  {

   return  str.ilength


}  


//   3 implémentez une fonction qui met en majuscule la première lettre de chaque mot d’une phrase.


  
function MAjprlettre(chaine) {
  
    chaine.split(" ")                // defalquer chaine en mot     

    chaine.map(word => word.charAt(0).toUpperCase() + word.slice(1))  

      /*   map        transforme chaque mot  de tableau 
          charAt(0)    prendre la premiere lettre du mot
          toUpperCase   rendre la premiere lettre en majuscule
          slice(1)  copie du tableau   

      */

    chaine .join(" ");      // concatination         l'inverse de split

     return chaine
      
}




//  4   Trouver le maximum et le minimum : 


function minMax(arr) {
	let min = arr[0];                     // affecter le premier element du tableau  a min
  let max = arr[0];                      // affecter le premier element du tableau  a max

  for (i = 1; i < arr.length; i++) {                       // boucle pour parcourure le tableau
    if (arr[i] < min) {                                   //  tester si l'element [i] < a min
      min = arr[i];                                       // si <  affecter    le contenu  de l'element  a min
                      }
    if (arr[i] > max) {                                      //  tester si l'element [i] > a max
      max = arr[i];                                         // si >  affecter    le contenu  de l'element  a max
                      }
                                 }

  return [min, max];                             //  retourne le resultat

}



//  5  somme du tableau



function sumtableau(vecteur) {
  let sum = 0;                                 // affecter 0 a la somme

  for (let i = 0; i < vecteur.length; i++) {                //  parcourire le tableau
    sum += vecteur[i];                             // On ajoute chaque élément à la somme
  }

  return sum;                                                           // On renvoie la somme
}








//  6  filtrer un tableau   avec condition



function filtTab(tableau, condition) {
  const resultat = [];                                       
  for (let i = 0; i < tableau.length; i++) {              //  parcourire le tableau
    
    
    if (condition(tableau[i])) {                        //   verifier  la condition

      resultat.push(tableau[i]);                         //cree un noveau element au tableau
    }
  }
  return resultat;
}





         //  une autre methode apres recherche




       function filtrerTableau(tableau, condition) {                
          return tableau.filter(condition);                    // faire un filtre sur un tableau en créant une copie
           }









// 7    calculer la factorielle




           function factorielle(n) {
                
            if (n > 0) {                                       // verifier si n est +  la factorielle n'est pas définie pour les négatifs
                     
              
              
              let resultat = 1;                   //   affecter 1 au resultat   pour ne pas multiplier par 0

                 for (let i = 2; i <= n; i++) {                         // boucle en commence i=2  pour ganier une exectution   de la multi de 1
                    
                  resultat *= i;                            //    meultiplier le resulta par l'elemnt de i   
                                              }
                  return resultat;
                                     }

                                    }





// 8   nombre est premier


function nbrPremier(nombre) {
  
  if (nombre <= 1) {                                               // Les nombres inférieurs ou égaux à 1 ne sont pas premiers
    return false;
  }
  
  if (nombre % 2 === 0 && nombre > 2) {                       // Les nombres pairs supérieurs à 2 ne sont pas premiers
    return false;
  }
  
  const limite = Math.sqrt(nombre);                                       // Vérifiez les diviseurs impairs à partir de 3


  for (let i = 3; i <= limite; i += 2) {

    if (nombre % i === 0) {                       // Si un diviseur est trouvé, le nombre n'est pas premier
      
      return false; 
    }
  }
  
  return true;                              // Si aucun diviseur n'est trouvé, le nombre est premier


}






// 9     la suite de Fibonacci       


/*  La suite de Fibonacci est une suite où chaque nombre est
 la somme des deux précédents, commençant généralement par \(0\) et \(1\).  */


function fibonacci(n) {

  if (n <= 0) return [];             // comme dit au paravant pour le 0 et 1                    

  if (n === 1) return [0];

  const suite = [0, 1];  

  for (let i = 2; i < n; i++) {               //  boucle de parcour en commence par 2   pour additioner   le 1er et 2eme element

    suite.push(suite[i - 1] + suite[i - 2]);               //   suite du 1er et 2 eme element
  }
  return suite;
}



 










