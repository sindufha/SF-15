const alfabet = "abcdefghijklmnopqrstuvwxyz";

function geserTeks(teks, geser) {
    let hasil = "";
    for (let karakter of teks) {
        let karakterKecil = karakter.toLowerCase();
        let indeks = alfabet.indexOf(karakterKecil);
        
        if (indeks === -1) {
            hasil += karakter;
        } else {
            let indeksBaru = (indeks + geser) % 26;
            if (indeksBaru < 0) {
                indeksBaru += 26;
            }
            let karakterBaru = alfabet[indeksBaru];
            if (karakter === karakter.toUpperCase()) {
                hasil += karakterBaru.toUpperCase();
            } else {
                hasil += karakterBaru;
            }
        }
    }
    return hasil;
}

function balikTeks(teks) {
    return teks.split("").reverse().join("");
}

function enkripsiSF15(teks) {
    let teksTegeser = geserTeks(teks, 15);
    let teksTerbalik = balikTeks(teksTegeser);
    return geserTeks(teksTerbalik, 7);
}

function dekripsiSF15(teks) {
    let teksTegeser = geserTeks(teks, -7);
    let teksTerbalik = balikTeks(teksTegeser);
    return geserTeks(teksTerbalik, -15);
}

document.addEventListener("DOMContentLoaded", function () {
    let teksInput = document.getElementById("teksInput");
    let teksOutput = document.getElementById("teksOutput");

    document.getElementById("tombolEnkripsi").addEventListener("click", function () {
        teksOutput.value = enkripsiSF15(teksInput.value);
    });

    document.getElementById("tombolDekripsi").addEventListener("click", function () {
        teksOutput.value = dekripsiSF15(teksInput.value);
    });

    document.getElementById("tombolSalin").addEventListener("click", function () {
        teksOutput.select();
        document.execCommand("copy");
    });

    document.getElementById("tombolReset").addEventListener("click", function () {
        teksInput.value = "";
        teksOutput.value = "";
    });
});
