import { createSlice } from "@reduxjs/toolkit";

const searchSlice = createSlice({
    name:"search",
    initialState:{
        query:'',
        actionTab:'photos',
        results:[],
        loading:false,
        error:null
    }
})
reducers:{
    setQuery(state,action){
        state.query = action.payload
    },
    setActionTab(state,action){
        state.actionTab = action.payload
    },
    setResults(state,action){
        state.results = action.payload
    },
    setLoading(state,action){
        state.loading = action.payload
    },
    setError(state,action){
        state.error = action.payload
    }
}