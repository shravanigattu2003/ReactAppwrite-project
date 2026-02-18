import Profilecard from "./components/profilecard"


const employees = [
  {
    id: 1,
    name: "shravani",
    designation: "fullstack developer"
  },
  {
    id: 2,
    name: "santhosh",
    designation: "react developer"
  }
]

function App() {
  return (
    <div>
      {
        employees.map((employee)=> (
          <Profilecard key={employee.id} name={employee.name} designation={employee.designation}
          id={employee.id} />
        ))
      }
    </div>
  )
}

export default App;
