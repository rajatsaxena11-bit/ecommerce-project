
import { takeEvery,put } from "redux-saga/effects"
import { CREATE_USER, CREATE_USER_RED, DELETE_USER, DELETE_USER_RED, GET_USER, GET_USER_RED, UPDATE_USER, UPDATE_USER_RED } from '../Constants'
import { createRecord, deleteRecord, getRecord, updateRecord } from './Services/index'
// import { createMultipartRecord,updateMultipartRecord, deleteRecord, getRecord } from './Services/index'  // For Backend

function* createSaga(action) {     // worker saga
    let response = yield createRecord("user",action.payload)
    yield put({ type: CREATE_USER_RED, payload: response })

    //  let response = yield createMultipartRecord("user",action.payload)    // For Backend
    // yield put({ type: CREATE_USER_RED, payload: response })
}

function* getSaga() {
    let response = yield getRecord("user")
    yield put({ type: GET_USER_RED, payload: response })
}

function* updateSaga(action) {
    yield updateRecord("user",action.payload)
    yield put({ type: UPDATE_USER_RED, payload: action.payload })

    //  let response = yield updateMultipartRecord("user",action.payload)    // For Backend
    // yield put({ type: UPDATE_USER_RED, payload: response })
}

function* deleteSaga(action) {
    yield deleteRecord("user",action.payload)
    yield put({ type: DELETE_USER_RED, payload: action.payload })
}


export default function* userSagas() {
    yield takeEvery(CREATE_USER, createSaga)                                         // takeEvery() : jo bhi current action hit hue hai un sbko accept krenga match krenga ki ye vala hai ya nhi
    yield takeEvery(GET_USER, getSaga)                                        // takeEvery() : jo bhi current action hit hue hai un sbko accept krenga match krenga ki ye vala hai ya nhi
    yield takeEvery(UPDATE_USER, updateSaga)                                        // takeEvery() : jo bhi current action hit hue hai un sbko accept krenga match krenga ki ye vala hai ya nhi
    yield takeEvery(DELETE_USER, deleteSaga)                                        // takeEvery() : jo bhi current action hit hue hai un sbko accept krenga match krenga ki ye vala hai ya nhi
}