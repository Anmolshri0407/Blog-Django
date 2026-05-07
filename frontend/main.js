

const form = document.getElementById("myform")

form.addEventListener("submit", async(e)=>{
    e.preventDefault()

    // let formData = new FormData(form)
    // console.log(formData)

    let data = {
        poster:e.target[0].value,
        name:e.target[1].value,
        model:e.target[2].value,
        brand:e.target[3].value
    }

    res = await fetch("http://127.0.0.1:8000/api/backend/create",{
        method : 'POST',
        headers:{
            "Content-Type": "application/json",
        },
        body:JSON.stringify(data)
    })
    let datas = await res.json()
    console.log(datas)
    console.log(typeof (datas));
    
    
})

// const form = document.getElementById("myform")

let output = document.getElementById("output")


let getdata = async() =>{
    let res = await fetch('http://127.0.0.1:8000/api/backend/getAll')
    
    
    let data = await res.json()
    console.log(data.list);

    let html = " "

    for(let i of data.list){
        
    html += `
        <div class = "">
        <h2 >poster:${i.poster}</h2>
        <h2>name:${i.name}</h2>
        <h2>model:${i.model}</h2>
        <h2>brand:${i.brand}</h2>
        </div>`
    }
    output.innerHTML = html
}
getdata()


