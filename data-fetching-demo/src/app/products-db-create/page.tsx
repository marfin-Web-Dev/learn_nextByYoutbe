"use client";

// import { Submit } from "@/components/submit";
import { useActionState } from "react";
import { createProduct, FormState } from "@/actions/product";

export default function AddProductPage() {
  const initialState: FormState = {
    errors: {},
  };

  const [state, formAction, isPending] = useActionState(
    createProduct,
    initialState
  );

  return (
    <form
      action={formAction}
      className="p-4 space-y-4 max-w-96 bg-white rounded "
    >
      <div>
        <label htmlFor="">
          Title
          <input
            type="text"
            className="block w-full text-black border rounded"
            name="title"
          />
        </label>
        {state.errors.title && (
          <p className="text-red-500">{state.errors.title}</p>
        )}
      </div>
      <div>
        <label htmlFor="">
          Price
          <input
            type="number"
            className="block w-full text-black border rounded"
            name="price"
          />
        </label>
        {state.errors.price && (
          <p className="text-red-500">{state.errors.price}</p>
        )}
      </div>
      <div>
        <label htmlFor="">
          Description
          <textarea
            name="description"
            className="block w-full text-black border rounded"
          ></textarea>
        </label>
        {state.errors.description && (
          <p className="text-red-500">{state.errors.description}</p>
        )}
      </div>
      <button
        type="submit"
        className="block w-full p-2 text-white bg-blue-500 rounded disabled:bg-gray-700"
        disabled={isPending}
      >
        Submit
      </button>
      {/* <Submit /> */}
    </form>
  );
}
