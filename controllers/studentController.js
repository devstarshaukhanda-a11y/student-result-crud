const Student = require("../models/Student");

// GET all
exports.getStudents = async (req, res) => {
  const students = await Student.find().sort({ rollNo: 1 });
  res.render("index", { students });
};

// ADD
exports.addStudent = async (req, res) => {
  try {
    const { name, rollNo, english, maths, science, social, computer } = req.body;

    // rollNo validation
    if (!rollNo || isNaN(rollNo)) {
      return res.redirect("/students?error=Invalid Roll Number");
    }

    // duplicate rollNo check
    const existingStudent = await Student.findOne({ rollNo });
    if (existingStudent) {
      return res.redirect("/students?error=Roll number already exists");
    }

    const total =
      +english + +maths + +science + +social + +computer;

    const percentage = total / 5;
    const result = percentage >= 33 ? "PASS" : "FAIL";

    await Student.create({
      name,
      rollNo,
      english,
      maths,
      science,
      social,
      computer,
      total,
      percentage,
      result
    });

    return res.redirect("/students?msg=Student_added_successfully");

  } catch (err) {
    return res.redirect("/students?error=Failed_to_add_student");
  }
};

// DELETE
exports.deleteStudent = async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.redirect("/students");
};

// EDIT PAGE
exports.editStudentPage = async (req, res) => {
  const student = await Student.findById(req.params.id);
  res.render("edit", { student });
};

// UPDATE
// UPDATE
exports.updateStudent = async (req, res) => {
  try {
    const { name, rollNo, english, maths, science, social, computer } = req.body;

    // roll number validation
    if (!rollNo || rollNo <= 0) {
      return res.redirect("/students?error=Roll_number_must_be_positive");
    }

    // marks array
    const marks = [english, maths, science, social, computer];

    // marks limit validation (0–100)
    for (let m of marks) {
      if (m < 0 || m > 100) {
        return res.redirect("/students?error=Marks_must_be_between_0_and_100");
      }
    }

    // total & percentage
    const total =
      Number(english) +
      Number(maths) +
      Number(science) +
      Number(social) +
      Number(computer);

    const percentage = ((total / 500) * 100).toFixed(2);

    // pass / fail logic
    const result = marks.some(m => m < 33) ? "FAIL" : "PASS";

    // update student
    await Student.findByIdAndUpdate(req.params.id, {
      name,
      rollNo,
      english,
      maths,
      science,
      social,
      computer,
      total,
      percentage,
      result
    });

    // ✅ SUCCESS MESSAGE
    return res.redirect("/students?msg=Student_updated_successfully");

  } catch (err) {
    // ❌ ERROR MESSAGE
    return res.redirect("/students?error=Failed_to_update_student");
  }
};

