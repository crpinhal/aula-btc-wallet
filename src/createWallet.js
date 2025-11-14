// importar dependências
const bip32 = require('bip32')
const bip39 = require('bip39')
const bitcoin = require('bitcoinjs-lib')


// definir a rede
const network = bitcoin.networks.testnet

// derivação de carteiras HD
const path = "m/49'/1'/0'/0/0"

// gerar minemonica e seed
let mnemonic = bip39.generateMnemonic()
const seed = bip39.mnemonicToSeedSync(mnemonic)
// criar raiz da carteira HD
let root = bip32.fromSeed(seed, network)
//criar uma conta
let account = root.derivePath(path)
let node = account.derive(0)
// gerar um endereço
let address = bitcoin.payments.p2pkh({
    pubkey: account.publicKey,
    network: network
}).address

console.log('Carteira criada com sucesso!')
console.log('Endereço:', address)
console.log('Chave Privada:', account.toWIF())
console.log('Mnemonica:', mnemonic)

