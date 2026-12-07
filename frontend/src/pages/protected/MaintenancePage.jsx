import { useState } from "react";

// DUMMY DATA
// { //DATA STRUCTURE
//   id: 1, 
//   name: "CC1", 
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
const items_DUMMY = [
  { id: 1, name: "CC1", assignedTo: "Jebby", type: "Parts replacement", remarks: "", status: "Under repair", assignedTime: "2026-11-20T09:00:00Z", pickupTime: "2026-11-25T15:30:00Z", completedTime: null, room: 3 },
  { id: 2, name: "CC2", assignedTo: "Maya", type: "Screen replacement", remarks: "Cracked display", status: "For pickup", assignedTime: "2026-11-18T10:15:00Z", pickupTime: "2026-11-25T16:00:00Z", completedTime: null, room: 1 },
  { id: 3, name: "CC3", assignedTo: "Liam", type: "Battery replacement", remarks: "Battery drains quickly", status: "In service center", assignedTime: "2026-11-21T08:45:00Z", pickupTime: "2026-11-28T13:00:00Z", completedTime: null, room: 5 },
  { id: 4, name: "CC4", assignedTo: "Ava", type: "Software troubleshooting", remarks: "Unable to install updates", status: "Waiting for technician", assignedTime: "2026-11-26T09:30:00Z", pickupTime: null, completedTime: null, room: 2 },
  { id: 5, name: "CC5", assignedTo: "Noah", type: "Keyboard repair", remarks: "Several keys are unresponsive", status: "Under repair", assignedTime: "2026-11-22T11:00:00Z", pickupTime: "2026-11-29T15:00:00Z", completedTime: null, room: 4 },
  { id: 6, name: "CC6", assignedTo: "Isla", type: "Parts replacement", remarks: "Replace power adapter", status: "Done", assignedTime: "2026-11-15T08:30:00Z", pickupTime: "2026-11-20T16:30:00Z", completedTime: "2026-11-19T12:45:00Z", room: 1 },
  { id: 7, name: "CC7", assignedTo: "Ethan", type: "Operating system repair", remarks: "System fails to boot", status: "In service center", assignedTime: "2026-11-23T10:00:00Z", pickupTime: "2026-11-30T14:00:00Z", completedTime: null, room: 3 },
  { id: 8, name: "CC8", assignedTo: "Zara", type: "Data recovery", remarks: "Recover files from failed drive", status: "Waiting for technician", assignedTime: "2026-11-27T09:15:00Z", pickupTime: null, completedTime: null, room: 5 },
  { id: 9, name: "CC9", assignedTo: "Leo", type: "Fan cleaning", remarks: "", status: "For pickup", assignedTime: "2026-11-19T08:00:00Z", pickupTime: "2026-11-24T16:15:00Z", completedTime: null, room: 2 },
  { id: 10, name: "CC10", assignedTo: "Amira", type: "Network troubleshooting", remarks: "Cannot connect to Wi-Fi", status: "Under repair", assignedTime: "2026-11-24T10:45:00Z", pickupTime: "2026-12-01T15:00:00Z", completedTime: null, room: 4 },
  { id: 11, name: "CC11", assignedTo: "Kai", type: "Parts replacement", remarks: "Replace damaged charging port", status: "In service center", assignedTime: "2026-11-25T08:30:00Z", pickupTime: "2026-12-02T16:00:00Z", completedTime: null, room: 2 },
  { id: 12, name: "CC12", assignedTo: "Sofia", type: "Software troubleshooting", remarks: "Device running slowly", status: "Done", assignedTime: "2026-11-16T09:00:00Z", pickupTime: "2026-11-21T15:45:00Z", completedTime: "2026-11-20T13:00:00Z", room: 5 },
  { id: 13, name: "CC13", assignedTo: "Owen", type: "Keyboard repair", remarks: "", status: "Waiting for technician", assignedTime: "2026-11-28T11:15:00Z", pickupTime: null, completedTime: null, room: 1 },
  { id: 14, name: "CC14", assignedTo: "Nina", type: "Screen replacement", remarks: "Display flickers intermittently", status: "Under repair", assignedTime: "2026-11-29T09:30:00Z", pickupTime: "2026-12-03T15:00:00Z", completedTime: null, room: 3 },
  { id: 15, name: "CC15", assignedTo: "Arjun", type: "Battery replacement", remarks: "", status: "For pickup", assignedTime: "2026-11-17T10:00:00Z", pickupTime: "2026-11-23T16:00:00Z", completedTime: null, room: 4 },
  { id: 16, name: "CC16", assignedTo: "Mila", type: "Data recovery", remarks: "Files missing after system crash", status: "In service center", assignedTime: "2026-11-30T08:45:00Z", pickupTime: "2026-12-04T14:30:00Z", completedTime: null, room: 2 },
  { id: 17, name: "CC17", assignedTo: "Ezra", type: "Parts replacement", remarks: "Replace damaged hinge", status: "Done", assignedTime: "2026-11-14T09:15:00Z", pickupTime: "2026-11-19T16:30:00Z", completedTime: "2026-11-18T13:30:00Z", room: 1 },
  { id: 18, name: "CC18", assignedTo: "Layla", type: "Operating system repair", remarks: "Frequent system errors", status: "Waiting for technician", assignedTime: "2026-12-01T10:30:00Z", pickupTime: null, completedTime: null, room: 5 },
  { id: 19, name: "CC19", assignedTo: "Theo", type: "Network troubleshooting", remarks: "", status: "Under repair", assignedTime: "2026-11-26T08:15:00Z", pickupTime: "2026-12-03T16:00:00Z", completedTime: null, room: 3 },
  { id: 20, name: "CC20", assignedTo: "Ivy", type: "Fan cleaning", remarks: "Fan is unusually loud", status: "For pickup", assignedTime: "2026-11-13T09:45:00Z", pickupTime: "2026-11-18T15:15:00Z", completedTime: null, room: 4 },
  { id: 21, name: "CC21", assignedTo: "Mateo", type: "Parts replacement", remarks: "Replace faulty memory module", status: "In service center", assignedTime: "2026-12-02T08:30:00Z", pickupTime: null, completedTime: null, room: 2 }
];


