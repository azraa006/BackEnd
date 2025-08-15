
const express= require ("express")
const { PrismaClient } =require("@prisma/client");

const app = express();
app.use(express.json());

const prisma = new PrismaClient();

// Health check
app.get("/", (req, res) => {
    res.send("API Working");
});

// API 1: GET /students
app.get("/students", async (req, res) => {
    try {
        const students = await prisma.student.findMany();
        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch students" });
    }
});

// API 2: GET /students/:rollno
app.get("/students/:rollno", async (req, res) => {
    try {
        const { rollno } = req.params;
        const student = await prisma.student.findUnique({
            where: { roll_no: rollno },
        });
        if (!student) {
            return res.status(404).json({ error: "Student not found" });
        }
        res.status(200).json(student);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch student" });
    }
});

// API 3: POST /students
app.post("/students", async (req, res) => {
    try {
        const { roll_no, name, std, dob, gender } = req.body;
        const created = await prisma.student.create({
            data: { roll_no, name, std, dob, gender },
        });
        res.status(201).json(created);
    } catch (error) {
        res.status(400).json({ error: "Failed to create student" });
    }
});

// API 4: PUT /students/:rollno
app.put("/students/:rollno", async (req, res) => {
    try {
        const { rollno } = req.params;
        const { name, std, dob, gender } = req.body;
        const updated = await prisma.student.update({
            where: { roll_no: rollno },
            data: { name, std, dob, gender },
        });
        res.status(200).json(updated);
    } catch (error) {
        if (error.code === "P2025") {
            return res.status(404).json({ error: "Student not found" });
        }
        res.status(400).json({ error: "Failed to update student" });
    }
});

// API 5: DELETE /students/:rollno
app.delete("/students/:rollno", async (req, res) => {
    try {
        const { rollno } = req.params;
        await prisma.student.delete({ where: { roll_no: rollno } });
        res.status(204).send();
    } catch (error) {
        if (error.code === "P2025") {
            return res.status(404).json({ error: "Student not found" });
        }
        res.status(400).json({ error: "Failed to delete student" });
    }
});

app.listen(3001, () => {
    console.log("Server running on http://localhost:3001");
});