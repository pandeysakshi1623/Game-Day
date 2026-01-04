let sname = document.querySelector("#sname")
let score = document.querySelector("#score")
let btn = document.querySelector("#btn")
let dashboard = document.querySelector("#dashboard")
let scoreTable = document.querySelector('#scoreTable')
let sortScore = document.querySelector('#sortScore')
let search = document.querySelector('#search')
let filterName = document.querySelector('#filterName')
let filterTable = document.querySelector('#filterTable')

filterTable.style.display = "none";
scoreTable.style.display = "none"

let studentArr = []
let filterArr = []

btn.addEventListener('click',addData)
sortScore.addEventListener('click',sortOnScore)
filterName.addEventListener('click',filterOnName)

function addData(){
    filterTable.style.display = "none";
    scoreTable.style.display = "revert"

    if(sname.value.length!=0 && score.value.length!=0){
        addUser(sname.value.trim(),score.value)

        let tr = document.createElement('tr')
        let td1 = document.createElement('td')
        let td2 = document.createElement('td')
        td1.innerText = sname.value
        td2.innerText = score.value
        tr.appendChild(td1)
        tr.appendChild(td2)
        scoreTable.appendChild(tr)

        sname.value =''
        score.value = ''
        sname.focus()
    }
    else{
        alert("Enter valid data")
    }
}

function addUser(sname,score){
    filterTable.style.display = "none";

    const studentObj = {"sname":sname,"score":score}
    studentArr.push(studentObj)
    console.log(studentArr)
}

function sortOnScore(){
    filterTable.style.display = "none";

    studentArr.sort((a,b)=>{
    if(b.score-a.score == 0){
        return a.sname.localeCompare(b.sname)  
    }
    return b.score - a.score
    })

    while (scoreTable.rows.length > 1) {
            scoreTable.deleteRow(1);
        }

    for(let x of studentArr){
        let tr = document.createElement('tr')
        let td1 = document.createElement('td')
        let td2 = document.createElement('td')
        td1.innerText = x.sname
        td2.innerText = x.score
        tr.appendChild(td1)
        tr.appendChild(td2)
        scoreTable.appendChild(tr)
    }
}

function filterOnName(){
    scoreTable.style.display = "none"
    if(studentArr.length==0)
        return;

    filterArr = []
    filterTable.style.display = "inline";
    let count = 1;
    filterArr = studentArr.filter((elem)=>elem.sname.includes(search.value))
    console.log(filterArr)

    while (scoreTable.rows.length > 1) {
            scoreTable.deleteRow(1);
    }

    for(let student of filterArr){
        let tr = document.createElement('tr')
        let td1 = document.createElement('td')
        let td2 = document.createElement('td')
        td1.innerText = count;
        count++;
        td2.innerText = student.sname
        tr.appendChild(td1)
        tr.appendChild(td2)
        filterTable.appendChild(tr)
    }
}
