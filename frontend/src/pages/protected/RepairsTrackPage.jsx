import { useState } from "react";

// DUMMY DATA
// { //DATA STRUCTURE
//   id: 1, 
//   computerName: "CC1", 
//   assignedTo: "Jebby", // <- should actually point to the actual database id of the user
//   repairType: "Parts replacement", // maybe a tagging system would be better here
//   remarks: "", // specifics of the repair, leave empty for none
//   repairStatus: "Under repair", // done | for pickup | under repair | in service center | waiting for technician ack
//    //
//   // tl note: sqlite doesn't have a proper date type
//   //     so store these as ISO strings instead and have them NULL when events haven't occurred yet
//    //
//   assignedTime: "2026-11-20T09:00:00Z",
//   pickupTime: "2026-11-25T15:30:00Z", 
//   completedTime: null
// }
const items_DUMMY = [
  { id: 1, computerName: "CC1", assignedTo: "Jebby", repairType: "Parts replacement", remarks: "", repairStatus: "Under repair", assignedTime: "2026-11-20T09:00:00Z", pickupTime: "2026-11-25T15:30:00Z", completedTime: "", room: 3 },
  { id: 2, computerName: "CC2", assignedTo: "Maya", repairType: "Screen replacement", remarks: "Cracked display", repairStatus: "For pickup", assignedTime: "2026-11-18T10:15:00Z", pickupTime: "2026-11-25T16:00:00Z", completedTime: "", room: 1 },
  { id: 3, computerName: "CC3", assignedTo: "Liam", repairType: "Battery replacement", remarks: "Battery drains quickly", repairStatus: "In service center", assignedTime: "2026-11-21T08:45:00Z", pickupTime: "2026-11-28T13:00:00Z", completedTime: "", room: 5 },
  { id: 4, computerName: "CC4", assignedTo: "Ava", repairType: "Software troubleshooting", remarks: "Unable to install updates", repairStatus: "Waiting for technician ack", assignedTime: "2026-11-26T09:30:00Z", pickupTime: "2026-12-01T16:00:00Z", completedTime: "", room: 2 },
  { id: 5, computerName: "CC5", assignedTo: "Noah", repairType: "Keyboard repair", remarks: "Several keys are unresponsive", repairStatus: "Under repair", assignedTime: "2026-11-22T11:00:00Z", pickupTime: "2026-11-29T15:00:00Z", completedTime: "", room: 4 },
  { id: 6, computerName: "CC6", assignedTo: "Isla", repairType: "Parts replacement", remarks: "Replace power adapter", repairStatus: "Done", assignedTime: "2026-11-15T08:30:00Z", pickupTime: "2026-11-20T16:30:00Z", completedTime: "2026-11-19T12:45:00Z", room: 1 },
  { id: 7, computerName: "CC7", assignedTo: "Ethan", repairType: "Operating system repair", remarks: "System fails to boot", repairStatus: "In service center", assignedTime: "2026-11-23T10:00:00Z", pickupTime: "2026-11-30T14:00:00Z", completedTime: "", room: 3 },
  { id: 8, computerName: "CC8", assignedTo: "Zara", repairType: "Data recovery", remarks: "Recover files from failed drive", repairStatus: "Waiting for technician ack", assignedTime: "2026-11-27T09:15:00Z", pickupTime: "2026-12-02T15:30:00Z", completedTime: "", room: 5 },
  { id: 9, computerName: "CC9", assignedTo: "Leo", repairType: "Fan cleaning", remarks: "", repairStatus: "For pickup", assignedTime: "2026-11-19T08:00:00Z", pickupTime: "2026-11-24T16:15:00Z", completedTime: "", room: 2 },
  { id: 10, computerName: "CC10", assignedTo: "Amira", repairType: "Network troubleshooting", remarks: "Cannot connect to Wi-Fi", repairStatus: "Under repair", assignedTime: "2026-11-24T10:45:00Z", pickupTime: "2026-12-01T15:00:00Z", completedTime: "", room: 4 },
  { id: 11, computerName: "CC11", assignedTo: "Kai", repairType: "Parts replacement", remarks: "Replace damaged charging port", repairStatus: "In service center", assignedTime: "2026-11-25T08:30:00Z", pickupTime: "2026-12-02T16:00:00Z", completedTime: "", room: 2 },
  { id: 12, computerName: "CC12", assignedTo: "Sofia", repairType: "Software troubleshooting", remarks: "Device running slowly", repairStatus: "Done", assignedTime: "2026-11-16T09:00:00Z", pickupTime: "2026-11-21T15:45:00Z", completedTime: "2026-11-20T13:00:00Z", room: 5 },
  { id: 13, computerName: "CC13", assignedTo: "Owen", repairType: "Keyboard repair", remarks: "", repairStatus: "Waiting for technician ack", assignedTime: "2026-11-28T11:15:00Z", pickupTime: "2026-12-02T16:30:00Z", completedTime: "", room: 1 },
  { id: 14, computerName: "CC14", assignedTo: "Nina", repairType: "Screen replacement", remarks: "Display flickers intermittently", repairStatus: "Under repair", assignedTime: "2026-11-29T09:30:00Z", pickupTime: "2026-12-03T15:00:00Z", completedTime: "", room: 3 },
  { id: 15, computerName: "CC15", assignedTo: "Arjun", repairType: "Battery replacement", remarks: "", repairStatus: "For pickup", assignedTime: "2026-11-17T10:00:00Z", pickupTime: "2026-11-23T16:00:00Z", completedTime: "", room: 4 },
  { id: 16, computerName: "CC16", assignedTo: "Mila", repairType: "Data recovery", remarks: "Files missing after system crash", repairStatus: "In service center", assignedTime: "2026-11-30T08:45:00Z", pickupTime: "2026-12-04T14:30:00Z", completedTime: "", room: 2 },
  { id: 17, computerName: "CC17", assignedTo: "Ezra", repairType: "Parts replacement", remarks: "Replace damaged hinge", repairStatus: "Done", assignedTime: "2026-11-14T09:15:00Z", pickupTime: "2026-11-19T16:30:00Z", completedTime: "2026-11-18T13:30:00Z", room: 1 },
  { id: 18, computerName: "CC18", assignedTo: "Layla", repairType: "Operating system repair", remarks: "Frequent system errors", repairStatus: "Waiting for technician ack", assignedTime: "2026-12-01T10:30:00Z", pickupTime: "2026-12-05T15:30:00Z", completedTime: "", room: 5 },
  { id: 19, computerName: "CC19", assignedTo: "Theo", repairType: "Network troubleshooting", remarks: "", repairStatus: "Under repair", assignedTime: "2026-11-26T08:15:00Z", pickupTime: "2026-12-03T16:00:00Z", completedTime: "", room: 3 },
  { id: 20, computerName: "CC20", assignedTo: "Ivy", repairType: "Fan cleaning", remarks: "Fan is unusually loud", repairStatus: "For pickup", assignedTime: "2026-11-13T09:45:00Z", pickupTime: "2026-11-18T15:15:00Z", completedTime: "", room: 4 },
  { id: 21, computerName: "CC21", assignedTo: "Mateo", repairType: "Parts replacement", remarks: "Replace faulty memory module", repairStatus: "In service center", assignedTime: "2026-12-02T08:30:00Z", pickupTime: "2026-12-06T16:00:00Z", completedTime: "", room: 2 }
];

