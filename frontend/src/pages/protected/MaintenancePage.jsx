import { useState, useEffect } from "react";

const rooms_DUMMY = [
  {id:1, name:"Computer Lab 1", roomcode:"CL1"},
  {id:2, name:"Computer Lab 2", roomcode:"CL2"},
  {id:3, name:"Computer Lab 3", roomcode:"CL3"},
  {id:4, name:"Computer Lab 4", roomcode:"CL4"},
  {id:5, name:"Mac Lab", roomcode:"MAC"},
]

const computers_dummy = [
  { id: 1, name: "CC1", room: 5 },
  { id: 2, name: "CC2", room: 3 },
  { id: 3, name: "CC3", room: 1 },
  { id: 4, name: "CC4", room: 4 },
  { id: 5, name: "CC5", room: 2 },
  { id: 6, name: "CC6", room: 5 },
  { id: 7, name: "CC7", room: 2 },
  { id: 8, name: "CC8", room: 1 },
  { id: 9, name: "CC9", room: 3 },
  { id: 10, name: "CC10", room: 4 },
  { id: 11, name: "CC11", room: 1 },
  { id: 12, name: "CC12", room: 5 },
  { id: 13, name: "CC13", room: 3 },
  { id: 14, name: "CC14", room: 2 },
  { id: 15, name: "CC15", room: 4 },
  { id: 16, name: "CC16", room: 3 },
  { id: 17, name: "CC17", room: 1 },
  { id: 18, name: "CC18", room: 5 },
  { id: 19, name: "CC19", room: 4 },
  { id: 20, name: "CC20", room: 2 },
  { id: 21, name: "CC21", room: 5 },
  { id: 22, name: "CC22", room: 1 },
];

