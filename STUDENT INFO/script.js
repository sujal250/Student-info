// Global functions for navigation and popup management
// Initialize studentsData from localStorage as array
let studentsData = [];

// Load existing data from localStorage
function loadStudentsFromStorage() {
    try {
        const storedData = localStorage.getItem('students');
        if (storedData) {
            studentsData = JSON.parse(storedData);
            // Ensure it's an array
            if (!Array.isArray(studentsData)) {
                studentsData = [];
            }
        } else {
            // Initialize as empty array if no data exists
            studentsData = [];
        }
    } catch (error) {
        console.error('Error loading students data:', error);
        studentsData = [];
    }
}

// Save students data to localStorage
function saveStudentsToStorage() {
    try {
        localStorage.setItem('students', JSON.stringify(studentsData));
    } catch (error) {
        console.error('Error saving students data:', error);
        alert('Failed to save data. Please try again.');
    }
}

// Load data on initialization
loadStudentsFromStorage();

// Navigation function
function navigateTo(page) {
    window.location.href = page;
}

// Close popups
function closePopup() {
    document.getElementById('successPopup').classList.remove('active');
}

function closeEditPopup() {
    document.getElementById('editPopup').classList.remove('active');
}

// Icon selection functionality
document.addEventListener('DOMContentLoaded', function() {
    // Set up icon selection for gender and mode on enter-data page
    setupIconSelection();
    
    // Set up form submission
    setupFormSubmission();
    
    // Set up table filtering on check-data page
    setupTableFiltering();
    
    // Set up edit form submission
    setupEditFormSubmission();
    
    // Load students data on check-data page
    loadStudentsData();
    
    // Set default values for gender and mode
    setDefaultIconSelection();
});

// Set default icon selection
function setDefaultIconSelection() {
    // Set default values for hidden inputs
    const genderInput = document.getElementById('gender');
    const modeInput = document.getElementById('mode');
    
    if (genderInput) {
        genderInput.value = 'Male';
    }
    
    if (modeInput) {
        modeInput.value = 'Regular';
    }
    
    // Select default icons in the UI
    selectDefaultIcons();
}

// Select default icons in the UI
function selectDefaultIcons() {
    // Select first gender icon (Male)
    const genderContainer = document.querySelector('.icon-selection'); // First icon-selection div is for gender
    if (genderContainer) {
        // Find the specific icon-option with data-value="Male"
        const maleIcon = genderContainer.querySelector('.icon-option[data-value="Male"]');
        if (maleIcon) {
            // Remove any existing selected classes
            genderContainer.querySelectorAll('.icon-option').forEach(icon => {
                icon.classList.remove('selected');
            });
            // Add selected class to Male icon
            maleIcon.classList.add('selected');
        }
    }
    
    // Select first mode icon (Regular) - this is in the second icon-selection div
    const allIconContainers = document.querySelectorAll('.icon-selection');
    if (allIconContainers.length >= 2) {
        const modeContainer = allIconContainers[1]; // Second icon-selection div is for mode
        const regularIcon = modeContainer.querySelector('.icon-option[data-value="Regular"]');
        if (regularIcon) {
            // Remove any existing selected classes
            modeContainer.querySelectorAll('.icon-option').forEach(icon => {
                icon.classList.remove('selected');
            });
            // Add selected class to Regular icon
            regularIcon.classList.add('selected');
        }
    }
}

function setupIconSelection() {
    const iconOptions = document.querySelectorAll('.icon-option');
    
    iconOptions.forEach(option => {
        option.addEventListener('click', function() {
            const container = this.parentElement;
            const hiddenInput = container.querySelector('input[type="hidden"]');
            
            // Remove selected class from siblings
            container.querySelectorAll('.icon-option').forEach(sibling => {
                sibling.classList.remove('selected');
            });
            
            // Add selected class to clicked option
            this.classList.add('selected');
            
            // Update hidden input value
            const value = this.getAttribute('data-value');
            hiddenInput.value = value;
        });
    });
}

function setupFormSubmission() {
    const form = document.getElementById('studentForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate form
        if (!validateForm()) {
            return;
        }
        
        // Get form data
        const formData = new FormData(form);
        const student = {
            id: Date.now().toString(),
            studentName: formData.get('studentName'),
            rollNumber: formData.get('rollNumber'),
            department: formData.get('department'),
            year: formData.get('year'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            address: formData.get('address'),
            gender: document.getElementById('gender').value,
            mode: document.getElementById('mode').value
        };
        
        // Check for duplicate roll number before saving
        const duplicateStudent = studentsData.find(s => 
            s.rollNumber.toLowerCase() === student.rollNumber.toLowerCase()
        );
        
        if (duplicateStudent) {
            alert('Warning: A student with this roll number already exists!\n\nExisting student: ' + duplicateStudent.studentName);
            return;
        }
        
        // Save to localStorage as array
        studentsData.push(student);
        saveStudentsToStorage();
        
        // Show success popup
        document.getElementById('successPopup').classList.add('active');
        
        // Reset form
        form.reset();
        
        // Reset form
        form.reset();
        
        // Clear icon selections and reapply defaults
        document.querySelectorAll('.icon-option').forEach(option => {
            option.classList.remove('selected');
        });
        document.querySelectorAll('input[type="hidden"]').forEach(input => {
            input.value = '';
        });
        
        // Reapply default selections
        setDefaultIconSelection();
    });
}

