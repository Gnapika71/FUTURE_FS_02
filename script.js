let leads = [];

function addLead() {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if(name === "" || email === ""){
        alert("Enter all details");
        return;
    }

    leads.push({ name, email });

    displayLeads();

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
}

function removeLead(index){
    leads.splice(index, 1);
    displayLeads();
}

function displayLeads(){

    let list = document.getElementById("list");
    list.innerHTML = "";

    leads.forEach((lead, index) => {

        let li = document.createElement("li");

        li.innerHTML = `
            ${lead.name} - ${lead.email}
            <button onclick="removeLead(${index})">
                Remove
            </button>
        `;

        list.appendChild(li);
    });
}