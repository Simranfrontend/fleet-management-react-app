import React from "react";

function FleetCard ({ fleet, updateDriver, toggleAvailability, deleteFleet }) {
    return (
        <div style = {{border : "1px solid black", padding: "10px"}}>
            <p>Reg No: {fleet.reg}</p>
            <p>Category: {fleet.category}</p>
            <p>Driver: {fleet.driver}</p>
            <p>Status: {fleet.available ? "Available" : "Unavailable"}</p>

            <button 
            onClick={() => {
                const name = prompt("Enter new driver name");
                if (name && name.trim())
                {
                    updateDriver(fleet.id, name);
                }
            }}>
                Update Driver

            </button>

            <button onClick></button>
        </div>
    )
}