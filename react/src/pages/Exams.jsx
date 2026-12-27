import { useState } from "react";
import {Button, Table } from "react-bootstrap"; 
import DashboardLayout from "../components/DashboardLayout.jsx";
import PageHeading from "../components/PageHeading.jsx";
import Panel from "../components/Panel.jsx";
import "../css/grades.css";

const exams = [
    {id: "mat1", subject: "Mathematics", professor: "Dr. Arben Hoxha", date: "2027-01-20" },
    {id: "mat2", subject: "Mathematics", professor: "Prof. Arta Kelmendi", date: "2027-01-20" },
    {id: "fiz", subject: "Physics", professor: "Dr. Luan Berisha", date: "2027-01-25" },
    {id: "cp", subject: "Computer Science", professor: "Prof. Elira Berisha", date: "2027-01-15" },
    {id: "en", subject: "English", professor: "Ms. Mira Gashi", date: "2027-01-27" },
];

function Exams() {

    const saved = JSON.parse(localStorage.getItem("exams")) || [];
    const [registered, setRegistered] = useState(saved);

    function handleClick(id) {
        let newList;

        if (registered.includes(id)) {
            newList = registered.filter((item) => item !== id);
        }
        else {
            newList = [...registered, id];
        }

        setRegistered(newList);
        localStorage.setItem("exams", JSON.stringify(newList));
    }
 
    return (
        <DashboardLayout name="grades" title="Exams">
            <PageHeading 
            eyebrow="PLAN YOUR EXAMS"
            title="Exam Registration"
            text="Register for your upcoming exams."
            />

            <Panel className="grades-table-panel" eyebrow="EXAM PERIOD" title="Upcoming exams">
                <Table responsive className="grades-table">
                    <thead>
                        <tr>
                            <th>Subject</th>
                            <th>Professor</th>
                            <th>Date</th>
                            <th>Registration</th>
                        </tr>
                    </thead>
                    <tbody>
                        {exams.map((exam) => (
                            <tr key={exam.id}>
                                <td><strong>{exam.subject}</strong></td>
                                <td>{exam.professor}</td>
                                <td>{exam.date}</td>
                                <td>
                                <Button variant={registered.includes(exam.id) ? "outline" : "primary"} onClick={() => handleClick(exam.id)}>
                                    {registered.includes(exam.id) ? "Cancel registration" : "Register Exam"}
                                    </Button>
                                    </td>
                                    </tr>
                        ))}
                    </tbody>
                </Table>
            </Panel>
        </DashboardLayout>
    );
}

export default Exams;