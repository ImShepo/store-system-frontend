import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { getAllProducts } from "../../api/product";

export interface Product {
  productId: number;
  name: string;
  price: string;
  description: string;
}

interface InitialState {
  isLoading: boolean;
  isError: boolean;
  isSuccess: boolean;
  products: Array<any>;
  errorMessage: string | null;
}

const initialState: InitialState = {
  isLoading: false,
  isError: false,
  isSuccess: false,
  products: [],
  errorMessage: null,
};

export const getFilteredProductsThunk = createAsyncThunk<
  Product[],
  void,
  { rejectValue: string }
>(
  "filteredProduct/get",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getAllProducts();
      return response;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Error al cargar productos"
      );
    }
  }
);

const filterProductSlice = createSlice({
  name: "filteredProduct",
  initialState,
  reducers: {
    clearFilteredProductState: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(getFilteredProductsThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
        state.errorMessage = null;
      })
      .addCase(
        getFilteredProductsThunk.fulfilled,
        (state, action: PayloadAction<Product[]>) => {
          state.isLoading = false;
          state.isSuccess = true;
          state.products = action.payload;
        }
      )
      .addCase(getFilteredProductsThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.payload as string;
      });
  },
});


export const {clearFilteredProductState} = filterProductSlice.actions

export default filterProductSlice.reducer;