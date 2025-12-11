//Moving the Data Load into a Module

// Your second step will be to move the loading of the JSON data into a module named init.js. This module folder (already created for you) will be called modules and will reside within the js folder. Within the init.js file, use async / await to load the JSON data and return it back into the buildGrid() function.

// General Considerations

//     Fetching the data from the module will return a Promise object. This should tell you that you’ll need to either use another async / await within the buildGrid() function or you’ll need to use .then() to process the return JSON object.
//     You will no longer be using an array. It will now be an object. So your iterative code within the buildGrid() function will be a bit different. Make sure to remove all references to arrEmployees as this array will no longer be valid.

// CREATE AN ARRAY OF EMPLOYEES FROM THE JSON DATA
async function loadEmployees() {
    let arrEmployees = []
    // FETCH THE JSON DATA
    const response = await fetch('../data/employees.json')
    const data = await response.json()
    for (let employee of data.employees) {
        arrEmployees.push([employee.employeeID, employee.name, employee.extension, employee.email, employee.department])
    }
    return arrEmployees
}
export { loadEmployees }