const rooms_DUMMY = [
  {id:1, name:"Computer Lab 1", roomcode:"CL1"},
  {id:2, name:"Computer Lab 2", roomcode:"CL2"},
  {id:3, name:"Computer Lab 3", roomcode:"CL3"},
  {id:4, name:"Computer Lab 4", roomcode:"CL4"},
  {id:5, name:"Mac Lab", roomcode:"MAC"},
]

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

function MaintenancePage() {
  const [maintenanceItems, setMaintenanceItems] = useState(items_DUMMY);
  const [rooms, setRooms] = useState(rooms_DUMMY);

  const [searchString, setSearchString] = useState('')
  const [status, setRepairStatus] = useState('')
  const [hideDone,setHideDone] = useState(false)
  const [roomFilter, setRoomFilter] = useState(0)
  const [sortDirection, setSortDirection] = useState(true) //true means descending

  //prints the selected status type to console
  function setStatusFilterDebug(a){setRepairStatus(a); console.log(`[${typeof a}]: ${a}`)}
  function setRoomFilterDebug(a){setRoomFilter(a); console.log(`[${typeof a}]: ${a}`)}

  const maintenanceList = maintenanceItems
    .filter(maintenanceItem => {
      const matchesSearch = 
        maintenanceItem.name.toLowerCase().includes(searchString.toLowerCase()) ||
        maintenanceItem.type.toLowerCase().includes(searchString.toLowerCase())

      const matchesStatus = 
        status === "" || 
        maintenanceItem.status.toLowerCase() === status.toLowerCase()
      
      const matchesRoom =
        roomFilter === 0 ||
        maintenanceItem.room === roomFilter // the match here would be changed to room.roomcode (or id) in proper prod

      const matchesHideDone =
        !hideDone || maintenanceItem.status.toLowerCase() !== "done"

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
          {maintenanceList.map((record)=>{

            //-----------------------------------------------------------------------------------------------
            // maybe this might not be the best implementation of this, but I also don't have a db yet soooooo
            // (the pattern here is that the Maintenance Items' objects would hold a value in their
            //  `room` key that would point back to actual items in the rooms table)
            const roomName = rooms.find((room) => room.id === record.room)?.name;
            
            return(  
              <div className="flex-row border-2" key={record.id}>
                <div className="w-1/3 flex-col p-2 justify-center">
                  <h1 className="text-2xl">
                    {record.name ? record.name : "HOSTNAME"} - {roomName ? roomName : "!MISSING ROOM!"}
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
            )
          })}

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