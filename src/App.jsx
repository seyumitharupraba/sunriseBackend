import { useEffect, useState } from "react";
import "./App.css";

const API = "http://localhost:8080/api";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [mode, setMode] = useState("login");

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const [activePage, setActivePage] = useState("Dashboard");

  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);

  // =========================
  // PATIENT FORM
  // =========================

  const [showPatientForm, setShowPatientForm] = useState(false);
  const [editingPatientId, setEditingPatientId] = useState(null);

  const [patientForm, setPatientForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: ""
  });

  // =========================
  // LOGIN
  // =========================

  const login = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const response = await fetch(`${API}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          username,
          password
        })
      });

      const result = await response.text();

      if (response.ok) {
        setLoggedIn(true);
        setActivePage("Dashboard");
        setMessage("");
      } else {
        setMessage(result || "Invalid username or password");
      }
    } catch (error) {
      setMessage("Cannot connect to backend.");
    }
  };

  // =========================
  // REGISTER
  // =========================

  const register = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const response = await fetch(`${API}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          username,
          password
        })
      });

      const result = await response.text();

      if (response.ok) {
        setMessage("Registration successful! Please login.");
        setMode("login");
        setPassword("");
      } else {
        setMessage(result || "Registration failed");
      }
    } catch (error) {
      setMessage("Cannot connect to backend.");
    }
  };

  // =========================
  // LOAD DATA AFTER LOGIN
  // =========================

  useEffect(() => {
    if (!loggedIn) return;

    loadPatients();
    loadDoctors();
    loadAppointments();
  }, [loggedIn]);

  // =========================
  // LOAD PATIENTS
  // =========================

  const loadPatients = async () => {
    try {
      const response = await fetch(`${API}/patients`);

      if (!response.ok) {
        throw new Error("Patients loading failed");
      }

      const data = await response.json();
      setPatients(data);
    } catch (error) {
      console.error("Patients error:", error);
      setPatients([]);
    }
  };

  // =========================
  // LOAD DOCTORS
  // =========================

  const loadDoctors = async () => {
    try {
      const response = await fetch(`${API}/doctors`);

      if (!response.ok) {
        throw new Error("Doctors loading failed");
      }

      const data = await response.json();
      setDoctors(data);
    } catch (error) {
      console.error("Doctors error:", error);
      setDoctors([]);
    }
  };

  // =========================
  // LOAD APPOINTMENTS
  // =========================

  const loadAppointments = async () => {
    try {
      const response = await fetch(`${API}/appointments`);

      if (!response.ok) {
        throw new Error("Appointments loading failed");
      }

      const data = await response.json();
      setAppointments(data);
    } catch (error) {
      console.error("Appointments error:", error);
      setAppointments([]);
    }
  };

  // =========================
  // PATIENT FORM CHANGE
  // =========================

  const handlePatientChange = (e) => {
    const { name, value } = e.target;

    setPatientForm({
      ...patientForm,
      [name]: value
    });
  };

  // =========================
  // ADD PATIENT
  // =========================

  const openAddPatient = () => {
    setEditingPatientId(null);

    setPatientForm({
      name: "",
      email: "",
      phone: "",
      address: ""
    });

    setShowPatientForm(true);
  };

  // =========================
  // EDIT PATIENT
  // =========================

  const openEditPatient = (patient) => {
    setEditingPatientId(patient.id);

    setPatientForm({
      name: patient.name || "",
      email: patient.email || "",
      phone: patient.phone || "",
      address: patient.address || ""
    });

    setShowPatientForm(true);
  };

  // =========================
  // SAVE PATIENT
  // =========================

  const savePatient = async (e) => {
    e.preventDefault();

    try {
      let response;

      if (editingPatientId) {
        response = await fetch(
          `${API}/patients/${editingPatientId}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify(patientForm)
          }
        );
      } else {
        response = await fetch(`${API}/patients`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(patientForm)
        });
      }

      if (response.ok) {
        await loadPatients();

        setShowPatientForm(false);
        setEditingPatientId(null);

        setPatientForm({
          name: "",
          email: "",
          phone: "",
          address: ""
        });

        alert(
          editingPatientId
            ? "Patient updated successfully!"
            : "Patient added successfully!"
        );
      } else {
        alert("Failed to save patient.");
      }
    } catch (error) {
      console.error(error);
      alert("Cannot connect to backend.");
    }
  };

  // =========================
  // DELETE PATIENT
  // =========================

  const deletePatient = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this patient?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API}/patients/${id}`, {
        method: "DELETE"
      });

      if (response.ok) {
        await loadPatients();
        alert("Patient deleted successfully!");
      } else {
        alert("Failed to delete patient.");
      }
    } catch (error) {
      console.error(error);
      alert("Cannot connect to backend.");
    }
  };

  // =========================
  // LOGIN PAGE
  // =========================

  if (!loggedIn) {
    return (
      <div className="login-page">

        <div className="login-card">

          <h1>🦷 Sunrise Dental Clinic</h1>

          <p>Dental Clinic Management System</p>

          <div className="login-tabs">

            <button
              className={mode === "login" ? "selected" : ""}
              onClick={() => {
                setMode("login");
                setMessage("");
              }}
            >
              Login
            </button>

            <button
              className={mode === "register" ? "selected" : ""}
              onClick={() => {
                setMode("register");
                setMessage("");
              }}
            >
              Register
            </button>

          </div>

          <form
            onSubmit={
              mode === "login"
                ? login
                : register
            }
          >

            <label>Username</label>

            <input
              type="text"
              value={username}
              onChange={(e) =>
                setUsername(e.target.value)
              }
              placeholder="Enter username"
              required
            />

            <label>Password</label>

            <input
              type="password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              placeholder="Enter password"
              required
            />

            <button
              className="main-button"
              type="submit"
            >
              {mode === "login"
                ? "Login"
                : "Register"}
            </button>

          </form>

          {message && (
            <div className="message">
              {message}
            </div>
          )}

        </div>

      </div>
    );
  }

  // =========================
  // DASHBOARD
  // =========================

  return (
    <div className="app">

      <header>

        <h1>🦷 Sunrise Dental Clinic</h1>

        <nav>

          <button
            onClick={() =>
              setActivePage("Dashboard")
            }
          >
            🏠 Dashboard
          </button>

          <button
            onClick={() =>
              setActivePage("Patients")
            }
          >
            👥 Patients
          </button>

          <button
            onClick={() =>
              setActivePage("Doctors")
            }
          >
            👨‍⚕️ Doctors
          </button>

          <button
            onClick={() =>
              setActivePage("Appointments")
            }
          >
            📅 Appointments
          </button>

          <button
            onClick={() => {
              setLoggedIn(false);
              setUsername("");
              setPassword("");
            }}
          >
            Logout
          </button>

        </nav>

      </header>

      <main>

        {/* =========================
            DASHBOARD
        ========================= */}

        {activePage === "Dashboard" && (
          <>

            <h2>Dashboard</h2>

            <p>
              Welcome to Sunrise Dental Clinic
              Management System
            </p>

            <div className="cards">

              <div className="card">

                <h3>Patients</h3>

                <strong>
                  {patients.length}
                </strong>

              </div>

              <div className="card">

                <h3>Doctors</h3>

                <strong>
                  {doctors.length}
                </strong>

              </div>

              <div className="card">

                <h3>Appointments</h3>

                <strong>
                  {appointments.length}
                </strong>

              </div>

            </div>

          </>
        )}

        {/* =========================
            PATIENTS
        ========================= */}

        {activePage === "Patients" && (
          <>

            <div className="page-header">

              <h2>Patients</h2>

              <button
                className="main-button"
                onClick={openAddPatient}
              >
                + Add Patient
              </button>

            </div>

            {showPatientForm && (
              <div className="card">

                <h3>
                  {editingPatientId
                    ? "Edit Patient"
                    : "Add New Patient"}
                </h3>

                <form onSubmit={savePatient}>

                  <label>Name</label>

                  <input
                    type="text"
                    name="name"
                    value={patientForm.name}
                    onChange={handlePatientChange}
                    required
                  />

                  <label>Email</label>

                  <input
                    type="email"
                    name="email"
                    value={patientForm.email}
                    onChange={handlePatientChange}
                    required
                  />

                  <label>Phone</label>

                  <input
                    type="text"
                    name="phone"
                    value={patientForm.phone}
                    onChange={handlePatientChange}
                    required
                  />

                  <label>Address</label>

                  <input
                    type="text"
                    name="address"
                    value={patientForm.address}
                    onChange={handlePatientChange}
                    required
                  />

                  <br />

                  <button
                    type="submit"
                    className="main-button"
                  >
                    {editingPatientId
                      ? "Update Patient"
                      : "Save Patient"}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setShowPatientForm(false);
                      setEditingPatientId(null);
                    }}
                    style={{
                      marginLeft: "10px"
                    }}
                  >
                    Cancel
                  </button>

                </form>

              </div>
            )}

            <br />

            {patients.length === 0 ? (
              <p>No patients found.</p>
            ) : (

              patients.map((patient) => (

                <div
                  className="list-item"
                  key={patient.id}
                >

                  <strong>
                    {patient.name}
                  </strong>

                  <br />

                  Email: {patient.email}

                  <br />

                  Phone: {patient.phone}

                  <br />

                  Address: {patient.address}

                  <br />
                  <br />

                  <button
                    onClick={() =>
                      openEditPatient(patient)
                    }
                  >
                    ✏️ Edit
                  </button>

                  <button
                    onClick={() =>
                      deletePatient(patient.id)
                    }
                    style={{
                      marginLeft: "10px"
                    }}
                  >
                    🗑️ Delete
                  </button>

                </div>

              ))

            )}

          </>
        )}

        {/* =========================
            DOCTORS
        ========================= */}

        {activePage === "Doctors" && (
          <>

            <h2>Doctors</h2>

            {doctors.length === 0 ? (
              <p>No doctors found.</p>
            ) : (

              doctors.map((doctor) => (

                <div
                  className="list-item"
                  key={doctor.id}
                >

                  <strong>
                    Dr. {doctor.name}
                  </strong>

                  <br />

                  Specialization:
                  {" "}
                  {doctor.specialization}

                </div>

              ))

            )}

          </>
        )}

        {/* =========================
            APPOINTMENTS
        ========================= */}

        {activePage === "Appointments" && (
          <>

            <h2>Appointments</h2>

            {appointments.length === 0 ? (
              <p>No appointments found.</p>
            ) : (

              appointments.map(
                (appointment) => (

                  <div
                    className="list-item"
                    key={appointment.id}
                  >

                    <strong>
                      Appointment #{appointment.id}
                    </strong>

                    <br />

                    Date:
                    {" "}
                    {appointment.date}

                    <br />

                    Time:
                    {" "}
                    {appointment.time}

                    <br />

                    Reason:
                    {" "}
                    {appointment.reason}

                    <br />

                    Status:
                    {" "}
                    {appointment.status}

                  </div>

                )
              )

            )}

          </>
        )}

      </main>

    </div>
  );
}

export default App;