// DUMMY DATA
// { //DATA STRUCTURE
//   id: 1, 
//   computer: "CC1", 
//   assignedTo: "Jebby", // <- should actually point to the actual database id of the user
//   type: "Parts replacement", // maybe a tagging system would be better here
//   remarks: "", // specifics of the repair, leave empty for none
//   status: "Under repair", // done | for pickup | under repair | in service center | waiting for technician
//    //
//   // tl note: sqlite doesn't have a proper date type
//   //     so store these as ISO strings instead and have them NULL when events haven't occurred yet
//    //
//   assignedTime: "2026-11-20T09:00:00Z", //there should always be an assignedTime
//   pickupTime: null, 
//   completedTime: null
// }
const records_DUMMY = [
  { id: 1, computer: 1, assignedTo: "Jebby", type: "Parts replacement", remarks: "", status: "Under repair", assignedTime: "2026-11-20T09:00:00Z", pickupTime: "2026-11-25T15:30:00Z", completedTime: null },
  { id: 2, computer: 2, assignedTo: "Maya", type: "Screen replacement", remarks: "Cracked display", status: "For pickup", assignedTime: "2026-11-18T10:15:00Z", pickupTime: "2026-11-25T16:00:00Z", completedTime: null },
  { id: 3, computer: 3, assignedTo: "Liam", type: "Battery replacement", remarks: "Battery drains quickly", status: "In service center", assignedTime: "2026-11-21T08:45:00Z", pickupTime: "2026-11-28T13:00:00Z", completedTime: null },
  { id: 4, computer: 4, assignedTo: "Ava", type: "Software troubleshooting", remarks: "Unable to install updates", status: "Waiting for technician", assignedTime: "2026-11-26T09:30:00Z", pickupTime: null, completedTime: null },
  { id: 5, computer: 5, assignedTo: "Noah", type: "Keyboard repair", remarks: "Several keys are unresponsive", status: "Under repair", assignedTime: "2026-11-22T11:00:00Z", pickupTime: "2026-11-29T15:00:00Z", completedTime: null },
  { id: 6, computer: 6, assignedTo: "Isla", type: "Parts replacement", remarks: "Replace power adapter", status: "Done", assignedTime: "2026-11-15T08:30:00Z", pickupTime: "2026-11-20T16:30:00Z", completedTime: "2026-11-19T12:45:00Z" },
  { id: 7, computer: 7, assignedTo: "Ethan", type: "Operating system repair", remarks: "System fails to boot", status: "In service center", assignedTime: "2026-11-23T10:00:00Z", pickupTime: "2026-11-30T14:00:00Z", completedTime: null },
  { id: 8, computer: 8, assignedTo: "Zara", type: "Data recovery", remarks: "Recover files from failed drive", status: "Waiting for technician", assignedTime: "2026-11-27T09:15:00Z", pickupTime: null, completedTime: null },
  { id: 9, computer: 9, assignedTo: "Leo", type: "Fan cleaning", remarks: "", status: "For pickup", assignedTime: "2026-11-19T08:00:00Z", pickupTime: "2026-11-24T16:15:00Z", completedTime: null },
  { id: 10, computer: 10, assignedTo: "Amira", type: "Network troubleshooting", remarks: "Cannot connect to Wi-Fi", status: "Under repair", assignedTime: "2026-11-24T10:45:00Z", pickupTime: "2026-12-01T15:00:00Z", completedTime: null },
  { id: 11, computer: 11, assignedTo: "Kai", type: "Parts replacement", remarks: "Replace damaged charging port", status: "In service center", assignedTime: "2026-11-25T08:30:00Z", pickupTime: "2026-12-02T16:00:00Z", completedTime: null },
  { id: 12, computer: 12, assignedTo: "Sofia", type: "Software troubleshooting", remarks: "Device running slowly", status: "Done", assignedTime: "2026-11-16T09:00:00Z", pickupTime: "2026-11-21T15:45:00Z", completedTime: "2026-11-20T13:00:00Z" },
  { id: 13, computer: 13, assignedTo: "Owen", type: "Keyboard repair", remarks: "", status: "Waiting for technician", assignedTime: "2026-11-28T11:15:00Z", pickupTime: null, completedTime: null },
  { id: 14, computer: 14, assignedTo: "Nina", type: "Screen replacement", remarks: "Display flickers intermittently", status: "Under repair", assignedTime: "2026-11-29T09:30:00Z", pickupTime: "2026-12-03T15:00:00Z", completedTime: null },
  { id: 15, computer: 15, assignedTo: "Arjun", type: "Battery replacement", remarks: "", status: "For pickup", assignedTime: "2026-11-17T10:00:00Z", pickupTime: "2026-11-23T16:00:00Z", completedTime: null },
  { id: 16, computer: 16, assignedTo: "Mila", type: "Data recovery", remarks: "Files missing after system crash", status: "In service center", assignedTime: "2026-11-30T08:45:00Z", pickupTime: "2026-12-04T14:30:00Z", completedTime: null },
  { id: 17, computer: 17, assignedTo: "Ezra", type: "Parts replacement", remarks: "Replace damaged hinge", status: "Done", assignedTime: "2026-11-14T09:15:00Z", pickupTime: "2026-11-19T16:30:00Z", completedTime: "2026-11-18T13:30:00Z" },
  { id: 18, computer: 18, assignedTo: "Layla", type: "Operating system repair", remarks: "Frequent system errors", status: "Waiting for technician", assignedTime: "2026-12-01T10:30:00Z", pickupTime: null, completedTime: null },
  { id: 19, computer: 19, assignedTo: "Theo", type: "Network troubleshooting", remarks: "", status: "Under repair", assignedTime: "2026-11-26T08:15:00Z", pickupTime: "2026-12-03T16:00:00Z", completedTime: null },
  { id: 20, computer: 20, assignedTo: "Ivy", type: "Fan cleaning", remarks: "Fan is unusually loud", status: "For pickup", assignedTime: "2026-11-13T09:45:00Z", pickupTime: "2026-11-18T15:15:00Z", completedTime: null },
  { id: 21, computer: 21, assignedTo: "Mateo", type: "Parts replacement", remarks: "Replace faulty memory module", status: "In service center", assignedTime: "2026-12-02T08:30:00Z", pickupTime: null, completedTime: null },
  { id: 22, computer: 8, assignedTo: "Ravi", type: "Screen replacement", remarks: "Screen has dead pixels", status: "Under repair", assignedTime: "2026-12-03T09:00:00Z", pickupTime: "2026-12-10T15:00:00Z", completedTime: null },
  { id: 23, computer: 14, assignedTo: "Elena", type: "Battery replacement", remarks: "Battery does not hold charge", status: "Waiting for technician", assignedTime: "2026-12-04T10:30:00Z", pickupTime: null, completedTime: null },
  { id: 24, computer: 2, assignedTo: "Marcus", type: "Network troubleshooting", remarks: "Intermittent connection", status: "In service center", assignedTime: "2026-12-05T08:45:00Z", pickupTime: "2026-12-12T14:00:00Z", completedTime: null },
  { id: 25, computer: 19, assignedTo: "Priya", type: "Keyboard repair", remarks: "Spacebar is unresponsive", status: "Under repair", assignedTime: "2026-12-06T11:15:00Z", pickupTime: "2026-12-13T16:00:00Z", completedTime: null },
  { id: 26, computer: 11, assignedTo: "Jonah", type: "Software troubleshooting", remarks: "Applications crash on launch", status: "For pickup", assignedTime: "2026-12-07T09:30:00Z", pickupTime: "2026-12-11T15:30:00Z", completedTime: null },
  { id: 27, computer: 5, assignedTo: "Freya", type: "Fan cleaning", remarks: "Fan makes a rattling noise", status: "Waiting for technician", assignedTime: "2026-12-08T08:00:00Z", pickupTime: null, completedTime: null },
  { id: 28, computer: 21, assignedTo: "Caleb", type: "Operating system repair", remarks: "System freezes during startup", status: "In service center", assignedTime: "2026-12-09T10:00:00Z", pickupTime: "2026-12-16T14:30:00Z", completedTime: null },
  { id: 29, computer: 3, assignedTo: "Anya", type: "Parts replacement", remarks: "Replace damaged power adapter", status: "Under repair", assignedTime: "2026-12-10T09:15:00Z", pickupTime: "2026-12-17T15:00:00Z", completedTime: null },
  { id: 30, computer: 17, assignedTo: "Dante", type: "Data recovery", remarks: "Recover files from an unreadable drive", status: "Waiting for technician", assignedTime: "2026-12-11T11:00:00Z", pickupTime: null, completedTime: null }
];

