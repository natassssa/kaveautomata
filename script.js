
let egyenleg = 1000;

function vasarlas() {
    let italKod = document.getElementById("ital").value;
    let meret = document.getElementById("meret").value;

    let ar = 0;
    let italNev = "";
    let eredmeny = document.getElementById("eredmeny");

    // 1. Alapár meghatározása
    switch (italKod) {
        case "K1":
            italNev = "Espresso";
            ar = 450;
            break;

        case "K2":
            italNev = "Cappuccino";
            ar = 650;
            break;

        case "T1":
            italNev = "Zöld tea";
            ar = 400;
            break;

        default:
            eredmeny.innerHTML = "Érvénytelen italkód!";
            return;
    }

    // 2. Méret felár számítása
    switch (meret) {
        case "S":
            break;

        case "M":
            ar += 150;
            break;

        case "L":
            ar += 300;
            break;

        default:
            eredmeny.innerHTML = "Ismeretlen méret!";
            return;
    }

    // 3. Fizetés ellenőrzése
    if (egyenleg >= ar) {
        egyenleg -= ar;

        eredmeny.innerHTML = `
            <h3>Sikeres fizetés!</h3>
            <p>Választott ital: ${italNev}</p>
            <p>Fizetendő összeg: ${ar} Ft</p>
            <p>Megmaradt egyenleg: ${egyenleg} Ft</p>
        `;
    } else {
        eredmeny.innerHTML = `
            <h3>Nincs elég egyenleged!</h3>
            <p>Fizetendő: ${ar} Ft</p>
            <p>Hiányzó összeg: ${ar - egyenleg} Ft</p>
        `;
    }

    document.getElementById("egyenleg").innerHTML =
        egyenleg + " Ft";
}
