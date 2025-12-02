import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import Counter from "./components/Counter";
import NameForm from "./components/Form";
import ToggleParagraph from "./components/toggle";
import DisableButton from "./components/disable";

import ClickButton, {
  DisableAfterClick,
  EventObjectExample,
  FormSubmitExample,
  FunctionBindingExample,
  GreetingButton,
  InlineEventHandler,
  KeyPressInput,
  MouseOverButton,
  PreventDefaultExample
} from "./components/task";

const App = () => {
  const [tasks, setTasks] = useState([]);

  const addTask = (task) => {
    setTasks([...tasks, task]);
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div>
      <h1>To-Do List</h1>

      <TodoForm addTask={addTask} />
      <TodoList tasks={tasks} deleteTask={deleteTask} />

      <Counter />
      <NameForm />
      <ToggleParagraph />
      <DisableButton />

      <ClickButton />
      <FunctionBindingExample />
      <InlineEventHandler />
      <EventObjectExample />
      <GreetingButton />
      <PreventDefaultExample />
      <FormSubmitExample />
      <ToggleParagraph />
      <MouseOverButton />
      <KeyPressInput />
      <DisableAfterClick />
    </div>
  );
};

export default App;
