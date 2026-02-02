console.log('JavaScript is working!');

// Get all elements
const button = document.getElementById("submitBtn");
const Git = document.getElementById("Git");
const fullName = document.getElementById("name");
const email = document.getElementById("email");
const drop = document.getElementById("drop");
const errorName = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const usernameError = document.getElementById("usernameError");
const dropError = document.getElementById("dropError");
const fileInput = document.getElementById('fileInput');
const uploadBtn = document.getElementById('uploadBtn');
const dropZone = document.querySelector('.drop-zone');

// Variable to store uploaded file
let uploadedFile = null;

// Submit button validation
button.addEventListener("click", function() {
  let allValid = true;
  
  // Full name
  if (!fullName.value.trim()) {
    errorName.style.display = "block";
    allValid = false;
  } else {
    errorName.style.display = "none";
  }

  // Git username
  if (!Git.value.trim()) {
    usernameError.style.display = "block";
    allValid = false;
  } else {
    usernameError.style.display = "none";
  }

  // Email
  if (!email.value.trim()) {
    emailError.style.display = "block";
    allValid = false;
  } else {
    emailError.style.display = "none";
  }

  // Drop Box - check if file was uploaded
  if (!uploadedFile) {
    dropError.style.display = "block";
    allValid = false;
  } else {
    dropError.style.display = "none";
  }

  // Only redirect if ALL validations pass
  if (allValid) {
    console.log('=== SUBMIT CLICKED ===');
    console.log('uploadedFile:', uploadedFile);
    
    // Get the values
    const name = fullName.value.trim();
    const emailValue = email.value.trim();
    const github = Git.value.trim();
    
    // Save the uploaded image to localStorage BEFORE redirecting
    if (uploadedFile) {
      console.log('Compressing and saving image...');
      
      const reader = new FileReader();
      reader.onload = function(e) {
        const img = new Image();
        img.onload = function() {
          // Create canvas to compress
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');
          
          // Set max dimensions
          const MAX_WIDTH = 800;
          const MAX_HEIGHT = 800;
          let width = img.width;
          let height = img.height;
          
          // Calculate new dimensions
          if (width > height) {
            if (width > MAX_WIDTH) {
              height *= MAX_WIDTH / width;
              width = MAX_WIDTH;
            }
          } else {
            if (height > MAX_HEIGHT) {
              width *= MAX_HEIGHT / height;
              height = MAX_HEIGHT;
            }
          }
          
          canvas.width = width;
          canvas.height = height;
          ctx.drawImage(img, 0, 0, width, height);
          
          // Compress to JPEG with 70% quality
          const compressedImage = canvas.toDataURL('image/jpeg', 0.7);
          
          console.log('Image compressed!');
          console.log('Original size:', uploadedFile.size, 'bytes');
          console.log('Compressed size:', compressedImage.length, 'bytes');
          
          // Save compressed image to localStorage
          localStorage.setItem('userImage', compressedImage);
          
          // THEN redirect
          window.location.href = `confirmation.html?name=${name}&email=${emailValue}&github=${github}`;
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(uploadedFile);
    } else {
      // No image uploaded, just redirect
      window.location.href = `confirmation.html?name=${name}&email=${emailValue}&github=${github}`;
    }
  }
});

// Drag and drop functionality
console.log('Drop zone:', dropZone);

if (dropZone) {
  console.log('Drop zone found!');
  
  // Prevent default drag behaviors
  dropZone.addEventListener('dragover', function(e) {
    e.preventDefault();
    dropZone.style.borderColor = 'rgb(140, 140, 255)';
    dropZone.style.backgroundColor = 'rgba(0, 0, 0, 0.1)';
    console.log('File is being dragged over!');
  });

  dropZone.addEventListener('dragleave', function(e) {
    e.preventDefault();
    dropZone.style.borderColor = '#ccc';
    dropZone.style.backgroundColor = 'transparent';
  });
  
  // Handle dropped files
  dropZone.addEventListener('drop', function(e) {
    e.preventDefault();
    dropZone.style.borderColor = '#ccc';
    dropZone.style.backgroundColor = 'transparent';
    console.log('File was dropped!');
    
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      uploadedFile = file;
      displayImage(file);
    } else {
      alert('Please upload an image file!');
    }
  });
} else {
  console.log('Drop zone NOT found!');
}

// Browse button functionality
uploadBtn.addEventListener('click', function(e) {
  e.preventDefault();
  fileInput.click();
});

// When file is selected via browse button
fileInput.addEventListener('change', function(e) {
  const file = e.target.files[0];
  if (file) {
    console.log('File selected:', file.name);
    console.log('File size:', file.size);
    console.log('File type:', file.type);
    
    if (file.type.startsWith('image/')) {
      uploadedFile = file;
      displayImage(file);
    } else {
      alert('Please upload an image file!');
    }
  }
});

// Function to display the uploaded image
function displayImage(file) {
  const reader = new FileReader();
  
  reader.onload = function(event) {
    // Clear drop zone and create image preview
    dropZone.innerHTML = `
      <img src="${event.target.result}" style="max-width: 250px; max-height: 250px; border-radius: 10px; object-fit: cover;">
      <p style="margin-top: 10px; color: white; font-size: 0.9rem;">${file.name}</p>
      <button type="button" id="changePhoto" style="margin-top: 10px; padding: 8px 16px; background: rgb(140, 140, 255); color: white; border: none; border-radius: 5px; width: 200px; cursor: pointer;">Change image</button>
      <button type="button" id="removePhoto" style="margin-top: 10px; padding: 8px 16px; background: rgb(255, 80, 80); color: white; border: none; border-radius: 5px; width: 200px; cursor: pointer;">Remove image</button>
    `;
    
    // Add event listener to change photo button
    const changePhotoBtn = document.getElementById('changePhoto');
    changePhotoBtn.addEventListener('click', function(e) {
      e.preventDefault();
      fileInput.click();
    });
    
    // Add event listener to remove photo button
    const removePhotoBtn = document.getElementById('removePhoto');
    removePhotoBtn.addEventListener('click', function(e) {
      e.preventDefault();
      uploadedFile = null;
      dropZone.innerHTML = `
        <p id="drop">Drag & Drop files here</p>
        <p>or</p>
        <input type="file" id="fileInput" accept="image/*" style="display: none;">
        <button type="button" id="uploadBtn" class="button1">Browse Files</button>
        <p id="dropError" style="display: none; color: red;">
          File too large. Please upload a photo under 500kb!
        </p>
      `;
      // Re-attach event listeners
      const newFileInput = document.getElementById('fileInput');
      const newUploadBtn = document.getElementById('uploadBtn');
      newUploadBtn.addEventListener('click', function(e) {
        e.preventDefault();
        newFileInput.click();
      });
      newFileInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file && file.type.startsWith('image/')) {
          uploadedFile = file;
          displayImage(file);
        }
      });
    });
  };
  
  reader.readAsDataURL(file);
}


/* 
1. make the fields show error if empty and the button is clicked ✅
2. learn redirecting ✅
3. Add the font ✅
4. adding the background ✅
5. redirection from the button to a new page of ticket conformation ✅
6. Image compression for localStorage ✅
*/