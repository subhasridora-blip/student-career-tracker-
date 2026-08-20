const checkboxes = document.querySelectorAll('input[type="checkbox"]');

// Page load hone par saved skills load karo
window.onload = function () {

    let savedSkills =
        JSON.parse(localStorage.getItem("skills")) || [];

    checkboxes.forEach((checkbox) => {

        if(savedSkills.includes(checkbox.value)){
            checkbox.checked = true;
        }

    });

};

// Skill select/deselect hone par save karo
checkboxes.forEach((checkbox) => {

    checkbox.addEventListener("change", () => {

        let selectedSkills = [];

        checkboxes.forEach((cb) => {

            if(cb.checked){
                selectedSkills.push(cb.value);
            }

        });

        localStorage.setItem(
            "skills",
            JSON.stringify(selectedSkills)
        );

        localStorage.setItem(
            "skillCount",
            selectedSkills.length
        );

    });

});