//fake joins for the fake tables, EVERYTHING'S FAKE!
function joinDummy(){
  const rooms = rooms_DUMMY;
  const computers = computers_dummy;
  const records = records_DUMMY;

  const joined1 = computers.map(computer => ({
    ...computer,
    room: rooms.find(room => room.id === computer.room)
  }));


  const joined2 = records.map( record =>({
    ...record,
    computer: joined1.find((computer) => computer.id === record.computer)
  }))

  return joined2
}
function fakePagination(items, { limit, offset = 0 }) {
  return items.slice(offset, offset + limit);
}

//should these be pre-configured, or a user customizable list too? can't decide yet
const repairTypes = [
  "Waiting for technician",
  "Under repair",
  "Done",
  //"In service center",
]
// const searchTypes = [
//   "By PC",
//   "By assignee",
//   "By assigned date",
//   "By pickup date",
//   "By completed date",
// ]
// function searchSelector(
//   value, //any string or Number
//   onChange, //Function
//   searchTypes //Array
// ){
//   return(
//     <select 
//       className="border-2 gap-2 p-1 cursor-pointer" 
//       value={value} 
//       onChange={onChange}
//     >
//       <option className="font-bold" value=""> Show all </option>
//       {searchTypes.map((searchType,index)=>(
//         <option key={index} value={searchType}>{searchType}</option>
//       ))}
//     </select>
//   )
// }
const REFRESH_INTERVAL = 5000;
const RECORD_COUNT_LIMIT = 20;

