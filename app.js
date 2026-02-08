const imageInput = document.querySelector("#imageInput");  
const removeBtn = document.querySelector("#removeBtn"); 
const resultImage = document.querySelector("#resultImage"); 
const downloadLink = document.querySelector("#downloadLink");

removeBtn.addEventListener("click", async () => {
    const file = imageInput.files[0];

    if (!file) {
        return;
    }

    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch("http://localhost:8000/remove-bg", {
        method: "POST",
        body: formData,
    });

    const blob = await response.blob();
    const imageUrl = URL.createObjectURL(blob);

    resultImage.src = imageUrl;
    downloadLink.href = imageUrl;
    downloadLink.style.display = "inline";
});