import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const app = initializeApp({
  apiKey: "AIzaSyD9tZfEt7Wmqd7m8nnfWnlzH8RR20SEP4w",
  authDomain: "adminportal-eb188.firebaseapp.com",
  projectId: "adminportal-eb188",
  appId: "1:502176370518:web:3ca2fd971537a9027dd0f7"
});

const auth = getAuth(app);
onAuthStateChanged(auth, (user) => {
  if (!user) {
    window.location.href = "./index.html";
  }
});























async function fetchData() {
    try {
        let res = await fetch("http://localhost:3001/data");
        if (!res.ok) {
            throw new Error("something went wrong");
        }
        let data = await res.json();
        showData(data);
    } catch (error) {
        console.log(error.message);
    }
}




function showData(data) {
    let container = document.getElementById("container");
    // clear existing content to avoid duplicates
    container.innerHTML = "";

    const html = data.map((student) => {
        return `
        <div class="student-item" data-id="${student.id}">
         <h3>ID : ${student.id}</h3>
         <h3>Name : ${student.name}</h3>
         <button type="button" id='delbtn${student.id}'>Delete</button>
         <button type="button" id='editbtn${student.id}'>Edit</button>
        </div>
         `
    }).join("");

    container.innerHTML = html;

    data.forEach(student => {
        let delbtn = document.getElementById(`delbtn${student.id}`);
        if (delbtn) {
            delbtn.addEventListener('click', (e) => {
               e.stopPropagation();
               delData(student.id);
            });
        }
        let editbtn = document.getElementById(`editbtn${student.id}`);
        if (editbtn) {
            editbtn.addEventListener('click', (e) => {
                e.stopPropagation();
                editData(student.id);
            });
        }

        // make the card clickable and navigate to user page with id
        const card = document.querySelector(`.student-item[data-id='${student.id}']`);
        if (card) {
            card.style.cursor = 'pointer';
            card.addEventListener('click', () => {
                window.location.href = `user.html?id=${student.id}`;
            });
        }
    });

} 
async function delData(id) {
   try {
        let res = await fetch(`http://localhost:3001/data/${id}`, { method: "DELETE" });
        if (!res.ok) throw new Error("Data not deleted");
        alert("Data successfully deleted");
        await fetchData();
   } catch (error) {
        console.log(error.message);
   }
}
async function saveData(){
    let studentId = document.getElementById("studentId").value;
    let name = document.getElementById("name").value.trim();
    let image = document.getElementById("image").value.trim();

    if (!name) {
        alert("Name is required");
        return;
    }

    let obj = {
        "name": name,
        "image": image
    }

    let stmethod = studentId ? "PUT" : "POST";
    let URL = studentId ? `http://localhost:3001/data/${studentId}` : "http://localhost:3001/data";

    try {
        let res = await fetch(URL, {
            method: stmethod,
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify(obj)
        });

        if (!res.ok) throw new Error("Data Not updated");
        alert("Data updated successfully");
        // clear form
        document.getElementById("studentId").value = "";
        document.getElementById("name").value = "";
        document.getElementById("image").value = "";
        await fetchData();
    } catch (error) {
        console.log(error.message)
    }
} 

async function editData(id){
    try {
        let res = await fetch(`http://localhost:3001/data/${id}`);
        if (!res.ok) throw new Error('Data not found');
        let data = await res.json();
        document.getElementById("studentId").value = data.id;
        document.getElementById("name").value = data.name || "";
        document.getElementById("image").value = data.image || "";
    } catch (error) {
        console.log(error.message);
    }
} 

document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("container")) {
    fetchData();
  }
  const saveBtn = document.getElementById("saveBtn");
  if (saveBtn) saveBtn.addEventListener("click", saveData);
});











