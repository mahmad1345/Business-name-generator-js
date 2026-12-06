/* Let's make a specified Business name generator according to some conditions without arrays by combining lists of adjective, shop name, another words:
 ===> Adjectives:
 Crazy 
 Amazing
 Fire
 ===>Shop Name
 Engine
 Foods 
 Garments
 ===>Another Words
 Bros
 Limited
 Hub
 */

//  Lets generate 2 random words 
let rand= Math.random();
let first, second, third;

// lets Generate the Adjective
if(rand<0.33){
    first="Crazy";
}
else if(rand<0.66 && rand>0.33){
    first="Amazing";
}
else{
    first="Fire";
}

// lets generate the Shop name
rand= Math.random();
if(rand<0.33){
    second="Engine";
}
else if(rand<0.66 && rand>0.33){
    second="Foods";
}
else{
    second="Garments";
}

// lets generate the another word
rand= Math.random();
if(rand<0.33){
    third="Bros";
}
else if(rand<0.66 && rand>0.33){
    third="Limited";
}
else{
    third="Hub";
}
console.log(`${first} ${second} ${third}`);
