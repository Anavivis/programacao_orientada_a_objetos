class inimiga {
  constructor(vida,dano) {
    this.vida= vida
    this.dano= dano
  }

receberDano () {
  this.dano=this.vida-10
  console.log(" vida do inimigo "+ this.vida +" receber dano "+ this.dano )
}
}

 var dracula = new inimiga
dracula.vida= 40
dracula.dano= 10
dracula.receberDano ()
