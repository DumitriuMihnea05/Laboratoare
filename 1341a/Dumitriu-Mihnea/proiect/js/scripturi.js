document.addEventListener("DOMContentLoaded", function () {
    const linkStil = document.getElementById("stil-pagina");
    const btnStil = document.getElementById("btn-stil");
    const stilSalvat = localStorage.getItem("stil_ales");

    if (stilSalvat && linkStil) {
        linkStil.setAttribute("href", stilSalvat);
    }

    if (btnStil && linkStil) {
        btnStil.addEventListener("click", function () {
            const stilCurent = linkStil.getAttribute("href");
            let stilNou = "css/stil2.css";
            if (stilCurent === "css/stil2.css") {
                stilNou = "css/stil1.css";
            }
            linkStil.setAttribute("href", stilNou);
            localStorage.setItem("stil_ales", stilNou);
        });
    }

    const btnFundal = document.getElementById("btn-fundal");
    const mainDiv = document.getElementById("main");
    let culoareAlternativa = false;

    if (btnFundal && mainDiv) {
        btnFundal.addEventListener("click", function () {
            if (!culoareAlternativa) {
                mainDiv.style.backgroundColor = "#fff9db";
            } else {
                mainDiv.style.backgroundColor = "#e6f4ea";
            }
            culoareAlternativa = !culoareAlternativa;
        });
    }

    const fotografiiProprii = document.querySelectorAll(".foto-proprie");
    fotografiiProprii.forEach(function (poza) {
        poza.addEventListener("mouseover", function () {
            poza.style.filter = "grayscale(100%)";
        });
        poza.addEventListener("mouseout", function () {
            poza.style.filter = "grayscale(0%)";
        });
    });

    const tabelSalbatice = document.getElementById("tabel-salbatice");
    let paragrafeAdaugate = false;

    if (tabelSalbatice) {
        tabelSalbatice.addEventListener("click", function () {
            if (paragrafeAdaugate) {
                return;
            }

            const pInainte = document.createElement("p");
            pInainte.textContent = "Paragraf adăugat cu JS înaintea tabelului - Dumitriu Mihnea";

            const pDupa = document.createElement("p");
            pDupa.textContent = "Paragraf adăugat cu JS după tabel - Dumitriu Mihnea";

            tabelSalbatice.parentNode.insertBefore(pInainte, tabelSalbatice);
            tabelSalbatice.parentNode.insertBefore(pDupa, tabelSalbatice.nextSibling);

            paragrafeAdaugate = true;
        });
    }

    const formAuth = document.getElementById("form-auth");
    if (formAuth) {
        const inputUser = document.getElementById("auth-user");
        const inputPass = document.getElementById("auth-pass");
        const btnInregistrare = document.getElementById("btn-inregistrare");
        const mesajAuth = document.getElementById("mesaj-auth");
        const zonaGestiune = document.getElementById("zona-gestiune");

        const formProdus = document.getElementById("form-produs");
        const inputIndex = document.getElementById("produs-index");
        const inputNume = document.getElementById("produs-nume");
        const inputCategorie = document.getElementById("produs-categorie");
        const inputSpecie = document.getElementById("produs-specie");
        const inputPret = document.getElementById("produs-pret");
        const btnReincarca = document.getElementById("btn-reincarca");
        const mesajEroare = document.getElementById("mesaj-eroare");
        const corpTabel = document.getElementById("corp-tabel-produse");

        const CHEIE_DATE = "proiect_dumitriu-mihnea";
        const CHEIE_USER = "utilizator_paw_dumitriu";
        let listaProduse = [];

        btnInregistrare.addEventListener("click", function () {
            const user = inputUser.value.trim();
            const pass = inputPass.value.trim();

            if (user === "" || pass === "") {
                mesajAuth.textContent = "Ne pare rău, completează numele și parola pentru înregistrare.";
                return;
            }

            localStorage.setItem(CHEIE_USER, JSON.stringify({ user: user, pass: pass }));
            mesajAuth.textContent = "Cont înregistrat cu succes! Acum apasă pe Autentificare.";
        });

        formAuth.addEventListener("submit", function (e) {
            e.preventDefault();
            const user = inputUser.value.trim();
            const pass = inputPass.value.trim();
            const dateSalvate = localStorage.getItem(CHEIE_USER);

            if (!dateSalvate) {
                mesajAuth.textContent = "Ne pare rău, nu există niciun cont înregistrat.";
                return;
            }

            const cont = JSON.parse(dateSalvate);
            if (cont.user === user && cont.pass === pass) {
                mesajAuth.textContent = "Bine ai venit, " + user + "!";
                zonaGestiune.style.display = "block";
                incarcaDateInitiale();
            } else {
                mesajAuth.textContent = "Ne pare rău, numele de utilizator sau parola sunt greșite.";
            }
        });

        function salveazaInLocalStorage() {
            localStorage.setItem(CHEIE_DATE, JSON.stringify(listaProduse));
        }

        function afiseazaTabelProduse() {
            corpTabel.innerHTML = "";

            listaProduse.forEach(function (produs, index) {
                const rand = document.createElement("tr");

                const tdNume = document.createElement("td");
                tdNume.textContent = produs.nume;

                const tdCategorie = document.createElement("td");
                tdCategorie.textContent = produs.categorie;

                const tdSpecie = document.createElement("td");
                tdSpecie.textContent = produs.specie;

                const tdPret = document.createElement("td");
                tdPret.textContent = Number(produs.pret).toFixed(2);

                const tdActiuni = document.createElement("td");

                const btnModifica = document.createElement("button");
                btnModifica.type = "button";
                btnModifica.textContent = "Modifică";
                btnModifica.addEventListener("click", function () {
                    inputIndex.value = index;
                    inputNume.value = produs.nume;
                    inputCategorie.value = produs.categorie;
                    inputSpecie.value = produs.specie;
                    inputPret.value = produs.pret;
                    mesajEroare.textContent = "";
                });

                const btnSterge = document.createElement("button");
                btnSterge.type = "button";
                btnSterge.textContent = "Șterge";
                btnSterge.addEventListener("click", function () {
                    const confirmat = confirm("Sigur dorești să ștergi produsul „" + produs.nume + "”?");
                    if (confirmat) {
                        listaProduse.splice(index, 1);
                        salveazaInLocalStorage();
                        afiseazaTabelProduse();
                    }
                });

                tdActiuni.appendChild(btnModifica);
                tdActiuni.appendChild(btnSterge);

                rand.appendChild(tdNume);
                rand.appendChild(tdCategorie);
                rand.appendChild(tdSpecie);
                rand.appendChild(tdPret);
                rand.appendChild(tdActiuni);

                corpTabel.appendChild(rand);
            });
        }

        function incarcaDePeServer() {
            fetch("date/date.json")
                .then(function (raspuns) {
                    return raspuns.json();
                })
                .then(function (date) {
                    listaProduse = date;
                    salveazaInLocalStorage();
                    afiseazaTabelProduse();
                });
        }

        function incarcaDateInitiale() {
            const dateLocale = localStorage.getItem(CHEIE_DATE);
            if (dateLocale) {
                listaProduse = JSON.parse(dateLocale);
                afiseazaTabelProduse();
            } else {
                incarcaDePeServer();
            }
        }

        formProdus.addEventListener("submit", function (e) {
            e.preventDefault();
            mesajEroare.textContent = "";

            const nume = inputNume.value.trim();
            const categorie = inputCategorie.value.trim();
            const specie = inputSpecie.value.trim();
            const pretText = inputPret.value.trim();

            if (nume === "" || categorie === "" || specie === "") {
                mesajEroare.textContent = "Eroare: Niciun câmp text nu poate fi gol sau format doar din spații.";
                return;
            }

            const regexPret = /^\d+(\.\d{1,2})?$/;
            const pretNumar = parseFloat(pretText);

            if (!regexPret.test(pretText) || isNaN(pretNumar) || pretNumar <= 0) {
                mesajEroare.textContent = "Eroare: Prețul trebuie să fie un număr mai mare decât 0, cu cel mult două zecimale.";
                return;
            }

            const produsNou = {
                nume: nume,
                categorie: categorie,
                specie: specie,
                pret: pretNumar
            };

            const indexEditare = parseInt(inputIndex.value, 10);
            if (indexEditare >= 0) {
                listaProduse[indexEditare] = produsNou;
                inputIndex.value = "-1";
            } else {
                listaProduse.push(produsNou);
            }

            salveazaInLocalStorage();
            afiseazaTabelProduse();
            formProdus.reset();
        });

        btnReincarca.addEventListener("click", function () {
            inputIndex.value = "-1";
            mesajEroare.textContent = "";
            formProdus.reset();
            incarcaDePeServer();
        });
    }
});
