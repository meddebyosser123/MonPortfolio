
document.getElementById("quizForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const reponses = ["a", "b", "a", "b", "a", "b", "a", "b", "a", "b"];
    let score = 0;
    let corrections = "";

    for (let i = 0; i < reponses.length; i++) {
        const choix = document.querySelector(
            'input[name="q' + (i + 1) + '"]:checked'
        );

        if (choix && choix.value === reponses[i]) {
            score++;
            corrections += "<p>Question " + (i + 1) + " : Bonne réponse !</p>";
        } else {
            corrections += "<p>Question " + (i + 1) +
                " : Mauvaise réponse. La bonne réponse est : " +
                reponses[i] + ".</p>";
        }
    }

    document.getElementById("resultat").textContent =
        "Votre score : " + score + " / 10";

    document.getElementById("corrections").innerHTML = corrections;
});
