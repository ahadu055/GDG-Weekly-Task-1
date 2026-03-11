let studentArray = [];

const nameBox = document.getElementById("nameBox");
const saveBtn = document.getElementById("saveBtn");
const displayArea = document.getElementById("displayArea");

saveBtn.addEventListener("click", function(){

    const newStudent = nameBox.value;

    studentArray.push(newStudent);

    displayArea.innerHTML = "";

    for(let i = 0; i < studentArray.length; i++){
        displayArea.innerHTML += "<li>" + studentArray[i] + "</li>";
    }

    nameBox.value = "";
});