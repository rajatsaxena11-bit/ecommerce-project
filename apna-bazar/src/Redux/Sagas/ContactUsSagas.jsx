
import { takeEvery,put } from "redux-saga/effects"
import { CREATE_CONTACTUS, CREATE_CONTACTUS_RED, DELETE_CONTACTUS, DELETE_CONTACTUS_RED, GET_CONTACTUS, GET_CONTACTUS_RED, UPDATE_CONTACTUS, UPDATE_CONTACTUS_RED } from '../Constants'
import { createRecord, deleteRecord, getRecord, updateRecord } from './Services/index'
// import { createMultipartRecord,updateMultipartRecord, deleteRecord, getRecord } from './Services/index'  // For Backend

function* createSaga(action) {     // worker saga
    let response = yield createRecord("contactus",action.payload)
    yield put({ type: CREATE_CONTACTUS_RED, payload: response })

    //  let response = yield createMultipartRecord("contactus",action.payload)    // For Backend
    // yield put({ type: CREATE_CONTACTUS_RED, payload: response })
}

function* getSaga() {
    let response = yield getRecord("contactus")
    yield put({ type: GET_CONTACTUS_RED, payload: response })
}

function* updateSaga(action) {
    yield updateRecord("contactus",action.payload)
    yield put({ type: UPDATE_CONTACTUS_RED, payload: action.payload })

    //  let response = yield updateMultipartRecord("contactus",action.payload)    // For Backend
    // yield put({ type: UPDATE_CONTACTUS_RED, payload: response })
}

function* deleteSaga(action) {
    yield deleteRecord("contactus",action.payload)
    yield put({ type: DELETE_CONTACTUS_RED, payload: action.payload })
}


export default function* contactusSagas() {
    yield takeEvery(CREATE_CONTACTUS, createSaga)                                         // takeEvery() : jo bhi current action hit hue hai un sbko accept krenga match krenga ki ye vala hai ya nhi
    yield takeEvery(GET_CONTACTUS, getSaga)                                        // takeEvery() : jo bhi current action hit hue hai un sbko accept krenga match krenga ki ye vala hai ya nhi
    yield takeEvery(UPDATE_CONTACTUS, updateSaga)                                        // takeEvery() : jo bhi current action hit hue hai un sbko accept krenga match krenga ki ye vala hai ya nhi
    yield takeEvery(DELETE_CONTACTUS, deleteSaga)                                        // takeEvery() : jo bhi current action hit hue hai un sbko accept krenga match krenga ki ye vala hai ya nhi
}