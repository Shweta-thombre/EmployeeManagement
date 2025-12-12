import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import EmployeeList from "./componet/EmployeeList";

function App() {

  return (
    <>
    <div>
      <h2 className="text-center mt-3">Employee Management System</h2>
    </div>
      
    <EmployeeList/>
    </>
  )
}

export default App
