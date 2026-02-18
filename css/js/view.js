import { getItem, setItem } from "./utils.js";

const tableBody = document.getElementById("feedbackTable");
const searchInput = document.getElementById("search");
const noData = document.getElementById("noData");

function render() {
    const keyword = searchInput.value.toLowerCase();
    const feedbacks = getItem("feedbacks");

    tableBody.innerHTML = "";

    const filtered = feedbacks.filter(f =>
        f.name.toLowerCase().includes(keyword) ||
        f.event.toLowerCase().includes(keyword)
    );

    if (filtered.length === 0) {
        noData.innerText = "No feedback found";
        return;
    }

    noData.innerText = "";

    filtered.forEach((f, index) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${f.name}</td>
            <td>${f.email}</td>
            <td>${f.event}</td>
            <td>${f.rating}</td>
            <td>${f.comments}</td>
            <td>
                <button class="delete-btn" data-index="${index}">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

tableBody.addEventListener("click", function (e) {
    if (e.target.closest(".delete-btn")) {
        const index = e.target.closest(".delete-btn").dataset.index;
        const feedbacks = getItem("feedbacks");
        feedbacks.splice(index, 1);
        setItem("feedbacks", feedbacks);
        render();
    }
});

searchInput.addEventListener("input", render);
render();
