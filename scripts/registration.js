// Get form elements
const nameInput = document.getElementById('name');
const ageInput = document.getElementById('age');
const breedInput = document.getElementById('Breed');
const genderInput = document.getElementById('gender');
const serviceSelect = document.getElementById('Services');

// Get buttons
const saveButton = document.getElementById('saveButton');
const retrieveButton = document.getElementById('retrieveButton');
const deleteButton = document.getElementById('deleteButton');

// Save button event listener
saveButton.addEventListener('click', function(event) {
    event.preventDefault(); // Prevent form from submitting

    const petRegistration = {
        name: nameInput.value,
        age: ageInput.value,
        breed: breedInput.value,
        gender: genderInput.value,
        service: serviceSelect.value
    };

    // Convert the object to a JSON string and save it to localStorage
    localStorage.setItem('petRegistration', JSON.stringify(petRegistration));
    alert('Pet information has been saved!');
});

// Retrieve button event listener
retrieveButton.addEventListener('click', function(event) {
    event.preventDefault();

    // Retrieve the JSON string from localStorage
    const savedPetData = localStorage.getItem('petRegistration');

    if (savedPetData) {
        // Convert the string back to an object
        const pet = JSON.parse(savedPetData);

        // Populate the form fields with the retrieved data
        nameInput.value = pet.name;
        ageInput.value = pet.age;
        breedInput.value = pet.breed;
        genderInput.value = pet.gender;
        serviceSelect.value = pet.service;
        alert('Pet information has been retrieved!');
    } else {
        alert('No saved pet information found.');
    }
});

// Delete button event listener
deleteButton.addEventListener('click', function(event) {
    event.preventDefault();
    
    // Remove the item from localStorage
    localStorage.removeItem('petRegistration');
    
    // Clear the form fields
    nameInput.value = '';
    ageInput.value = '';
    breedInput.value = '';
    genderInput.value = '';
    serviceSelect.value = 'none'; // Reset dropdown to the default option
    
    alert('Saved pet information has been deleted!');
});
