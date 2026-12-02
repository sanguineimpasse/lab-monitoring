import { useState } from "react"

//dummy data these
const dummyComputerRooms = [
  {
    id:1,
    name:"Computer Lab 1",
    roomcode:"CC1",
    selected: true
  },
  {
    id:2,
    name:"Computer Lab 2",
    roomcode:"CC2"
  },
  {
    id:3,
    name:"Computer Lab 3",
    roomcode:"CC3"
  },
  {
    id:4,
    name:"Mac Lab",
    roomcode:"CC4"
  },
  {
    id:5,
    name:"Computer Lab 4",
    roomcode:"CC5"
  },
  {
    id:6,
    name:"Computer Lab 5",
    roomcode:"CC6"
  },
  {
    id:7,
    name:"Computer Lab 6",
    roomcode:"CC7"
  },
  {
    id:8,
    name:"Computer Lab 7",
    roomcode:"CC8"
  },
  {
    id:9,
    name:"Computer Lab 8",
    roomcode:"CC9"
  }
]

const ListItem = ({
  id,
  icon,
  name,
  roomcode,
  selected,
  onClick
}) => {
  return(
    <div className="flex-col border-2 p-2" onClick={onClick}>
      <h1>{name}</h1>
      <p>{roomcode}</p>
    </div>
  )
}

function ComputerMonPage() {
  const [computerRooms, setComputerRooms] = useState(dummyComputerRooms);

  return(
    <div className="flex-col h-full p-3">
      <h1 className="text-3xl">Monitoring</h1>

      <div className="flex-row h-full overflow-hidden">
        <div className="flex-col p-2 w-60 gap-2 overflow-scroll shrink-0 overflow-y-auto">
          {computerRooms.map((room) => (
            <ListItem key={room.id} name={room.name} roomcode={room.roomcode}/>
          ))}
        </div>
        <div className="flex-col w-full">

        </div>
      </div>
    </div>
  )
}


export default ComputerMonPage;