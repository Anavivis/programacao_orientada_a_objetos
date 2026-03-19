class jogador {
  constructor(nome,pontuacao) {
  this.nome= nome
  this.pontuacao= pontuacao
    
  }
  nome= " "
  pontuacao= 0
  ganharPontuacao () {
    this.ganharPontuacao=this.ganharPontuacao+10
    console.log(" jogador "+ this.nome +" conseguiu pontuacao "+this.pontuacao )
  }
}

var vitoria = new jogador
vitoria.nome= "marconi"
vitoria.pontuacao= 30
vitoria.ganharPontuacao () 
