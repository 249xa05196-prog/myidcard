
const form = document.getElementById("cardForm");

let photoData = "";

const fields = {
    college: "outCollege",
    name: "outName",
    roll: "outRoll",
    course: "outCourse",
    branch: "outBranch",
    phone: "outPhone",
    validity: "outValidity"
};

// Update card details
function updateCard() {

    for (let id in fields) {

        const value = document.getElementById(id).value;

        document.getElementById(fields[id]).textContent =
            value || "—";
    }
}

// Live preview
for (let id in fields) {

    document.getElementById(id).addEventListener("input", updateCard);
}

// Choose photo
document.getElementById("photo").addEventListener("change", function() {

    const file = this.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please select an image.");
        this.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = function() {

        photoData = reader.result;

        document.getElementById("outPhoto").src = photoData;
    };

    reader.readAsDataURL(file);
});

// Generate ID card
form.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!form.reportValidity()) return;

    if (!photoData) {
        alert("Please choose a student photo.");
        return;
    }

    updateCard();

    alert("ID Card generated successfully!");
});

// Download ID card
document.getElementById("downloadBtn").addEventListener("click", function() {

    if (!form.reportValidity()) return;

    if (!photoData) {
        alert("Please choose a photo first.");
        return;
    }

    updateCard();

    const canvas = document.getElementById("cardCanvas");
    const ctx = canvas.getContext("2d");

    const img = new Image();

    img.onload = function() {

        canvas.width = 1000;
        canvas.height = 620;

        // Card background
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, 1000, 620);

        // Header
        ctx.fillStyle = "#176B91";
        ctx.fillRect(0, 0, 1000, 155);

        ctx.fillStyle = "#ffffff";
        ctx.textAlign = "center";
        ctx.font = "bold 38px Arial";
        ctx.fillText(
            document.getElementById("college").value,
            500, 65, 900
        );

        ctx.font = "22px Arial";
        ctx.fillText("MEMBER IDENTITY CARD", 500, 110);

        // Photo
        ctx.drawImage(img, 65, 200, 250, 300);

        // Details
        const data = [
            ["NAME", "name"],
            ["ID NUMBER", "roll"],
            ["COURSE / DESIGNATION", "course"],
            ["DEPARTMENT", "branch"],
            ["PHONE", "phone"],
            ["VALID UNTIL", "validity"]
        ];

        let y = 225;

        ctx.textAlign = "left";

        data.forEach(function(item) {

            ctx.fillStyle = "#64748b";
            ctx.font = "bold 17px Arial";
            ctx.fillText(item[0], 365, y);

            ctx.fillStyle = "#142B59";
            ctx.font = "bold 25px Arial";
            ctx.fillText(
                document.getElementById(item[1]).value,
                365, y + 32, 570
            );

            y += 65;
        });

        // Sample watermark
        ctx.fillStyle = "#c23b36";
        ctx.textAlign = "center";
        ctx.font = "bold 20px Arial";
        ctx.fillText(
            "SAMPLE - NOT OFFICIAL IDENTIFICATION",
            500, 555
        );

        // Footer
        ctx.fillStyle = "#142B59";
        ctx.fillRect(0, 580, 1000, 40);

        ctx.fillStyle = "white";
        ctx.font = "bold 17px Arial";
        ctx.fillText("PERSONAL DEMO ID CARD", 500, 606);

        // Download
        const link = document.createElement("a");

        link.download = "Member-ID-Card.png";
        link.href = canvas.toDataURL("image/png");

        link.click();
    };

    img.src = photoData;
});

// Reset form and preview
form.addEventListener("reset", function() {

    photoData = "";

    document.getElementById("outPhoto").removeAttribute("src");

    setTimeout(updateCard, 0);
});

updateCard();
