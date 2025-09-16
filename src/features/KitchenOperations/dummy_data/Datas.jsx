import avatar74 from "../../../assets/Ellipse75.png";
import avatar75 from "../../../assets/Ellipse76.png";
import avatar76 from "../../../assets/Ellipse77.png";
import avatar77 from "../../../assets/Ellipse74.png";


export const initialHygiene = [
    { id: 1, label: "Clean Main Surface", checked: true },
    { id: 2, label: "Clean Secondary Surface", checked: false },
    { id: 3, label: "Fresh Food Batch", checked: false },
    { id: 4, label: "Clean Kitchen Corner", checked: false },
];

export const initialInventory = [
    { id: 1, label: "Verify Pantry Items", checked: true },
    { id: 2, label: "Check Consumables", checked: true },
    { id: 3, label: "Check Dish Supplies", checked: false },
    { id: 4, label: "Operations Review", checked: false },
];


export const staffList = [
    { id: 1, name: "Manas", role: "Kitchen Lead", image: avatar74, status: "Present" },
    { id: 2, name: "Akhil", role: "Helper", image: avatar75, status: "Absent" },
    { id: 3, name: "Rajeev", role: "Helper", image: avatar76, status: "Present" },
    { id: 4, name: "Priya", role: "Dishwasher", image: avatar77, status: "Present" },
];

export const initialIssues = [
    { id: "issue01", category: "Surface", details: "Unclean counter", timestamp: "09/15/25, 03:21 PM", status: "Resolved" },
    { id: "issue02", category: "Sink", details: "Leaking pipe", timestamp: "09/15/25, 02:44 PM", status: "Open" },
];

