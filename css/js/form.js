import { getItem, setItem } from "./utils.js";

const form = document.getElementById("feedbackForm");
const popup = document.getElementById("popup");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const event = document.getElementById("event").value;
    const ratingEl = document.querySelector('input[name="rating"]:checked');
    const comments = document.getElementById("comments").value.trim();

    if (
        name.length < 3 ||
        !/^\S+@\S+\.\S+$/.test(email) ||
        !event ||
        !ratingEl ||
        comments.length < 10
    ) {
        alert("Please fill all fields correctly");
        return;
    }

    const feedbacks = getItem("feedbacks");

    feedbacks.push({
        name,
        email,
        event,
        rating: ratingEl.value,
        comments
    });

    setItem("feedbacks", feedbacks);

    form.reset();
    popup.classList.add("show");

    setTimeout(() => popup.classList.remove("show"), 2000);
});
