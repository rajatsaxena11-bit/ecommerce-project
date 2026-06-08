
import { takeEvery,put } from "redux-saga/effects"
import { CREATE_SUBCATEGORY, CREATE_SUBCATEGORY_RED, DELETE_SUBCATEGORY, DELETE_SUBCATEGORY_RED, GET_SUBCATEGORY, GET_SUBCATEGORY_RED, UPDATE_SUBCATEGORY, UPDATE_SUBCATEGORY_RED } from '../Constants'
import { createRecord, deleteRecord, getRecord, updateRecord } from './Services/index'
// import { createMultipartRecord,updateMultipartRecord, deleteRecord, getRecord } from './Services/index'  // For Backend

function* createSaga(action) {     // worker saga
    let response = yield createRecord("subcategory",action.payload)
    yield put({ type: CREATE_SUBCATEGORY_RED, payload: response })

    //  let response = yield createMultipartRecord("subcategory",action.payload)    // For Backend
    // yield put({ type: CREATE_SUBCATEGORY_RED, payload: response })
}

function* getSaga() {
    let response = yield getRecord("subcategory")
    yield put({ type: GET_SUBCATEGORY_RED, payload: response })
}

function* updateSaga(action) {
    yield updateRecord("subcategory",action.payload)
    yield put({ type: UPDATE_SUBCATEGORY_RED, payload: action.payload })

    //  let response = yield updateMultipartRecord("subcategory",action.payload)    // For Backend
    // yield put({ type: UPDATE_SUBCATEGORY_RED, payload: response })
}

function* deleteSaga(action) {
    yield deleteRecord("subcategory",action.payload)
    yield put({ type: DELETE_SUBCATEGORY_RED, payload: action.payload })
}


export default function* subcategorySagas() {
    yield takeEvery(CREATE_SUBCATEGORY, createSaga)                                         // takeEvery() : jo bhi current action hit hue hai un sbko accept krenga match krenga ki ye vala hai ya nhi
    yield takeEvery(GET_SUBCATEGORY, getSaga)                                        // takeEvery() : jo bhi current action hit hue hai un sbko accept krenga match krenga ki ye vala hai ya nhi
    yield takeEvery(UPDATE_SUBCATEGORY, updateSaga)                                        // takeEvery() : jo bhi current action hit hue hai un sbko accept krenga match krenga ki ye vala hai ya nhi
    yield takeEvery(DELETE_SUBCATEGORY, deleteSaga)                                        // takeEvery() : jo bhi current action hit hue hai un sbko accept krenga match krenga ki ye vala hai ya nhi
}