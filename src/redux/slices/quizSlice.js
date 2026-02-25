import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/authService';

// Async thunks for Quiz CRUD
export const fetchQuizzes = createAsyncThunk(
    'quiz/fetchAll',
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get('/quizzes');
            return response.data.data;
        } catch (err) {
            return rejectWithValue(err.response?.data?.message || 'Failed to fetch quizzes');
        }
    }
);

const quizSlice = createSlice({
    name: 'quiz',
    initialState: {
        items: [],
        loading: false,
        error: null,
        currentAttempt: {
            quizId: null,
            answers: {}, // questionId: selectedOptionIndex
            score: 0,
        }
    },
    reducers: {
        setAnswer: (state, action) => {
            const { questionId, optionIndex } = action.payload;
            state.currentAttempt.answers[questionId] = optionIndex;
        },
        resetAttempt: (state) => {
            state.currentAttempt = {
                quizId: null,
                answers: {},
                score: 0,
            };
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchQuizzes.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchQuizzes.fulfilled, (state, action) => {
                state.loading = false;
                state.items = action.payload;
            })
            .addCase(fetchQuizzes.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export const { setAnswer, resetAttempt } = quizSlice.actions;
export default quizSlice.reducer;
