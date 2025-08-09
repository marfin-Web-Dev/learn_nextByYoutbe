import Form from "next/form";

export const Search = () => {
  return (
    <Form action={"/products-db"} className="flex gap-2">
      <input
        type="text"
        name="query"
        className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none"
        placeholder="Search products"
      />
      <button
        type="submit"
        className="px-4 py-2 bg-sky-600 rounded-lg hover:bg-white hover:text-sky-500"
      >
        Submit
      </button>
    </Form>
  );
};
