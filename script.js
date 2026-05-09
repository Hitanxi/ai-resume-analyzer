function analyzeResume(){

  const fileInput =
  document.getElementById("resumeUpload");

  if(fileInput.files.length === 0){

    alert("Please upload a resume.");
    return;

  }

  document.getElementById("results")
  .style.display = "block";

  document.getElementById("results")
  .scrollIntoView({
    behavior:"smooth"
  });

}