function validateForm() {
    let isValid = true;
    let errorMessage = '';
    
    // Check required fields
    const requiredFields = [
        {id: 'studentName', name: 'Student Name'},
        {id: 'rollNumber', name: 'Roll Number'}, 
        {id: 'department', name: 'Department'},
        {id: 'year', name: 'Year'},
        {id: 'email', name: 'Email'},
        {id: 'phone', name: 'Phone'},
        {id: 'address', name: 'Address'}
    ];
    
    requiredFields.forEach(field => {
        const fieldElement = document.getElementById(field.id);
        if (!fieldElement.value.trim()) {
            isValid = false;
            fieldElement.style.borderColor = '#e74c3c';
            errorMessage += `${field.name} is required. `;
        } else {
            fieldElement.style.borderColor = '#e0e0e0';
        }
    });
    
    // Check gender and mode (these should have default values)
    const genderValue = document.getElementById('gender').value;
    const modeValue = document.getElementById('mode').value;
    
    if (!genderValue) {
        isValid = false;
        errorMessage += 'Please select a gender. ';
    }
    
    if (!modeValue) {
        isValid = false;
        errorMessage += 'Please select a mode. ';
    }
    
    // Validate email format
    const emailField = document.getElementById('email');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailField.value && !emailRegex.test(emailField.value)) {
        isValid = false;
        emailField.style.borderColor = '#e74c3c';
        errorMessage += 'Please enter a valid email address. ';
    } else if (emailField.value) {
        emailField.style.borderColor = '#e0e0e0';
    }
    
    // Validate phone format (simple validation)
    const phoneField = document.getElementById('phone');
    const phoneRegex = /^\d{10}$/;
    if (phoneField.value && !phoneRegex.test(phoneField.value.replace(/\D/g, ''))) {
        isValid = false;
        phoneField.style.borderColor = '#e74c3c';
        errorMessage += 'Phone number must be 10 digits. ';
    } else if (phoneField.value) {
        phoneField.style.borderColor = '#e0e0e0';
    }
    
    // Check for duplicate roll numbers (client-side validation)
    const rollNumber = document.getElementById('rollNumber').value;
    if (rollNumber) {
        const existingStudent = studentsData.find(student => 
            student.rollNumber.toLowerCase() === rollNumber.toLowerCase()
        );
        if (existingStudent) {
            isValid = false;
            document.getElementById('rollNumber').style.borderColor = '#e74c3c';
            errorMessage += 'A student with this roll number already exists. ';
        }
    }
    
    if (!isValid && errorMessage) {
        alert(errorMessage);
    }
    
    return isValid;
}

function setupTableFiltering() {
    const searchInput = document.getElementById('searchInput');
    const departmentFilter = document.getElementById('departmentFilter');
    
    if (searchInput) {
        searchInput.addEventListener('input', filterStudents);
    }
    
    if (departmentFilter) {
        departmentFilter.addEventListener('change', filterStudents);
    }
}

function filterStudents() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const departmentFilter = document.getElementById('departmentFilter').value;
    
    const filteredStudents = studentsData.filter(student => {
        const matchesSearch = 
            student.studentName.toLowerCase().includes(searchTerm) || 
            student.rollNumber.toLowerCase().includes(searchTerm);
        
        const matchesDepartment = 
            !departmentFilter || 
            student.department === departmentFilter;
        
        return matchesSearch && matchesDepartment;
    });
    
    renderStudentsTable(filteredStudents);
}

function loadStudentsData() {
    const tableBody = document.getElementById('studentsTableBody');
    if (!tableBody) return;
    
    // Load fresh data from localStorage
    loadStudentsFromStorage();
    
    // Update student count display
    updateStudentCount();
    
    renderStudentsTable(studentsData);
}

function renderStudentsTable(students) {
    const tableBody = document.getElementById('studentsTableBody');
    if (!tableBody) return;
    
    tableBody.innerHTML = '';
    
    if (students.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align: center; padding: 20px;">
                    No students found
                </td>
            </tr>
        `;
        return;
    }
    
    students.forEach(student => {
        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td>${student.rollNumber}</td>
            <td>${student.studentName}</td>
            <td>${student.department}</td>
            <td>${student.year}</td>
            <td>${student.email}</td>
            <td>
                <div class="action-buttons">
                    <button class="edit-btn" onclick="openEditPopup('${student.id}')">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="delete-btn" onclick="deleteStudent('${student.id}')">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </td>
        `;
        
        tableBody.appendChild(row);
    });
}

function openEditPopup(studentId) {
    const student = studentsData.find(s => s.id === studentId);
    if (!student) return;
    
    // Populate form with student data
    document.getElementById('editId').value = student.id;
    document.getElementById('editName').value = student.studentName;
    document.getElementById('editRoll').value = student.rollNumber;
    document.getElementById('editDepartment').value = student.department;
    document.getElementById('editYear').value = student.year;
    document.getElementById('editEmail').value = student.email;
    document.getElementById('editPhone').value = student.phone;
    document.getElementById('editAddress').value = student.address;
    document.getElementById('editGender').value = student.gender;
    document.getElementById('editMode').value = student.mode;
    
    // Show popup
    document.getElementById('editPopup').classList.add('active');
}

