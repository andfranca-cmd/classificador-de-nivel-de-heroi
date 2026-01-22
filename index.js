let variavelNome = new Array ("Franca", "Zezinho", "Luizinho");
let variavelXP = new Array (500, 2501, 11000);

for (let i = 0; i < 3; i++){
    let nomeHeroi = variavelNome[i];
    let quantidadeXP = variavelXP[i];

    if (quantidadeXP <= 1000){	
        console.log("O Herói " + nomeHeroi + "está no Nível Ferro")
    }
    else if (quantidadeXP > 1000 <= 2000){	
        console.log("O Herói " + nomeHeroi + "está no Nível Bronze")
        
    }
    else if (quantidadeXP > 2000 <= 5000){	
        console.log("O Herói " + nomeHeroi + "está no Nível Bronze")
        
    }
    else if (quantidadeXP > 5000 <= 7000){	
        console.log("O Herói " + nomeHeroi + "está no Nível Bronze")
        
    }
    else if (quantidadeXP > 7000 <= 9000){	
        console.log("O Herói " + nomeHeroi + "está no Nível Bronze")
        
    }
    else if (quantidadeXP > 9000 <= 10000){	
        console.log("O Herói " + nomeHeroi + "está no Nível Bronze")
        
    }
    else if (quantidadeXP > 10000){	
        console.log("O Herói " + nomeHeroi + "está no Nível Bronze")
        
    }

}