class Carro {
  constructor(marca,velocidade) {
    this.marca=marca;
    this.velocidade=velocidade;
  }
  marca=" "
  velocidade= 0
    
  acelerar() {
    this.velocidade=this.velocidade+8
    console.log("carro "+ this.marca +" acelerou "+ this.velocidade )
  }
  
}

var mcqueen = new Carro
mcqueen.marca= "toyota"
mcqueen.velocidade= 10
mcqueen.acelerar()

var batmovel = new Carro
batmovel.marca= "chevrolet"
batmovel.velocidade= 20
batmovel.acelerar ()

mcqueen.acelerar()

batmovel.acelerar ()