function MaintenancePage() {
  const [records, setRecords] = useState([]);
  const [rooms, setRooms] = useState([]);

  const [refreshing, setRefreshing] = useState(false);
  useEffect(() => {
    let offset = 0;
    const items = joinDummy();//this function will now run every re-render. -- production READY!💀💀💀

    const updateItems = () => {
      setRecords(fakePagination(items, {
        limit: RECORD_COUNT_LIMIT,
        offset
      }));
      setRooms(rooms_DUMMY);
      
      console.log("Updated the list")

    };

    updateItems(); // Show the first page immediately
    const intervalId = setInterval(updateItems, REFRESH_INTERVAL);
    return () => clearInterval(intervalId);
  }, []);

  const [searchString, setSearchString] = useState('')
  const [status, setRepairStatus] = useState('')
  const [hideDone,setHideDone] = useState(false)
  const [roomFilter, setRoomFilter] = useState(0)
  const [sortDirection, setSortDirection] = useState(true) //true means descending

  //prints the selected status type to console
  function setStatusFilterDebug(a){setRepairStatus(a); console.log(`[${typeof a}]: ${a}`)}
  function setRoomFilterDebug(a){setRoomFilter(a); console.log(`[${typeof a}]: ${a}`)}

  const maintenanceList = records
    .filter(record => {
      const matchesSearch = 
        record.computer.name.toLowerCase().includes(searchString.toLowerCase()) ||
        record.type.toLowerCase().includes(searchString.toLowerCase())

      const matchesStatus = 
        status === "" || 
        record.status.toLowerCase() === status.toLowerCase()
      
      const matchesRoom =
        roomFilter === 0 ||
        record.computer.room.id === roomFilter // the match here would be changed to room.roomcode (or id) in proper prod

      const matchesHideDone =
        !hideDone || record.status.toLowerCase() !== "done"

      return matchesSearch && matchesStatus && matchesRoom && matchesHideDone
    })
    .sort((a, b) =>
      (new Date(a.assignedTime) - new Date(b.assignedTime)) *
      (sortDirection ? -1 : 1)
    )

  return(
    <div className="px-3 py-2 flex-col h-full overflow-hidden">
      <h1 className="text-3xl mb-3">Maintenance History</h1>
      {/* SEARCH ROW  */}
      <div className="mb-1 ">
        <button className="p-1 border-2 cursor-pointer hover:bg-green-100">Clear</button>
        <input 
          className="lg:w-full p-1 border-2 border-l-0" 
          onChange={(e) => setSearchString(e.target.value)} 
          value={searchString} 
          type="text" 
          placeholder="Search for computers or repair type"
        />
      </div>
      {/* repair status filters */}
      <div className="mb-1 gap-1">
        <button 
          className={`py-1 px-2 cursor-pointer border-2 ${hideDone && "bg-blue-200 font-medium"}`}
          onClick={()=> setHideDone(!hideDone)}
        >
          Hide Done
        </button>
        {/* repair status */}
        <div className="border-2 border-r-0">
          <button 
            className={`border-r-2 py-1 px-2 cursor-pointer ${status === "" && "bg-green-200 font-medium"}`}
            onClick={()=> setStatusFilterDebug("")}
          >
            Show all
          </button>
          {repairTypes.map((type,index) => (
          <button 
            key={index} 
            className={`border-r-2 py-1 px-2 cursor-pointer ${status === type && "bg-green-100 font-medium"}`}
            onClick={() => setStatusFilterDebug(type)}
          >
            {type}
          </button>
        ))}
        </div>
        <div className="grow"></div>
        <p className=" pr-2 text-sm self-center select-none">
          {`Showing ${records.length <= 0 ? "no" : records.length} ${records.length === 1 ? "entry" : "entries"}. Sorted by assigned time`}
        </p>
        {/* list order */}
        <div className="self-end border-2">
          <button 
            className={`py-1 px-2 cursor-pointer ${sortDirection && "bg-blue-200 font-medium"}`}
            onClick={()=> setSortDirection(!sortDirection)}
          >
            DESC
          </button>
          <button 
            className={`py-1 px-2 cursor-pointer border-l-2 ${!sortDirection && "bg-blue-200 font-medium"}`}
            onClick={()=> setSortDirection(!sortDirection)}
          >
            ASC
          </button>
        </div>
      </div>
      <div className="border-2 h-full w-full overflow-hidden">
        {/* room filters */}
        <div className="flex-col p-2 min-w-1/8 max-w-1/5 border-r-2 h-full gap-1">
          <div 
            className={`border-2 cursor-pointer flex-col p-2 ${roomFilter === 0 && "bg-green-200"}`}
            onClick={()=> setRoomFilterDebug(Number(0))}
          >
            <h1 className={`text-sm ${roomFilter === 0 && "font-medium"}`}>Show from all rooms</h1>
          </div>

          {rooms.map((room) => (
            <div 
              key={room.id} 
              className={`border-2 cursor-pointer flex-col p-2 ${roomFilter === room.id && "bg-green-100"}`}
              onClick={()=> setRoomFilterDebug(Number(room.id))}
            >
              <h1 className={`text-lg ${roomFilter === room.id && "font-medium"}`}>{room.name}</h1>
              <h2 className="italic">{room.roomcode}</h2>
            </div>
          ))}
        </div>
        {/* main list */}
        <div className="flex-col p-2 h-full w-full overflow-scroll gap-1">
          {maintenanceList.map((record)=>(  
            <div className="flex-row border-2" key={record.id}>
              <div className="w-1/3 flex-col p-2 justify-center">
                <h1 className="text-2xl">
                  {record.computer.name ? record.computer.name : "HOSTNAME"} - {record.computer.room.name ? record.computer.room.name : "!MISSING ROOM!"}
                </h1>
                <p>{record.assignedTo} - {record.status}</p>
              </div>
              <div className="w-1/3 flex-col p-2 justify-center">
                <p className="text-xs">{record.category}</p>
                <p className="text-lg font-medium">{record.type}</p>
                <p className="italic">{record.remarks ? record.remarks : "no remarks"}</p>
              </div>
              <div className="w-1/3 flex-col p-2 justify-center">
                {record.completedTime && <p className="text-lg font-medium">{`COMPLETED AT: ${new Date(record.completedTime).toLocaleString()}`}</p>}
                {record.pickupTime && <p className={record.completedTime ? "text-sm italic" : "text-lg font-medium"}>{`PICKED UP AT: ${new Date(record.pickupTime).toLocaleString()}`}</p>}
                <p className={record.pickupTime ? "text-sm italic" : "text-lg font-medium"}>{`ASSIGNED AT: ${new Date(record.assignedTime).toLocaleString()}`}</p>
              </div>
            </div>
          ))}

          <p className="w-full text-center font-bold">
            {maintenanceList.length === 0 ?
              "No matches"
            :
              "~~ This is the end of the list ~~"
            }
          </p>
        </div>
      </div>
    </div>
  )
}


export default MaintenancePage;