const rooms_DUMMY = [
  {id:1, name:"Computer Lab 1", roomcode:"CL1"},
  {id:2, name:"Computer Lab 2", roomcode:"CL2"},
  {id:3, name:"Computer Lab 3", roomcode:"CL3"},
  {id:4, name:"Computer Lab 4", roomcode:"CL4"},
  {id:5, name:"Mac Lab", roomcode:"MAC"},
]

//should these be dummy? can't decide yet
const repairTypes = [
  "done",
  "for pickup",
  "under repair",
  "in service center",
  "waiting for technician"
]

function RepairsTrackPage() {
  const [maintenanceItems, setMaintenanceItems] = useState(items_DUMMY);
  const [rooms, setRooms] = useState(rooms_DUMMY);

  const [textFilter, setTextFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('');
  const [roomFilter, setRoomFilter] = useState(0);

  //prints the selected status type to console
  function setStatusFilterDebug(item){setStatusFilter(item); console.log(`[${typeof item}]: ${item}`)}
  function setRoomFilterDebug(item){setRoomFilter(item); console.log(`[${typeof item}]: ${item}`)}

  const maintenanceList = maintenanceItems.filter(maintenanceItem => {
    const matchesSearch = maintenanceItem.computerName
      .toLowerCase()
      .includes(textFilter.toLowerCase())

    const matchesStatus = 
      statusFilter === "" || 
      maintenanceItem.repairStatus.toLowerCase() === statusFilter
    
    const matchesRoom =
      roomFilter === 0 ||
      maintenanceItem.room === roomFilter // the match here would be changed to room.roomcode (or id) in proper prod

    return matchesSearch && matchesStatus && matchesRoom
  })

  return(
    <div className="px-3 py-2 flex-col h-full overflow-hidden">
      <h1 className="text-3xl mb-3">Repairs and Maintenance</h1>
      {/* FILTERS ROW  */}
      <div className="flex-row mb-1 gap-1"> 
        <select 
          className="border-2 gap-2 p-1 cursor-pointer" 
          value={statusFilter} 
          onChange={(e)=> 
            setStatusFilterDebug(e.target.value)
          }
        >
          <option className="font-bold" value=""> Show from all statuses </option>
          {repairTypes.map((repairType,index)=>(
            <option key={index} value={repairType}>{repairType}</option>
          ))}
        </select>
        <input onChange={ (e) => setTextFilter(e.target.value) } value={textFilter} className="lg:w-full p-1 border-2" type="text" placeholder="Search for computers"/>
      </div>
      <div className="border-2 w-full overflow-hidden">
        <div className="flex-col p-2 max-w-1/5 border-r-2 h-full gap-1">
          <div 
            className={`border-2 cursor-pointer flex-col p-2 ${roomFilter === 0 && "bg-green-200"}`}
            onClick={()=> setRoomFilterDebug(Number(0))}
          >
            <h1>Show from all rooms</h1>
          </div>

          {rooms.map((room) => (
            <div 
              key={room.id} 
              className={`border-2 cursor-pointer flex-col p-2 ${roomFilter === room.id && "bg-green-100"}`}
              onClick={()=> setRoomFilterDebug(Number(room.id))}
            >
              <h1>{room.name}</h1>
              <h2>{room.roomcode}</h2>
            </div>
          ))}

        </div>
        <div className="flex-col p-2 h-full w-full overflow-scroll gap-2">
          {maintenanceList.map((item)=>{

            //-----------------------------------------------------------------------------------------------
            // maybe this might not be the best implementation of this, but I also don't have a db yet soooooo
            // (the pattern here is that the Maintenance Items' objects would hold a value in their
            //  `room` key that would point back to actual items in the rooms table)
            const roomName = rooms.find((room) => room.id === item.room)?.name;
            
            return(  
              <div className="flex-col p-2 border-2" key={item.id}>
                <h1 className="text-2xl">{`HOSTNAME: ${item.computerName}`}</h1>
                <h2 className="text-xl">{`ROOM: ${roomName}`}</h2>
                <p>{`ASSIGNED TO: ${item.assignedTo}`}</p>
                <p>{`REPAIR STATUS: ${item.repairStatus}`}</p>
                {item.completedTime && 
                  <p className="font-medium italic">{`COMPLETED AT: ${new Date(item.completedTime).toLocaleString()}`}</p> }
                <p>{`ASSIGNED AT: ${new Date(item.assignedTime).toLocaleString()}`}</p>
                <p>{`PICKED UP AT: ${new Date(item.pickupTime).toLocaleString()}`}</p>
                <p>{`REPAIR TYPE: ${item.repairType}`}</p>
                <p className="italic">{`REMARKS: ${item.remarks ? item.remarks : "none"}`}</p>
              </div>
            )
          })}

          <p className="w-full text-center font-bold">~~ This is the end of the list ~~</p>
        </div>
      </div>
    </div>
  )
}


export default RepairsTrackPage;