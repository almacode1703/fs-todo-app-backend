import express from "express";
import prisma from "../prismaClient";
import { studentSchema } from "../schemas/student.schemas";

const router = express.Router();

// Create
router.post("/", async (req, res) => {
  const result = studentSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      error: result.error,
      message: "Invalid student data",
    });
  }

  const data = result.data;

  const student = await prisma.student.create({
    data: {
      courseName: data.courseName,
      name: data.name,
      age: data.age,
      isEnrolled: data.isEnrolled,
      enrollmentDate: data.enrollmentDate ?? null,
    },
  });
  res.json(student);
});

// Get
router.get("/", async (req, res) => {
  const students = await prisma.student.findMany();
  res.json(students);
});

// Edit
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const result = studentSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      error: result.error,
      message: "Invalid student data",
    });
  }

  const data = result.data;

  const student = await prisma.student.update({
    where: { id },
    data: {
      courseName: data.courseName,
      name: data.name,
      age: data.age,
      isEnrolled: data.isEnrolled,
      enrollmentDate: data.enrollmentDate,
    },
  });
  res.json(student);
});

// Delete
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  const student = await prisma.student.delete({
    where: { id },
  });
  res.json({
    student, 
    message: "Student deleted successfully"
 });
});

router.get("/:id", async (req, res) => {
  const { id } = req.params;
  const student = await prisma.student.findUnique({
    where: { id },
  });
  
  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  } 
  res.json(student);
});

export default router;
