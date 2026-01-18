const dom_addQuestionBtn = document.getElementById("addQuestion");
const dom_editMode = document.getElementById("editQuestion");
const dom_trashBtn = document.querySelectorAll(".trashBtn");
const dom_editQ = document.querySelectorAll(".edit");
const editModal = document.getElementById("editQuestion");
const editTitle = document.getElementById("editTitle");
const editA1 = document.getElementById("editA1");
const editA2 = document.getElementById("editA2");
const editA3 = document.getElementById("editA3");
const editA4 = document.getElementById("editA4");
const editButtons = document.querySelectorAll(".edit");
const addTitle = document.getElementById("iTitle");
const addAnswer1 = document.getElementById("iAnswer1");
const addAnswer2 = document.getElementById("iAnswer2");
const addAnswer3 = document.getElementById("iAnswer3");
const addAnswer4 = document.getElementById("iAnswer4");

function openEditModal(card) {
    const title = card.querySelector(".question").innerText;

    editTitle.value = title;
    editA1.value = card.dataset.a1 || "";
    editA2.value = card.dataset.a2 || "";
    editA3.value = card.dataset.a3 || "";
    editA4.value = card.dataset.a4 || "";

    editModal.classList.remove("hidden");
}

editButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const card = btn.closest(".qCard");
        openEditModal(card);
    });
});

dom_editQ.forEach(btn => {
    btn.addEventListener("click", () => {
        dom_editMode.classList.remove("hidden");
    })
})

dom_trashBtn.forEach(btn => {
    btn.addEventListener("click", () => {
        btn.closest(".qCard").remove();
    });
});

function addQuestion() {
    dom_addQuestionBtn.classList.remove("hidden");
}

function btnCancel() {
    dom_addQuestionBtn.classList.add("hidden");
    dom_editMode.classList.add("hidden");
}

function btnCreate() {
    const cardContainer = document.querySelector(".card");

    const qCard = document.createElement("div");
    qCard.className =
        "qCard bg-white rounded-lg flex justify-between items-center mt-3 p-3 shadow-sm";

    const question = document.createElement("p");
    question.className = "question";
    question.innerText = addTitle.value;

    const iconWrapper = document.createElement("div");
    iconWrapper.className = "flex justify-around items-center gap-3";

    const editIcon = document.createElement("img");
    editIcon.src = "../../img/edit.svg";
    editIcon.className = "edit w-6 hover:scale-110 transition";

    const trashIcon = document.createElement("img");
    trashIcon.src = "../../img/trash.png";
    trashIcon.className = "trashBtn w-6 hover:scale-110 transition";

    editIcon.addEventListener("click", () => {
        openEditModal(qCard);
    });


    trashIcon.addEventListener("click", () => {
        qCard.remove();
    });

    iconWrapper.appendChild(editIcon);
    iconWrapper.appendChild(trashIcon);

    qCard.appendChild(question);
    qCard.appendChild(iconWrapper);

    cardContainer.appendChild(qCard);

    document.getElementById("addQuestion").classList.add("hidden");
}
