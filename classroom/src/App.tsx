import {Routes, Route} from "react-router";
import { StreamPage } from "./pages/stream";
import { ClassWorkPage } from "./pages/classwork";
import { PeoplePage } from "./pages/people";
import { GradesPage } from "./pages/grades";
import { ClassroomLayout } from "./assets/layouts/classroom";
import { TodoApp } from "./pages/todo-app";
function App(){
  return (
    <Routes>
      <Route element={<ClassroomLayout/>}>
      <Route path="/" element={<StreamPage/>}/>
      <Route path="/classwork" element={<ClassWorkPage/>}/>
      <Route path="/people" element={<PeoplePage/>}/>
      <Route path="/grades" element={<GradesPage/>}/>
      <Route path="/todo" element={<TodoApp/>}/>
      </Route>
      
</Routes>
  );
}
export default App;