import { encode } from '@toon-format/toon'
import fetch from 'node-fetch';


const data = {
  users: [
    { id: 1, name: 'Amit', role: 'admin' },
    { id: 2, name: 'Bob', role: 'user' }
  ]
}

console.log(encode(data))
// users[2]{id,name,role}:
//   1,Amit,admin
//   2,Bob,user

let res = encode({ a: 1, b: [true, false, null], c: { d: 'text' } })
console.log(res)
// a,b[3]{},c{d}:

async function data_api() {
    let fh=await fetch('https://jsonplaceholder.typicode.com/todos')
    let data_res=await fh.json()
    return encode(data_res)
}

data_api().then(res=>console.log(res))