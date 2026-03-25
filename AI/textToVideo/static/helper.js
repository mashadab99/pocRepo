const form = document.getElementById("form");

const handleSubmit = (event) => {
    event.preventDefault();
    upload_data();
};

form.addEventListener("submit", handleSubmit);

function upload_data() {
    const formData = getUpload_data();

    fetch('http://localhost:5000/uploadall', {
        method: 'POST',
        body: formData
    }).then(async result => {
        let voiceText=await result.text();
        document.getElementById("output").innerHTML = voiceText;
        //generateVideo(voiceText)
    }).catch(error => {
        document.getElementById("output").innerHTML = "An error occurred: " + error;
    })
}
function getUpload_data() {
    const formData = new FormData();
    const inputTxt = document.getElementById("usrTxt").value;
    formData.append("userTxt", inputTxt);
    const inputFile = document.getElementById("fileInput");

    for (const file of inputFile.files) {
        console.log(file.name)
        //formData.append(file.name, file)
        formData.append("files", file);
    }
    return formData;
}

function track(){
    const formData = new FormData();
    const inputTxt = document.getElementById("vid").value;
    formData.append("vid", vid);
    fetch('http://localhost:5000/track', {
        method: 'POST',
        body: formData
    }).then(async result => {
        let voiceText=await result.text();
        document.getElementById("vidoutput").innerHTML = voiceText;
    }).catch(error => {
        document.getElementById("vidoutput").innerHTML = "An error occurred: " + error;
    })
}