function setupEditFormSubmission() {
    const editForm = document.getElementById('editForm');
    if (!editForm) return;
    
    editForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const id = document.getElementById('editId').value;
        const index = studentsData.findIndex(s => s.id === id);
        
        // Validate form fields
        if (!validateEditForm(id)) {
            return;
        }
        
        if (index !== -1) {
            // Update student data
            studentsData[index] = {
                id: id,
                studentName: document.getElementById('editName').value,
                rollNumber: document.getElementById('editRoll').value,
                department: document.getElementById('editDepartment').value,
                year: document.getElementById('editYear').value,
                email: document.getElementById('editEmail').value,
                phone: document.getElementById('editPhone').value,
                address: document.getElementById('editAddress').value,
                gender: document.getElementById('editGender').value,
                mode: document.getElementById('editMode').value
            };
            
            // Save to localStorage
            saveStudentsToStorage();
            
            // Reload table
            loadStudentsData();
            
            // Close popup
            closeEditPopup();
        }
    });
}

function validateEditForm(currentId) {
    let isValid = true;
    let errorMessage = '';
    
    // Check required fields
    const requiredFields = [
        {id: 'editName', name: 'Student Name'},
        {id: 'editRoll', name: 'Roll Number'}, 
        {id: 'editDepartment', name: 'Department'},
        {id: 'editYear', name: 'Year'},
        {id: 'editEmail', name: 'Email'},
        {id: 'editPhone', name: 'Phone'},
        {id: 'editAddress', name: 'Address'}
    ];
    
    requiredFields.forEach(field => {
        const fieldElement = document.getElementById(field.id);
        if (!fieldElement.value.trim()) {
            isValid = false;
            fieldElement.style.borderColor = '#e74c3c';
            errorMessage += `${field.name} is required. `;
        } else {
            fieldElement.style.borderColor = '#e0e0e0';
        }
    });
    
    // Validate email format
    const emailField = document.getElementById('editEmail');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailField.value && !emailRegex.test(emailField.value)) {
        isValid = false;
        emailField.style.borderColor = '#e74c3c';
        errorMessage += 'Please enter a valid email address. ';
    } else if (emailField.value) {
        emailField.style.borderColor = '#e0e0e0';
    }
    
    // Validate phone format (simple validation)
    const phoneField = document.getElementById('editPhone');
    const phoneRegex = /^\d{10}$/;
    if (phoneField.value && !phoneRegex.test(phoneField.value.replace(/\D/g, ''))) {
        isValid = false;
        phoneField.style.borderColor = '#e74c3c';
        errorMessage += 'Phone number must be 10 digits. ';
    } else if (phoneField.value) {
        phoneField.style.borderColor = '#e0e0e0';
    }
    
    // Check for duplicate roll numbers (excluding current student)
    const rollNumber = document.getElementById('editRoll').value;
    if (rollNumber) {
        const existingStudent = studentsData.find(student => 
            student.rollNumber.toLowerCase() === rollNumber.toLowerCase() && student.id !== currentId
        );
        if (existingStudent) {
            isValid = false;
            document.getElementById('editRoll').style.borderColor = '#e74c3c';
            errorMessage += 'A student with this roll number already exists. ';
        }
    }
    
    if (!isValid && errorMessage) {
        alert(errorMessage);
    }
    
    return isValid;
}

function deleteStudent(studentId) {
    if (confirm('Are you sure you want to delete this student record?')) {
        studentsData = studentsData.filter(student => student.id !== studentId);
        saveStudentsToStorage();
        loadStudentsData(); // Refresh the table
    }
}

// Initialize sample data if localStorage is empty
function initializeSampleData() {
    loadStudentsFromStorage(); // Load current data first
    
    if (studentsData.length === 0) {
        // Add some sample data for demonstration
        const sampleStudents = [
            {
                id: '1',
                studentName: 'John Doe',
                rollNumber: 'ECS001',
                department: 'CSE',
                year: '3rd',
                email: 'john.doe@example.com',
                phone: '9876543210',
                address: '123 Main Street, City',
                gender: 'Male',
                mode: 'Regular'
            },
            {
                id: '2',
                studentName: 'Jane Smith',
                rollNumber: 'ECE002',
                department: 'ECE',
                year: '2nd',
                email: 'jane.smith@example.com',
                phone: '9876543211',
                address: '456 Oak Avenue, Town',
                gender: 'Female',
                mode: 'Lateral Entry'
            }
        ];
        
        studentsData = sampleStudents;
        saveStudentsToStorage();
    }
}

// Update student count display
function updateStudentCount() {
    const countElement = document.getElementById('studentCount');
    if (countElement) {
        countElement.textContent = `Total Students: ${studentsData.length}`;
    }
}

// Call initialization function to add sample data if needed
initializeSampleData();