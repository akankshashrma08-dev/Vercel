
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useStudentStore } from "./useStudentStore";

export default function StudentApp() {

    const navigate = useNavigate();

    const { students, getRecords, deleteRecord } = useStudentStore();

    useEffect(() => {
        getRecords();
    }, [getRecords]);

    function logout() {
        navigate("/logout");
    }

    function addRecord() {
        navigate("/add");
    }

    function updateRecord(id) {
        navigate(`/update/${id}`);
    }

    return (
        <div className="hf bg20">

            <nav className="bh50 fxc jsb p3">
                <div>LOGO</div>
                <button onClick={logout}>Logout</button>
            </nav>

            <div className="p2" style={{ width: "600px" }}>

                <div className="mt2 p2 bg70" style={{ width: "650px" }}>

                    <div className="fxc jsb">
                        <h3>Students Examination Results</h3>

                        <button
                            onClick={addRecord}
                            className="bg50 mb1"
                        >
                            Add Record
                        </button>
                    </div>

                    {students.length === 0 ? (

                        <p>No students found.</p>

                    ) : (

                        <>

                            <div
                                className="fx p1 b1 br2 bg72"
                                style={{
                                    textAlign: "left",
                                    color: "Skyblue"
                                }}
                            >
                                <span>Section</span>
                                <span>ID</span>
                                <span className="sp15">Name</span>
                                <span>Marks</span>
                                <span>Action</span>
                            </div>

                            {students.map((student) => (

                                <div
                                    key={student.id}
                                    className="fx p1 bg71 mt1"
                                    style={{
                                        textAlign: "center",
                                        alignItems: "center",
                                    }}
                                >

                                    <span>{student.section}</span>

                                    <span>{student.roll_number}</span>

                                    <span className="sp15">
                                        {student.name}
                                    </span>

                                    <span>{student.marks}</span>

                                    <span>

                                        <button
                                            onClick={() => updateRecord(student.id)}
                                            className="bg50 btn1"
                                        >
                                            Edit
                                        </button>

                                        <button
                                            onClick={() => deleteRecord(student.id)}
                                            className="bg31 btn1 ml2"
                                        >
                                            Delete
                                        </button>

                                    </span>

                                </div>

                            ))}

                        </>

                    )}

                </div>

            </div>

        </div>
    );
}
