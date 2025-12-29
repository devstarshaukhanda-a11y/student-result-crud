const express = require("express");
const router = express.Router();
const {
  getStudents,
  addStudent,
  deleteStudent,
  editStudentPage,
  updateStudent
} = require("../controllers/studentController");

// show all students
router.get("/", getStudents);

// add
router.post("/add", addStudent);

// edit page
router.get("/edit/:id", editStudentPage);

// update
router.post("/update/:id", updateStudent);

// delete
router.get("/delete/:id", deleteStudent);


module.exports = router;
