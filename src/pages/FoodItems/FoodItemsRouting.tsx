import { Route, Routes } from "react-router-dom";
import FoodItemsListing from "./pages/FoodItemsListing/FoodItemsListing";
import AddEditFoodItem from "./pages/AddEditFoodItem/AddEditFoodItem";

const FoodItemsRouting = () => {
  return (
    <Routes>
      <Route index element={<FoodItemsListing />} />
      <Route path="new" element={<AddEditFoodItem />} />
      <Route path=":foodItemId/edit" element={<AddEditFoodItem />} />
    </Routes>
  );
};

export default FoodItemsRouting;
