import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";

import AppwriteTablesDB from "../appwrite-service/AppwriteTableDB";

const appwriteTablesDb = new AppwriteTablesDB();

export const fetchAllTodos = async () => {
  try {
    const data = await appwriteTablesDb.getAllRecords(import.meta.env.VITE_APPWRITE_DB_ID, import.meta.env.VITE_APPWRITE_TODOS_TABLE_ID)
    console.log(data);
    return data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

const TodoListing = () => {
  const {
    data: todos = [],
    isPending,
    error,
  } = useQuery({
    queryKey: ["todos"],
    queryFn: fetchAllTodos,
    refetchOnWindowFocus: true,

  });

  useEffect(() => {
    console.log("Re-rendered");
  });

  if (isPending) {
    return <h1 className="text-5xl">Todos are Loading...</h1>;
  }

  if (error) {
    return <h1>Error loading todos</h1>;
  }

  return (
    <div className="flex flex-col items-center gap-3">
      {todos.map((todo) => (
        <article
          key={todo?.$id}
          className="p-3 bg-red-200 rounded-md shadow-sm"
        >
          <h1 className="font-semibold text-xl">{todo?.text}</h1>
          <p>{todo.description ? todo.description: "No description" }</p>
        </article>
      ))}
    </div>
  );
};

export default TodoListing;