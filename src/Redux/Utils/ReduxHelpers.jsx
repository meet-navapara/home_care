// ✅ Reusable helper for standard async thunks (simple cases)
// ✅ Reusable helper for standard async thunks (simple cases)
export const createSimpleAsyncCases = (
  builder,
  action,
  loadingKey,
  dataKey,
  defaultValue = []
) => {
  builder
    .addCase(action.pending, (state, actionObj) => {
      const key =
        typeof loadingKey === "function" ? loadingKey(actionObj) : loadingKey;

      state.loading[key] = true;
      state.error = null; // 👈 If you want per-key error, make this an object too
    })
    .addCase(action.fulfilled, (state, actionObj) => {
      const key =
        typeof loadingKey === "function" ? loadingKey(actionObj) : loadingKey;

      state.loading[key] = false;
      state[dataKey] = actionObj.payload || defaultValue;
    })
    .addCase(action.rejected, (state, actionObj) => {
      const key =
        typeof loadingKey === "function" ? loadingKey(actionObj) : loadingKey;

      state.loading[key] = false;
      state.error = actionObj.payload;
      state[dataKey] = defaultValue;
    });
};

// ✅ Reusable helper for thunks with dynamic loading keys (like detail by ID)
export const createDynamicKeyCases = (builder, action, dataKey) => {
  builder
    .addCase(action.pending, (state, action) => {
      const id = action.meta.arg;
      state.loading[`${action.typePrefix}-${id}`] = true;
      state.error = null;
    })
    .addCase(action.fulfilled, (state, action) => {
      const id = action.meta.arg;
      state.loading[`${action.typePrefix}-${id}`] = false;
      state[dataKey] = action.payload;
    })
    .addCase(action.rejected, (state, action) => {
      const id = action.meta.arg;
      state.loading[`${action.typePrefix}-${id}`] = false;
      state.error = action.payload;
    });
};
