async function userData() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');

    try {
        if (id) {
            const res = await fetch(`http://localhost:3001/data/${id}`);
            if (!res.ok) throw new Error('User not found');
            const data = await res.json();
            showData([data]);
        } else {
            const res = await fetch("http://localhost:3001/data");
            if (!res.ok) throw new Error("Something went wrong");
            const data = await res.json();
            showData(data);
        }
    } catch (error) {
        console.log(error.message);
        const container = document.getElementById('container');
        container.innerHTML = `<p style="color:#c00">${error.message}</p><p><a href="admin.html">Back to Admin</a></p>`;
    }
}

function showData(data){
    let container=document.getElementById("container")
    container.innerHTML = '';

    data.forEach(ele => {
        let item=document.createElement("div")
        item.className = 'card';
        item.innerHTML=`
        <h3>Name: ${ele.name}</h3>
        <img src='${ele.image || ""}' alt='${ele.name}'>
        <p><a href="admin.html">Back to Admin</a></p>
        `
        container.appendChild(item)
    });
}

userData();