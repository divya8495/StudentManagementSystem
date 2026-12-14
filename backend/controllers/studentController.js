
const Student = require("../models/Student");

// CREATE - Add a new student
const addStudent = async (req, res) => {
    try {
        const { name, age, course, email } = req.body;

        const student = new Student({
            name,
            age,
            course,
            email
        });

        const savedStudent = await student.save();

        res.status(201).json({
            message: "Student added successfully!",
            student: savedStudent
        });

    } catch (error) {
        res.status(400).json({
            message: "Failed to add student",
            error: error.message
        });
    }
};


// READ - Get all students
const getStudents = async (req, res) => {
    try {
        const students = await Student.find().sort({
            createdAt: -1
        });

        res.status(200).json(students);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch students",
            error: error.message
        });
    }
};


// UPDATE - Update student details
const updateStudent = async (req, res) => {
    try {
        const updatedStudent = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedStudent) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student updated successfully!",
            student: updatedStudent
        });

    } catch (error) {
        res.status(400).json({
            message: "Failed to update student",
            error: error.message
        });
    }
};


// DELETE - Delete a student
const deleteStudent = async (req, res) => {
    try {
        const deletedStudent = await Student.findByIdAndDelete(
            req.params.id
        );

        if (!deletedStudent) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student deleted successfully!"
        });

    } catch (error) {
        res.status(400).json({
            message: "Failed to delete student",
            error: error.message
        });
    }
};


// GET - Dashboard statistics
const getDashboardStats = async (req, res) => {
    try {
        const totalStudents = await Student.countDocuments();

        const courses = await Student.distinct("course");

        const recentStudents = await Student.find()
            .sort({ createdAt: -1 })
            .limit(5);

        res.status(200).json({
            totalStudents,
            totalCourses: courses.length,
            recentStudents
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch dashboard statistics",
            error: error.message
        });
    }
};


// MOVE SELECTED STUDENTS TO BATCHES
const moveStudentsToBatch = async (req, res) => {
    try {
        const { studentIds } = req.body;

        if (!Array.isArray(studentIds) || studentIds.length === 0) {
            return res.status(400).json({
                message: "Please select at least one student"
            });
        }

        const result = await Student.updateMany(
            { _id: { $in: studentIds } },
            { $set: { inBatch: true } }
        );

        res.status(200).json({
            message: "Students moved to Batches successfully!",
            studentsMoved: result.modifiedCount
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to move students",
            error: error.message
        });
    }
};


// GET ALL STUDENTS IN BATCHES
// const getBatchStudents = async (req, res) => {
//     try {
//         const students = await Student.find({
//             inBatch: true
//         }).sort({ createdAt: -1 });

//         res.status(200).json(students);

//     } catch (error) {
//         res.status(500).json({
//             message: "Failed to fetch batch students",
//             error: error.message
//         });
//     }
// };



module.exports = {
    addStudent,
    getStudents,
    updateStudent,
    deleteStudent,
    getDashboardStats
};
