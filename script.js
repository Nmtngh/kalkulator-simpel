const inputNumber = document.querySelectorAll(".num, .decimal")
const display = document.querySelector(".result")
const clear = document.querySelector(".clear")
const operation =document.querySelectorAll(".operation")
const equal = document.querySelector(".equal")

let hasilBaruDitampilkan = false

inputNumber.forEach(function (num) {
    num.addEventListener("click", () => {
        const angka = num.textContent.trim()
        pushToDisplay(angka)
    })
})


function pushToDisplay(nilai) {

   if(nilai === ".") {
    if(display.value.slice(-1) !== "."){
        display.value += nilai
        hasilBaruDitampilkan = false
    }
    return
   }
   
   if (display.value === "0") {
    display.value = nilai
    hasilBaruDitampilkan = false
   } else if(hasilBaruDitampilkan === true) {
        display.value = nilai
        hasilBaruDitampilkan = false

   }else{
    display.value += nilai
   }
}


const operatorList = ["+", "-", "*", "/"]

operation.forEach((operator) => {
    operator.addEventListener("click", () => {
        const strOperator = operator.textContent.trim()
        const lastChar = display.value.slice(-1)

        if (display.value === "0" && strOperator !== "-") {
            return
        }

        if(operatorList.includes(lastChar)) {
            display.value = display.value.slice(0, -1) + strOperator
            hasilBaruDitampilkan = false
            return
        }

        if(!operatorList.includes(lastChar)) {
            hasilBaruDitampilkan = false
        }

        pushToDisplay(strOperator)
    })
})



equal.addEventListener("click", () => {
    const lastChar = display.value.slice(-1)
    if(operatorList.includes(lastChar)) {
        return
    }  

    const adaOperator = operatorList.some((op) => display.value.includes(op))
    try {
        const hasil = eval(display.value)
        display.value = String(hasil)
        if(adaOperator) {
           hasilBaruDitampilkan = true 
           batasPengunaan += 1
           limit()
        }
        
    } catch {
        display.value = "Error"
        hasilBaruDitampilkan = true
    }
    

    
})


clear.addEventListener("click", () => {
    display.value = "0"
    hasilBaruDitampilkan = false
})


let batasPengunaan = 0
let maxPengunaan = 3
let kodeRedeem = "anjay"

function limit() {
    if(batasPengunaan > maxPengunaan) {
        let kodeUser = prompt("dah limit genk!, masukkan kode untuk melanjutkan")
        if(kodeUser === kodeRedeem) {
            alert("terima kasih sudah berlangganan")
            maxPengunaan = 100
            return
        } else if(kodeUser !== kodeRedeem) {
            alert("kode salah genk!, silahkan beli langganan untuk mendapatkan kode")
        }
        display.value = "0"
    }
}


