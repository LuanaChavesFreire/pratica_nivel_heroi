let heroi = 'Persefone 7800'.split(' ')
let nomeHeroi = heroi[0]
let expHeroi = parseInt(heroi[1])
let nivelHeroi = ''

switch(true){
    case (expHeroi < 1000):
        nivelHeroi = 'Ferro'
        break

    case (expHeroi <= 2000):
        nivelHeroi = 'Bronze'
        break

    case (expHeroi <= 5000):
        nivelHeroi = 'Prata'
        break

    case (expHeroi <= 7000):
        nivelHeroi = 'Ouro'
        break

    case (expHeroi <= 8000):
        nivelHeroi = 'Platina'
        break

    case (expHeroi <= 9000):
        nivelHeroi = 'Ascendente'
        break

    case (expHeroi <= 10000):
        nivelHeroi = 'Imortal'
        break

    default:
        nivelHeroi = 'Radiante'
        break

}

console.log(`O herói ${nomeHeroi} está no tier ${nivelHeroi}`)
// Se XP for menor do que 1.000 = Ferro
// Se XP for entre 1.001 e 2.000 = Bronze
// Se XP for entre 2.001 e 5.000 = Prata
// Se XP for entre 5.001 e 7.000 = Ouro
// Se XP for entre 7.001 e 8.000 = Platina
// Se XP for entre 8.001 e 9.000 = Ascendente
// Se XP for entre 9.001 e 10.000= Imortal
// Se XP for maior ou igual a 10.001 = Radiante