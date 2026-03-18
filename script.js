// LOGIN
function login(event) {
    event.preventDefault();

    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if(user === "admin" && pass === "1234"){
        window.location.href = "dashboard.html";
    } else {
        alert("Invalid Login");
    }
}

// LOGOUT
function logout(){
    window.location.href = "index.html";
}

// UPLOAD DATA
function uploadData(event){
    event.preventDefault();

    alert("File Uploaded Successfully!");

    // Later connect with backend AI
    window.location.href = "result.html";
}

// LOAD RESULTS
if(document.getElementById("resultTable")){
    let data = [
        {name: "Rahul Sharma", id: "V123", status: "Duplicate"},
        {name: "Amit Kumar", id: "V456", status: "Unique"}
    ];

    let table = document.getElementById("resultTable");

    data.forEach(d => {
        let row = `<tr>
            <td>${d.name}</td>
            <td>${d.id}</td>
            <td>${d.status}</td>
        </tr>`;
        table.innerHTML += row;
    });
}