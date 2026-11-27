let studentsList = [];

class Student {
    #grades;
    #attendance;

    constructor(name, grade1, grade2, grade3, attendance) {
        this.name = name;
        this.grades = [grade1, grade2, grade3];
        this.attendance = attendance;
    }

    set grades(values) {
        if (!values || values.length !== 3) {
            throw new Error("يجب إدخال درجات المواد الثلاث");
        }

        if (values.some(value => value === "" || value < 0 || value > 100)) {
            throw new Error("الدرجات يجب أن تكون بين 0 و 100");
        }

        this.#grades = values.map(Number);
    }

    get grades() {
        return this.#grades;
    }

    set attendance(value) {
        if (value === "" || value < 0 || value > 100) {
            throw new Error("نسبة الحضور يجب أن تكون بين 0 و 100");
        }

        this.#attendance = Number(value);
    }

    get attendance() {
        return this.#attendance;
    }

    getAverage() {
        return this.#grades.reduce((sum, grade) => sum + grade, 0) / 3;
    }

    getGrade() {
        let average = this.getAverage();

        if (average >= 90) return "A";
        else if (average >= 80) return "B";
        else if (average >= 70) return "C";
        else if (average >= 60) return "D";
        else if (average >= 50) return "E";
        else return "F";
    }

    getResult() {
        return this.getAverage() >= 50 && this.#attendance >= 75
            ? "ناجح"
            : "راسب";
    }
}

// عناصر الصفحة
const studentName = document.getElementById("studentName");
const grade1 = document.getElementById("grade1");
const grade2 = document.getElementById("grade2");
const grade3 = document.getElementById("grade3");
const attendance = document.getElementById("attendance");

const addStudent = document.getElementById("addStudent");
const mercyBtn = document.getElementById("mercyBtn");

const errorBox = document.getElementById("errorBox");
const studentsBox = document.getElementById("studentsList");
const reportBox = document.getElementById("reportBox");

// إضافة طالب
addStudent.onclick = function () {
    try {
        errorBox.textContent = "";

        if (studentName.value.trim() === "") {
            throw new Error("من فضلك أدخل اسم الطالب");
        }

        const student = new Student(
            studentName.value.trim(),
            grade1.value,
            grade2.value,
            grade3.value,
            attendance.value
        );

        studentsList.push(student);

        studentsBox.innerHTML += `
            <p>
                اسم الطالب: ${student.name}
                - المتوسط: ${student.getAverage().toFixed(2)}
                - التقدير: ${student.getGrade()}
                - النتيجة: ${student.getResult()}
            </p>
        `;

        studentName.value = "";
        grade1.value = "";
        grade2.value = "";
        grade3.value = "";
        attendance.value = "";

    } catch (error) {
        errorBox.textContent = error.message;
    }
};

// لجنة الرأفة
mercyBtn.onclick = function () {
    const strugglingStudents = studentsList.filter(student => {
        return student.getAverage() >= 40 &&
               student.getAverage() <= 49;
    });

    const updatedStudents = strugglingStudents.map(student => {
        return {
            name: student.name,
            newAverage: Math.min(student.getAverage() + 5, 100)
        };
    });

    if (updatedStudents.length === 0) {
        reportBox.innerHTML = "لا يوجد طلاب متعثرون في الوقت الحالي";
        return;
    }

    const total = updatedStudents.reduce((sum, student) => {
        return sum + student.newAverage;
    }, 0);

    const generalAverage = total / updatedStudents.length;

    reportBox.innerHTML = `
        <h4>عدد الطلاب المتعثرين: ${updatedStudents.length}</h4>

        <h5>أسماء الطلاب:</h5>

        ${updatedStudents.map(student =>
            `<p>${student.name} - المتوسط بعد الرأفة: ${student.newAverage.toFixed(2)}</p>`
        ).join("")}

        <h5>المتوسط العام بعد الرأفة: ${generalAverage.toFixed(2)}</h5>
    `;
};