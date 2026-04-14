function shippingType() {
    let weight = Number(document.getElementById("weigth").value);
    let isInternational = document.getElementById("isInternational").value === "true"
    let isUrgent = document.getElementById("isUrgent").value === "true"

    let type = "";

        if (isInternational && isUrgent) {
        type = "International Priority";

    } else if (isInternational) {
        type = "International";

    } else if (isUrgent) {
        type = "Priority";

    } else {
        type = "Standard";
    }

    document.getElementById("shippingType").textContent =
       "shippingType: " + type + "\nextraCost: " + (weight > 10);
}