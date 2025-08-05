import React from "react";
import { categories } from "../App";

const ExpenseForm = () => {
  return (
    <form>
      <div className="mb-3">
        <label htmlFor="description" className="form-label">
          description
        </label>
        <input id="description" type="text" className="form-control" />
      </div>
      <div className="mb-3">
        <label htmlFor="amount" className="form-label">
          amount
        </label>
        <input id="amount" type="number" className="form-control" />
      </div>
      <div className="mb-3">
        <label htmlFor="category" className="form=label">category</label>
        <select  id="category" className="form-select">
            <option value=""></option>
            {categories.map(category => <option key={category} value={category}>{category}</option>)}
        </select>
      </div>
      <button className="btn btn-primary">submit</button>
    </form>
  );
};

export default ExpenseForm;
