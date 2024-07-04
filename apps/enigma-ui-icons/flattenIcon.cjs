const fs = require("fs");
const path = require("path");

// Function to recursively get all files in a directory
function getAllFiles(dirPath, arrayOfFiles) {
    const files = fs.readdirSync(dirPath);

    arrayOfFiles = arrayOfFiles || [];

    files.forEach(function (file) {
        if (fs.statSync(dirPath + "/" + file).isDirectory()) {
            arrayOfFiles = getAllFiles(dirPath + "/" + file, arrayOfFiles);
        } else {
            arrayOfFiles.push(path.join(dirPath, "/", file));
        }
    });

    return arrayOfFiles;
}

// Function to move files from subfolders to a destination folder
function moveFilesToSingleFolder(sourceDir, destinationDir) {
    // Get all files in the source directory and its subdirectories
    const allFiles = getAllFiles(sourceDir);

    // Move each file to the destination directory
    allFiles.forEach(function (filePath) {
        const fileName = path.basename(filePath);
        const newFilePath = path.resolve(destinationDir, fileName);
        // Copy the file
        fs.copyFile(filePath, newFilePath, () => {});
    });

    console.log("All files moved successfully!");
}

// Example usage:
const sourceDirectory = "./icons"; // Replace with your source directory path
const destinationDirectory = "./flatIcons"; // Replace with your destination directory path

if (!fs.existsSync(destinationDirectory)) {
    fs.mkdirSync(destinationDirectory);
}
moveFilesToSingleFolder(sourceDirectory, destinationDirectory);
