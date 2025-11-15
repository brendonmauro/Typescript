//aula 1
// const soma = (a: number, b: number) =>{
//     console.log(a + b)
// }


// soma(1,2) 
// soma(4, 2)


//aula 2
// let b: string = 'Brendow'
// let n: number = 27
// let x: boolean = true

// let m: string | number = 'teste'
// m = 28
// // m = true // erro
// console.log(m)



// aula 3
interface Pessoa {
    nome: string,
    idade: number,
    profissao?: string
}

const pessoa: Pessoa = {
    nome: 'Fulano',
    idade: 21
}

const outraPessoa: Pessoa = {
    nome: 'Ciclano',
    idade: 30,
    profissao: 'Designer'
}

const eu = {
    nome: 'Brendow',
    idade: 27,
    profissao: 'Desenvolvedor'
}
